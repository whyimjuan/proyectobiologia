"use client";

import { useEffect, useState } from "react";
import { AlertTriangle, LogIn } from "lucide-react";

const CLAVE_SESION = "agave:acceso";
// Acceso simbólico para la simulación escolar: no protege nada (el sitio es estático).
const USUARIO = "user13";
const CONTRASENA = "12345678910111213";

/** Pantalla de acceso con el aviso de que el sitio no es verídico. Muestra la web solo tras iniciar sesión. */
export function Acceso({ children }: { children: React.ReactNode }) {
  const [dentro, setDentro] = useState<boolean | null>(null);
  const [usuario, setUsuario] = useState("");
  const [contrasena, setContrasena] = useState("");
  const [error, setError] = useState(false);

  useEffect(() => {
    // Leer la sesión solo en el navegador; en el HTML estático no se incluye el contenido.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setDentro(sessionStorage.getItem(CLAVE_SESION) === "1");
  }, []);

  if (dentro === null) return <div className="h-full bg-tinta" />;
  if (dentro) return <>{children}</>;

  const entrar = (e: React.FormEvent) => {
    e.preventDefault();
    if (usuario.trim() === USUARIO && contrasena === CONTRASENA) {
      sessionStorage.setItem(CLAVE_SESION, "1");
      setDentro(true);
    } else setError(true);
  };

  return (
    <div className="grid min-h-full place-items-center bg-[#f4f4f2] px-4 py-10 text-[#1b1b1b]">
      <div className="w-full max-w-[440px]">
        <div role="alert" className="flex gap-3 rounded-md border-2 border-[#b3261e] bg-[#fdecea] p-4 text-[14px] leading-relaxed text-[#5c1410]">
          <AlertTriangle size={22} className="mt-0.5 shrink-0 text-[#b3261e]" />
          <div>
            <b className="block text-[15px] tracking-[0.04em]">AVISO: SITIO FALSO, NO VERÍDICO</b>
            Esta página es parte de un juicio simulado escolar. El caso, las personas, los documentos y las pruebas son
            inventados y no son verídicos. No pertenece a la Fiscalía General de la República ni a ninguna autoridad.
          </div>
        </div>

        <form onSubmit={entrar} className="mt-5 rounded-md border border-[#d5d5d0] bg-white p-7 shadow-sm">
          <h1 className="text-[20px] font-semibold">Iniciar sesión</h1>
          <p className="mt-1 text-[13.5px] text-[#5a5a5a]">Ingrese el usuario y la contraseña que le dio el equipo.</p>
          <label className="mt-5 block text-[13px] font-medium">
            Usuario
            <input value={usuario} onChange={(e) => { setUsuario(e.target.value); setError(false); }} autoComplete="username" autoFocus
              className="mt-1 h-10 w-full rounded border border-[#bdbdb8] px-3 text-[15px] outline-none focus:border-[#1b1b1b]" />
          </label>
          <label className="mt-4 block text-[13px] font-medium">
            Contraseña
            <input type="password" value={contrasena} onChange={(e) => { setContrasena(e.target.value); setError(false); }} autoComplete="current-password"
              className="mt-1 h-10 w-full rounded border border-[#bdbdb8] px-3 text-[15px] outline-none focus:border-[#1b1b1b]" />
          </label>
          {error && <p role="alert" className="mt-3 text-[13px] text-[#b3261e]">Usuario o contraseña incorrectos.</p>}
          <button type="submit" className="mt-6 flex h-10 w-full items-center justify-center gap-2 rounded bg-[#1b1b1b] text-[14px] font-medium text-white hover:bg-black">
            <LogIn size={16} /> Entrar
          </button>
        </form>
      </div>
    </div>
  );
}
