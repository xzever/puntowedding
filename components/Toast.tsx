"use client";

import * as React from "react";

interface Toast {
  id: number;
  text: string;
}

type ToastFn = (text: string) => void;

const ToastCtx = React.createContext<ToastFn | null>(null);

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = React.useState<Toast[]>([]);
  const idRef = React.useRef(0);

  const push = React.useCallback((text: string) => {
    const id = ++idRef.current;
    setToasts((s) => [...s, { id, text }]);
    setTimeout(() => {
      setToasts((s) => s.filter((t) => t.id !== id));
    }, 2400);
  }, []);

  return (
    <ToastCtx.Provider value={push}>
      {children}
      <div className="pw-toast-stack" aria-live="polite">
        {toasts.map((t) => (
          <div key={t.id} className="pw-toast">
            {t.text}
          </div>
        ))}
      </div>
    </ToastCtx.Provider>
  );
}

export function useToast(): ToastFn {
  const fn = React.useContext(ToastCtx);
  if (!fn) {
    // Provider yoksa sessizce konsola yaz, kırılma
    return (text: string) => console.log("[toast]", text);
  }
  return fn;
}
