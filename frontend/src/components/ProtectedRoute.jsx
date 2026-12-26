import { useEffect, useState } from "react";
import { Navigate, useLocation } from "react-router-dom";
import { supabase } from "../Lib/supabase";

function ProtectedRoute({ children }) {
  const location = useLocation();
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState(null);

  useEffect(() => {
    let active = true;
    let authRevision = 0;
    const { data: { subscription } } = supabase.auth.onAuthStateChange((event, session) => {
      if (!active || event === "INITIAL_SESSION") return;
      authRevision++;
      setUser(session?.user ?? null);
      setLoading(false);
    });
    const revision = authRevision;
    supabase.auth.getUser().then(({ data, error }) => {
      if (!active || revision !== authRevision) return;
      setUser(error ? null : data?.user ?? null);
      setLoading(false);
    }).catch(() => {
      if (!active || revision !== authRevision) return;
      setUser(null);
      setLoading(false);
    });
    return () => { active = false; subscription.unsubscribe(); };
  }, []);

  if (loading) return null;
  if (!user) return <Navigate to="/login" replace state={{ from: location }} />;
  return children;
}

export default ProtectedRoute;
