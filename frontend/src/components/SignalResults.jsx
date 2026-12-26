import { useEffect, useState } from 'react'
import { supabase } from '../Lib/supabase'
import './SignalResults.css'

let cache = null
let pending = null

async function readResults() {
  const {
    data: { session },
  } = await supabase.auth.getSession()

  if (!session) throw new Error('auth')

  const userId = session.user.id

  if (
    cache?.userId === userId &&
    Date.now() - cache.savedAt < 120000
  ) {
    return cache.rows
  }

  if (pending?.userId === userId) {
    return pending.promise
  }

  const promise = (async () => {
    const controller = new AbortController()
    const timeout = setTimeout(() => controller.abort(), 15000)

    try {
      const { data, error } = await supabase
        .from('tradxa_signal_results')
        .select('signal_id,pair,signal_from,bought,sold,pips')
        .order('signal_from', { ascending: false })
        .order('signal_id', { ascending: true })
        .limit(50)
        .abortSignal(controller.signal)

      if (error) throw error

      cache = {
        userId,
        rows: data || [],
        savedAt: Date.now(),
      }

      return cache.rows
    } finally {
      clearTimeout(timeout)
    }
  })()

  pending = { userId, promise }

  try {
    return await promise
  } finally {
    if (pending?.promise === promise) pending = null
  }
}

export default function SignalResults({ ar, updatedAt }) {
  const [rows, setRows] = useState([])
  const [loading, setLoading] = useState(true)
  const [failed, setFailed] = useState(false)
  const [retry, setRetry] = useState(0)

  const text = (en, arabic) => ar ? arabic : en

  useEffect(() => {
    let active = true

    readResults()
      .then((data) => {
        if (!active) return
        setRows(data)
        setFailed(false)
      })
      .catch(() => {
        if (active) setFailed(true)
      })
      .finally(() => {
        if (active) setLoading(false)
      })

    return () => {
      active = false
    }
  }, [updatedAt, retry])

  useEffect(() => {
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((event) => {
      if (event === 'SIGNED_OUT') {
        cache = null
        setRows([])
      }
    })

    return () => subscription.unsubscribe()
  }, [])

  const dateText = (value) => {
    const date = new Date(value)
    if (!Number.isFinite(date.getTime())) return '—'

    return new Intl.DateTimeFormat(ar ? 'ar-EG' : 'en-GB', {
      day: 'numeric',
      month: 'short',
      hour: '2-digit',
      minute: '2-digit',
      timeZoneName: 'short',
    }).format(date)
  }

  const signed = (value) => {
    const number = Number(value)
    return `${number > 0 ? '+' : ''}${number.toLocaleString(
      'en-US',
      { maximumFractionDigits: 2 }
    )}`
  }

  return (
    <section className="tx-results" aria-busy={loading}>
      <header className="tx-results-header">
        <div>
          <span>{text('PERFORMANCE', 'الأداء')}</span>
          <h2>{text('Recent results', 'النتائج الأخيرة')}</h2>
        </div>

        <span className="tx-results-count">
          {rows.length} {text('RESULTS', 'نتيجة')}
        </span>
      </header>

      {failed && (
        <div className="tx-results-message" role="status">
          <span>
            {text(
              'Unable to refresh results. Any displayed rows are the last loaded version.',
              'تعذّر تحديث النتائج. الصفوف الظاهرة هي آخر نسخة تم تحميلها.'
            )}
          </span>

          <button
            type="button"
            disabled={loading}
            onClick={() => {
              setLoading(true)
              setRetry((value) => value + 1)
            }}
          >
            {text('Retry', 'إعادة المحاولة')}
          </button>
        </div>
      )}

      {rows.length > 0 ? (
        <div className="tx-results-scroll">
          <table className="tx-results-table">
            <caption className="tx-results-sr">
              {text(
                'Latest archived source-reported signal results',
                'آخر نتائج الإشارات المحفوظة كما أعلنها المصدر'
              )}
            </caption>

            <thead>
              <tr>
                <th scope="col">{text('Pair', 'الزوج')}</th>
                <th scope="col">
                  {text('Signal started', 'بداية الإشارة')}
                </th>
                <th scope="col">{text('Bought at', 'سعر الشراء')}</th>
                <th scope="col">{text('Sold at', 'سعر البيع')}</th>
                <th scope="col">{text('Result · pips', 'النتيجة · نقطة')}</th>
              </tr>
            </thead>

            <tbody>
              {rows.map((row) => {
                const result = Number(row.pips)
                const tone = result > 0
                  ? 'positive'
                  : result < 0 ? 'negative' : 'neutral'

                return (
                  <tr key={row.signal_id}>
                    <td>
                      <strong dir="ltr">{row.pair}</strong>
                    </td>

                    <td>
                      <time dateTime={row.signal_from}>
                        {dateText(row.signal_from)}
                      </time>
                    </td>

                    <td><span dir="ltr">{row.bought}</span></td>
                    <td><span dir="ltr">{row.sold}</span></td>

                    <td>
                      <span
                        className={`tx-results-value ${tone}`}
                        dir="ltr"
                      >
                        {signed(row.pips)}
                      </span>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      ) : !failed && (
        <div className="tx-results-empty" role="status">
          {loading
            ? text('Loading results…', 'جاري تحميل النتائج…')
            : text(
                'Closed results will appear here when captured by the next server updates.',
                'ستظهر النتائج المغلقة هنا عند التقاطها في تحديثات السيرفر.'
              )}
        </div>
      )}

      <p className="tx-results-note">
        {text(
          'Latest 50 archived results. Dates indicate signal start, not closing time. Source-reported results are not verified account returns. Past performance does not guarantee future results.',
          'آخر ٥٠ نتيجة محفوظة. التاريخ يوضح بداية الإشارة وليس وقت إغلاقها. النتائج المعلنة من المصدر ليست عوائد حساب موثّقة. الأداء السابق لا يضمن النتائج المستقبلية.'
        )}
      </p>
    </section>
  )
}