import type { Metadata } from "next";
import "./globals.css";
import "@/components/ui/steps.css";
import { Steps } from "@/components/ui/steps";

export const metadata: Metadata = {
  title: "AuraX Studio — Güvenlik Açığı Bildirimi",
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
          {/* Arka plan ortam ışıkları */}
          <div className="pointer-events-none fixed inset-0 overflow-hidden">
            <div className="absolute left-1/2 top-1/2 h-[540px] w-[540px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-red-600/10 blur-[140px]" />
            <div className="absolute left-1/2 top-0 h-[280px] w-[620px] -translate-x-1/2 rounded-full bg-purple-600/12 blur-[120px]" />
            <div
              className="absolute inset-0 opacity-[0.03]"
              style={{
                backgroundImage:
                  "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
                backgroundSize: "40px 40px",
              }}
            />
          </div>

          {/* Tek Ekranlı Güvenlik Açığı Kartı */}
          <section className="relative z-10 w-full max-w-xl rounded-3xl border border-red-500/25 bg-black/75 p-6 shadow-[0_0_80px_rgba(239,68,68,0.12)] backdrop-blur-2xl sm:p-8 md:p-10">
            {/* Logo */}
            <div className="mb-7 flex justify-center">
              <img
                src="/Aurax_20261109_044639_0000.svg"
                alt="AuraX Studio"
                className="h-auto w-36 rounded-xl border border-white/10 shadow-lg md:w-44"
              />
            </div>

            {/* Üst Başlık ve Rozet */}
            <div className="mb-8 text-center">
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-red-500/30 bg-red-500/10 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-red-300">
                <span className="h-2 w-2 rounded-full bg-red-500 animate-pulse shadow-[0_0_10px_rgba(239,68,68,0.9)]" />
                Erişim Kilitlendi
              </div>
              <h1 className="mb-3 text-2xl font-bold tracking-tight text-white md:text-3xl">
                Güvenlik Açığı Tespit Edildi
              </h1>
              <p className="mx-auto max-w-md text-sm leading-relaxed text-neutral-300">
                <span className="font-medium text-white">AuraX Studio</span>{" "}
                kullanıcı güvenliğini korumak amacıyla geçici olarak yalnızca bu
                bildirim ekranına alınmıştır.
              </p>
            </div>

            {/* Steps Bileşeni */}
            <div className="mx-auto mb-8 w-full max-w-[420px] rounded-2xl border border-white/10 bg-white/[0.03] p-5 sm:p-6">
              <Steps
                orientation="vertical"
                current={2}
                aria-label="Güvenlik durumu adımları"
                items={[
                  {
                    title: "Sistem izleme",
                    description: "Anormal etkinlik ve güvenlik riski algılandı",
                  },
                  {
                    title: "Erişim durduruldu",
                    description: "Tüm sayfalar ve API servisleri kilitlendi",
                  },
                  {
                    title: "Güvenlik doğrulaması",
                    description:
                      "Doğrulama başarısız. Güvenlik açığı inceleniyor.",
                    status: "error",
                  },
                  {
                    title: "Yama ve yeniden açılış",
                    description:
                      "İnceleme tamamlandığında sistem tekrar açılacak",
                  },
                ]}
              />
            </div>

            {/* Alt Bilgi */}
            <p className="text-center font-mono text-xs tracking-widest text-neutral-500">
              © 2026 AuraX Studio
            </p>
          </section>
        </main>
      </body>
    </html>
  );
}
