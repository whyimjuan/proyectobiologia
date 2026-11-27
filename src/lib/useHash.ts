"use client";

import { useCallback, useSyncExternalStore } from "react";

let parcheado = false;
/** Next.js cambia el hash con pushState (sin evento "hashchange"); avisamos manualmente. */
function parchearHistorial() {
  if (parcheado) return;
  parcheado = true;
  for (const m of ["pushState", "replaceState"] as const) {
    const original = window.history[m].bind(window.history);
    window.history[m] = (...args: Parameters<History["pushState"]>) => {
      original(...args);
      setTimeout(() => window.dispatchEvent(new Event("agave:hash")), 0);
    };
  }
}

const suscribir = (cb: () => void) => {
  parchearHistorial();
  window.addEventListener("hashchange", cb);
  window.addEventListener("agave:hash", cb);
  return () => {
    window.removeEventListener("hashchange", cb);
    window.removeEventListener("agave:hash", cb);
  };
};

/** Fragmento de la URL (sin "#") como estado; permite enlaces directos como /evidencias/#EV-001. */
export function useHash(): [string, (h: string) => void] {
  const hash = useSyncExternalStore(
    suscribir,
    () => decodeURIComponent(window.location.hash.slice(1)),
    () => "",
  );
  const fijar = useCallback((h: string) => {
    const url = window.location.pathname + window.location.search + (h ? `#${h}` : "");
    window.history.replaceState(window.history.state, "", url);
  }, []);
  return [hash, fijar];
}
