"use client";

import * as React from "react";
import { useAuth } from "./auth/AuthProvider";
import { useToast } from "./Toast";

export interface InquiryModalProps {
  open: boolean;
  onClose: () => void;
  /** Hangi modelle ilgili soru — başlık olarak gösterilir */
  topic: string;
  /** Mod: soru / teklif */
  kind: "soru" | "teklif";
}

const KEY = "punto.inquiries";

interface Inquiry {
  id: string;
  date: string;
  kind: "soru" | "teklif";
  topic: string;
  text: string;
  customerName: string;
  customerEmail: string;
}

export function saveInquiry(i: Omit<Inquiry, "id" | "date">) {
  if (typeof window === "undefined") return;
  try {
    const raw = localStorage.getItem(KEY);
    const list: Inquiry[] = raw ? JSON.parse(raw) : [];
    list.unshift({
      ...i,
      id: `INQ-${Date.now()}`,
      date: new Date().toISOString(),
    });
    localStorage.setItem(KEY, JSON.stringify(list));
  } catch {}
}

export function listInquiries(): Inquiry[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? JSON.parse(raw) : [];
  } catch { return []; }
}

export function InquiryModal({ open, onClose, topic, kind }: InquiryModalProps) {
  const { user } = useAuth();
  const toast = useToast();
  const [text, setText] = React.useState("");

  React.useEffect(() => {
    if (!open) setText("");
  }, [open]);

  React.useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open || !user) return null;

  const send = (e: React.FormEvent) => {
    e.preventDefault();
    if (!text.trim()) return;
    saveInquiry({
      kind,
      topic,
      text: text.trim(),
      customerName: user.name,
      customerEmail: user.email,
    });
    toast(kind === "soru" ? "Sorun atölyeye iletildi" : "Teklif talebin alındı");
    onClose();
  };

  const title = kind === "teklif" ? "TEKLİF AL" : "SORU SOR";
  const placeholder = kind === "teklif"
    ? "Bütçe, düğün tarihi, beklediğin teslim süresi gibi konuşalım..."
    : "Aklındaki soruyu yaz — kumaş, ölçü, prova, ne istersen...";

  return (
    <div
      className="pw-login-overlay"
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
    >
      <div className="pw-login-modal" role="dialog" aria-modal="true">
        <button className="pw-login-close" onClick={onClose} aria-label="Kapat">×</button>

        <div className="pw-login-head">
          <div className="pw-tag" style={{ color: "var(--muted)" }}>{topic}</div>
          <h2 className="pw-display pw-login-title">{title}</h2>
          <p className="pw-serif pw-login-sub">
            {kind === "teklif"
              ? "Modele özel teklif için kısaca isteğini yaz. Selin 24 saat içinde sana döner."
              : "Selin sana 24 saat içinde dönecek. Mesaj WhatsApp'tan da düşer."}
          </p>
        </div>

        <form className="pw-login-form" onSubmit={send}>
          <div>
            <label className="pw-label">Gönderen</label>
            <input className="pw-field" value={user.name} disabled style={{ opacity: .7 }} />
          </div>
          <div>
            <label className="pw-label">Mesajın</label>
            <textarea
              className="pw-field"
              rows={5}
              placeholder={placeholder}
              value={text}
              onChange={(e) => setText(e.target.value)}
              autoFocus
              style={{ resize: "vertical", minHeight: 120 }}
            />
          </div>
          <button
            type="submit"
            className="pw-btn pw-btn-fill pw-btn-block"
            disabled={!text.trim()}
          >
            GÖNDER →
          </button>
        </form>

        <div className="pw-login-foot">
          ATÖLYE 24 SAAT İÇİNDE DÖNER · {user.email}
        </div>
      </div>
    </div>
  );
}
