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
      <body className="min-h-screen bg-[#06040a] text-white antialiased overflow-x-hidden selection:bg-[#c084fc]/30 selection:text-[#faf5ff]">
        <main className="relative flex min-h-screen w-full items-center justify-center px-5 py-10">
          {/* Arka plan #c084fc ortam ışıkları */}
          <div className="pointer-events-none fixed inset-0 overflow-hidden">
            <div className="absolute left-1/2 top-1/2 h-[560px] w-[560px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#c084fc]/18 blur-[150px]" />
            <div className="absolute left-1/2 top-0 h-[300px] w-[660px] -translate-x-1/2 rounded-full bg-[#c084fc]/12 blur-[130px]" />
            <div
              className="absolute inset-0 opacity-[0.035]"
              style={{
                backgroundImage:
                  "linear-gradient(rgba(192,132,252,0.45) 1px, transparent 1px), linear-gradient(90deg, rgba(192,132,252,0.45) 1px, transparent 1px)",
                backgroundSize: "40px 40px",
              }}
            />
          </div>

          {/* Tek Ekranlı Güvenlik Açığı Kartı */}
          <section className="relative z-10 w-full max-w-xl overflow-hidden rounded-3xl border border-[#c084fc]/30 bg-[#0b0712]/80 p-6 shadow-[0_0_90px_rgba(192,132,252,0.18)] backdrop-blur-2xl sm:p-8 md:p-10">
            {/* Üst #c084fc Işık Çizgisi */}
            <div className="pointer-events-none absolute top-0 left-1/2 h-px w-3/4 -translate-x-1/2 bg-gradient-to-r from-transparent via-[#c084fc] to-transparent opacity-85" />

            {/* GIF Görseli */}
            <div className="mb-7 flex justify-center">
              <img
                src="/1000011217_2.gif"
                alt="AuraX Studio"
                className="h-auto w-44 rounded-xl border border-[#c084fc]/35 shadow-[0_0_36px_rgba(192,132,252,0.32)] md:w-52"
              />
            </div>

            {/* Üst Başlık ve Rozet */}
            <div className="mb-8 text-center">
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#c084fc]/40 bg-[#c084fc]/15 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#e9d5ff]">
                <span className="h-2 w-2 rounded-full bg-[#c084fc] animate-pulse shadow-[0_0_12px_rgba(192,132,252,0.95)]" />
                Erişim Kilitlendi
              </div>
              <h1 className="mb-3 bg-gradient-to-r from-white via-[#f3e8ff] to-[#c084fc] bg-clip-text text-2xl font-bold tracking-tight text-transparent md:text-3xl">
                Güvenlik Açığı Tespit Edildi
              </h1>
              <p className="mx-auto max-w-md text-sm leading-relaxed text-[#f3e8ff]/75">
                <span className="font-medium text-white">AuraX Studio</span>{" "}
                kullanıcı güvenliğini korumak amacıyla geçici olarak yalnızca bu
                bildirim ekranına alınmıştır.
              </p>
            </div>

            {/* Steps Bileşeni */}
            <div className="mx-auto mb-8 w-full max-w-[420px] rounded-2xl border border-[#c084fc]/25 bg-[#c084fc]/[0.05] p-5 sm:p-6">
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
            <p className="text-center font-mono text-xs tracking-widest text-[#c084fc]/60">
              © 2026 AuraX Studio
            </p>
          </section>
        </main>
      </body>
    </html>
  );
}
