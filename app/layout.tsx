import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AuraX Studio — Güvenlik Bildirimi",
  description: "Site güvenlik açığı nedeniyle geçici olarak erişime kapatılmıştır.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  void children;

  return (
    <html lang="tr">
      <body className="min-h-screen bg-[#050507] text-white antialiased overflow-x-hidden selection:bg-red-500/30 selection:text-red-200">
        <main className="relative flex min-h-screen w-full items-center justify-center px-5 py-10">
          {/* Arka plan hafif ışık katmanları */}
          <div className="pointer-events-none fixed inset-0 overflow-hidden">
            <div className="absolute left-1/2 top-1/2 h-[520px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-red-600/10 blur-[130px]" />
            <div className="absolute left-1/2 top-0 h-[280px] w-[600px] -translate-x-1/2 rounded-full bg-purple-600/10 blur-[120px]" />
            <div
              className="absolute inset-0 opacity-[0.03]"
              style={{
                backgroundImage:
                  "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
                backgroundSize: "40px 40px",
              }}
            />
          </div>

          {/* Ana Güvenlik Kartı */}
          <section className="relative z-10 w-full max-w-xl rounded-3xl border border-red-500/25 bg-black/75 p-8 text-center shadow-[0_0_80px_rgba(239,68,68,0.12)] backdrop-blur-2xl md:p-12">
            {/* Logo */}
            <div className="mb-8 flex justify-center">
              <img
                src="/Aurax_20261109_044639_0000.svg"
                alt="AuraX Studio"
                className="h-auto w-36 rounded-xl border border-white/10 shadow-lg md:w-44"
              />
            </div>

            {/* Kırmızı Kalkan İkonu */}
            <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl border border-red-500/30 bg-red-500/10 text-red-400 shadow-[0_0_30px_rgba(239,68,68,0.2)]">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-8 w-8"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                <path d="M12 8v4" />
                <path d="M12 16h.01" />
              </svg>
            </div>

            {/* Durum Rozeti */}
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-red-500/30 bg-red-500/10 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-red-300">
              <span className="h-2 w-2 rounded-full bg-red-500 animate-pulse shadow-[0_0_10px_rgba(239,68,68,0.9)]" />
              Erişim Geçici Olarak Kilitlendi
            </div>

            {/* Başlık */}
            <h1 className="mb-4 text-2xl font-bold tracking-tight text-white md:text-4xl">
              Güvenlik Açığı Tespit Edildi
            </h1>

            {/* Açıklama */}
            <p className="mx-auto mb-8 max-w-md text-sm leading-relaxed text-neutral-300 md:text-base">
              Sistemimizde tespit edilen bir güvenlik açığı nedeniyle{" "}
              <span className="font-medium text-white">AuraX Studio</span>{" "}
              geçici olarak tamamen erişime kapatılmıştır. Kullanıcı güvenliği
              için tüm hizmetler ve sayfalar inceleme tamamlanana kadar
              durdurulmuştur.
            </p>

            {/* Durum Özeti Kutusu */}
            <div className="mb-8 grid grid-cols-1 gap-3 rounded-2xl border border-white/10 bg-white/[0.03] p-4 text-left sm:grid-cols-2">
              <div>
                <p className="text-[11px] uppercase tracking-wider text-neutral-500">
                  Sistem Durumu
                </p>
                <p className="mt-1 font-mono text-xs font-semibold text-red-400">
                  ERİŞİM DURDURULDU
                </p>
              </div>
              <div className="sm:border-l sm:border-white/10 sm:pl-4">
                <p className="text-[11px] uppercase tracking-wider text-neutral-500">
                  İşlem
                </p>
                <p className="mt-1 font-mono text-xs font-semibold text-purple-300">
                  GÜVENLİK İNCELEMESİ
                </p>
              </div>
            </div>

            {/* Alt Telif */}
            <p className="font-mono text-xs tracking-widest text-neutral-500">
              © 2026 AuraX Studio
            </p>
          </section>
        </main>
      </body>
    </html>
  );
}
