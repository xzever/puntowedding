"use client";

import * as React from "react";
import Link from "next/link";
import NextImage from "next/image";
import { Icon } from "./Icon";

interface NavCol {
  title: string;
  links: { label: string; href: string }[];
}

const COLS: NavCol[] = [
  {
    title: "KOLEKSİYON",
    links: [
      { label: "SS·26 Bridal", href: "/koleksiyon" },
      { label: "Civil",         href: "/koleksiyon" },
      { label: "İkinci Gün",    href: "/koleksiyon" },
      { label: "Davet",         href: "/koleksiyon" },
      { label: "Aksesuar",      href: "/koleksiyon" },
    ],
  },
  {
    title: "ATÖLYE",
    links: [
      { label: "Hikayemiz",  href: "/hikayeler" },
      { label: "Süreç",      href: "/takip" },
      { label: "Randevu",    href: "/iletisim" },
      { label: "Provalar",   href: "/takip" },
      { label: "SSS",        href: "/iletisim" },
    ],
  },
  {
    title: "MÜŞTERİ",
    links: [
      { label: "Sipariş Takibi", href: "/takip" },
      { label: "Teslimat",       href: "/iletisim" },
      { label: "İade & Değişim", href: "/iletisim" },
      { label: "Ölçü Rehberi",   href: "/iletisim" },
      { label: "Bakım",          href: "/iletisim" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="pw-footer">
      {/* ÜST — büyük logo + bölgesel slogan */}
      <div className="pw-footer-top">
        <div className="pw-footer-brand">
          <NextImage
            src="/punto.png"
            alt="Punto Wedding"
            width={420}
            height={186}
            style={{ width: "100%", height: "auto", maxWidth: 280 }}
          />
          <p className="pw-footer-tagline">
            Bağımsız bir gelinlik atölyesi.<br />
            Lara, Antalya.
          </p>
        </div>

        {/* nav kolonları */}
        <div className="pw-footer-nav">
          {COLS.map((c) => (
            <div key={c.title} className="pw-footer-col">
              <h4 className="pw-footer-col-title">{c.title}</h4>
              <ul>
                {c.links.map((l) => (
                  <li key={l.label}>
                    <Link href={l.href}>{l.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* iletişim bilgileri */}
          <div className="pw-footer-col">
            <h4 className="pw-footer-col-title">İLETİŞİM</h4>
            <address className="pw-footer-address">
              Lara Cad. No: 47<br />
              Muratpaşa · 07230<br />
              Antalya
            </address>
            <a href="tel:+902423242626" className="pw-footer-link">+90 242 324 26 26</a>
            <a href="mailto:atolye@punto-wedding.com" className="pw-footer-link">atolye@punto-wedding.com</a>
            <div className="pw-footer-hours">
              Pzt – Cum · 11.00 – 19.00<br />
              Cmt · 12.00 – 17.00
            </div>
          </div>
        </div>
      </div>

      {/* BÜLTEN ŞERİDİ */}
      <div className="pw-footer-newsletter">
        <div>
          <h3 className="pw-footer-news-title">
            Yeni hikayeler için
          </h3>
          <p className="pw-footer-news-sub">
            Ayda bir mektup. Atölye notları, prova günlükleri, kolaj.
          </p>
        </div>
        <form className="pw-footer-news-form" onSubmit={(e) => e.preventDefault()}>
          <input
            type="email"
            placeholder="E-POSTA ADRESİNİZ"
            className="pw-footer-news-input"
            required
          />
          <button type="submit" className="pw-footer-news-btn">
            ABONE OL →
          </button>
        </form>
      </div>

      {/* SOSYAL MEDYA SATIRI */}
      <div className="pw-footer-social">
        <span className="pw-footer-social-label">İZLE</span>
        <div className="pw-footer-social-icons">
          <a href="https://instagram.com/puntowedding" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
            <Icon k="instagram" s={22} />
          </a>
          <a href="https://facebook.com/puntowedding" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
            <Icon k="facebook" s={22} />
          </a>
          <a href="https://pinterest.com/puntowedding" target="_blank" rel="noopener noreferrer" aria-label="Pinterest">
            <Icon k="pinterest" s={22} />
          </a>
          <a href="https://youtube.com/@puntowedding" target="_blank" rel="noopener noreferrer" aria-label="YouTube">
            <Icon k="youtube" s={22} />
          </a>
        </div>
      </div>

      {/* ALT BANT — yasal */}
      <div className="pw-footer-bottom">
        <div className="pw-footer-copy">
          © {new Date().getFullYear()} PUNTO WEDDING — TÜM HAKLARI SAKLIDIR
        </div>
        <div className="pw-footer-legal">
          <a href="#">KVKK Aydınlatma</a>
          <span>·</span>
          <a href="#">Çerez Politikası</a>
          <span>·</span>
          <a href="#">Mesafeli Satış</a>
          <span>·</span>
          <a href="#">Gizlilik</a>
        </div>
      </div>
    </footer>
  );
}
