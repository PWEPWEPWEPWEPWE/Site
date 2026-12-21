"use client";

import type { CSSProperties, ReactNode } from "react";
import React, { useEffect, useRef, useState } from "react";
import { Steps } from "@/components/ui/steps";

type Lang = "tr" | "en";
type Phase = "idle" | "out" | "in";
type SwitchDirection = "to-en" | "to-tr";
type Stage = "error" | "step4" | "leaving" | "done";

interface StepEntry {
  title: string;
  description: string;
  status?: "error";
}

interface NoticeCopy {
  pageTitleError: string;
  pageTitleResolved: string;
  switcherLabel: string;
  errorBadge: string;
  errorTitle: string;
  errorDescAfterBrand: string;
  resolvedBadge: string;
  resolvedTitle: string;
  resolvedDescAfterBrand: string;
  stepsLabel: string;
  errorSteps: StepEntry[];
  resolvedSteps: StepEntry[];
  footer: string;
}

const CONTENT: Record<Lang, NoticeCopy> = {
  tr: {
    pageTitleError: "AuraX Studio — Güvenlik Açığı Bildirimi",
    pageTitleResolved: "AuraX Studio — Güvenlik Açığı Kapatıldı",
    switcherLabel: "Dil seçimi",
    errorBadge: "Erişim Kilitlendi",
    errorTitle: "Güvenlik Açığı Tespit Edildi",
    errorDescAfterBrand:
      " kullanıcı güvenliğini korumak amacıyla geçici olarak yalnızca bu bildirim ekranına alınmıştır.",
    resolvedBadge: "Sorun Giderildi",
    resolvedTitle: "Güvenlik Açığı Kapatıldı",
    resolvedDescAfterBrand:
      " güvenlik doğrulamasını tamamladı. Sistem açılıyor...",
    stepsLabel: "Güvenlik durumu adımları",
    errorSteps: [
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
        description: "Doğrulama başarısız. Güvenlik açığı inceleniyor.",
        status: "error",
      },
      {
        title: "Yama ve yeniden açılış",
        description: "İnceleme tamamlandığında sistem tekrar açılacak",
      },
    ],
    resolvedSteps: [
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
        description: "Sorun giderildi, doğrulama başarılı.",
      },
      {
        title: "Yama ve yeniden açılış",
        description: "Sistem hazırlanıyor, site yükleniyor...",
      },
    ],
    footer: "© 2026 AuraX Studio",
  },
  en: {
    pageTitleError: "AuraX Studio — Security Notice",
    pageTitleResolved: "AuraX Studio — Vulnerability Patched",
    switcherLabel: "Language selection",
    errorBadge: "Access Locked",
    errorTitle: "Security Vulnerability Detected",
    errorDescAfterBrand:
      " has been temporarily restricted to this notice screen to protect user security.",
    resolvedBadge: "Issue Resolved",
    resolvedTitle: "Vulnerability Patched",
    resolvedDescAfterBrand:
      " has completed security verification. Opening site...",
    stepsLabel: "Security status steps",
    errorSteps: [
      {
        title: "System monitoring",
        description: "Unusual activity and a security risk were detected",
      },
      {
        title: "Access suspended",
        description: "All pages and API services have been locked",
      },
      {
        title: "Security verification",
        description: "Verification failed. Vulnerability is under review.",
        status: "error",
      },
      {
        title: "Patch and reopening",
        description: "The system will reopen once the review is complete",
      },
    ],
    resolvedSteps: [
      {
        title: "System monitoring",
        description: "Unusual activity and a security risk were detected",
      },
      {
        title: "Access suspended",
        description: "All pages and API services have been locked",
      },
      {
        title: "Security verification",
        description: "Issue resolved, verification successful.",
      },
      {
        title: "Patch and reopening",
        description: "Preparing system, loading site...",
      },
    ],
    footer: "© 2026 AuraX Studio",
  },
};

export function SecurityNotice({ children }: { children?: ReactNode }) {
  const [lang, setLang] = useState<Lang>("tr");
  const [displayLang, setDisplayLang] = useState<Lang>("tr");
  const [phase, setPhase] = useState<Phase>("idle");
  const [direction, setDirection] = useState<SwitchDirection>("to-en");
  const [hasSwitched, setHasSwitched] = useState(false);
  const [cardPulse, setCardPulse] = useState(0);
  const [stage, setStage] = useState<Stage>("error");

  const outTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const idleTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const originalTitleRef = useRef<string | null>(null);

  const clearLangTimers = () => {
    if (outTimerRef.current) {
      clearTimeout(outTimerRef.current);
      outTimerRef.current = null;
    }
    if (idleTimerRef.current) {
      clearTimeout(idleTimerRef.current);
      idleTimerRef.current = null;
    }
  };

  useEffect(() => {
    originalTitleRef.current = document.title;
    try {
      const saved = window.localStorage.getItem("aurax-lang");
      if (saved === "tr" || saved === "en") {
        setLang(saved);
        setDisplayLang(saved);
      }
    } catch {
      // Depolama kısıtlıysa varsayılan dil (tr) kullanılır
    }
    return () => {
      clearLangTimers();
      if (originalTitleRef.current !== null) {
        document.title = originalTitleRef.current;
      }
    };
  }, []);

  // Akış: hata -> 2.2s tik + 4. adım -> 3.9s çıkış & sitenin kendi yükleme ekranı başlar -> 4.45s overlay kalkar
  useEffect(() => {
    const step4Timer = setTimeout(() => {
      setStage("step4");
    }, 2200);

    const leaveTimer = setTimeout(() => {
      setStage("leaving");
    }, 3900);

    const doneTimer = setTimeout(() => {
      setStage("done");
    }, 4450);

    return () => {
      clearTimeout(step4Timer);
      clearTimeout(leaveTimer);
      clearTimeout(doneTimer);
    };
  }, []);

  // Güvenlik katmanı tam açıkken arka plan kaydırmasını kilitle
  const isLocked = stage === "error" || stage === "step4";
  useEffect(() => {
    if (!isLocked) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [isLocked]);

  useEffect(() => {
    document.documentElement.lang = lang;
    if (stage === "leaving" || stage === "done") {
      if (originalTitleRef.current !== null) {
        document.title = originalTitleRef.current;
      }
      return;
    }
    const copy = CONTENT[lang];
    document.title =
      stage === "step4" ? copy.pageTitleResolved : copy.pageTitleError;
  }, [lang, stage]);

  const handleLangChange = (next: Lang) => {
    if (next === lang) return;
    clearLangTimers();
    setLang(next);
    setDirection(next === "en" ? "to-en" : "to-tr");
    setPhase("out");
    setCardPulse((prev) => prev + 1);

    try {
      window.localStorage.setItem("aurax-lang", next);
    } catch {
      // Yoksay
    }

    outTimerRef.current = setTimeout(() => {
      setDisplayLang(next);
      setPhase("in");
      setHasSwitched(true);

      idleTimerRef.current = setTimeout(() => {
        setPhase("idle");
      }, 650);
    }, 220);
  };

  const t = CONTENT[displayLang];
  const isResolved = stage === "step4" || stage === "leaving";
  const showSite = stage === "leaving" || stage === "done";

  const motionVars = {
    "--ax-exit-x": direction === "to-en" ? "-18px" : "18px",
    "--ax-enter-x": direction === "to-en" ? "18px" : "-18px",
  } as CSSProperties;

  const langItemClass = (stagger: 1 | 2 | 3) =>
    phase === "out"
      ? `ax-lang-out ax-lang-stagger-${stagger}`
      : phase === "in"
        ? `ax-lang-in ax-lang-stagger-${stagger}`
        : "";

  const stageTextClass = (stagger: 1 | 2 | 3) => {
    if (phase === "out" || phase === "in") return langItemClass(stagger);
    return isResolved ? "ax-stage-swap" : "";
  };

  const stepsWrapClass = [
    !hasSwitched && phase === "idle" ? "ax-steps-animated" : "",
    isResolved ? "ax-stage-step4" : "",
    phase === "out"
      ? "ax-lang-steps-out"
      : phase === "in"
        ? "ax-lang-steps-in"
        : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <>
      {showSite ? children : null}
      {stage !== "done" ? (
        <div
          className={`fixed inset-0 z-[9999] overflow-y-auto bg-[#06040a] text-white antialiased selection:bg-[#c084fc]/30 selection:text-[#faf5ff] ${
            stage === "leaving" ? "ax-overlay-exit" : ""
          }`}
        >
          <main className="relative flex min-h-full w-full items-center justify-center px-5 py-10">
            {/* Arka plan #c084fc ortam ışıkları */}
            <div className="pointer-events-none fixed inset-0 overflow-hidden">
              <div className="ax-bg-orb absolute left-1/2 top-1/2 h-[560px] w-[560px] rounded-full bg-[#c084fc]/18 blur-[150px]" />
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

            <section
              key="steps-card"
              style={motionVars}
              className="ax-card-enter relative z-10 w-full max-w-xl overflow-hidden rounded-3xl border border-[#c084fc]/30 bg-[#0b0712]/80 p-6 shadow-[0_0_90px_rgba(192,132,252,0.18)] backdrop-blur-2xl sm:p-8 md:p-10"
            >
              {cardPulse > 0 && (
                <div
                  key={cardPulse}
                  aria-hidden="true"
                  className="ax-switch-flash pointer-events-none absolute inset-0 rounded-3xl"
                />
              )}

              <div className="ax-line-reveal pointer-events-none absolute top-0 left-1/2 h-px w-3/4 bg-gradient-to-r from-transparent via-[#c084fc] to-transparent" />

              {/* TR / EN Dil Seçici */}
              <div className="ax-enter ax-d1 mb-6 flex justify-end">
                <div
                  role="group"
                  aria-label={t.switcherLabel}
                  className="relative grid grid-cols-2 rounded-full border border-[#c084fc]/30 bg-[#c084fc]/[0.08] p-1"
                >
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none absolute inset-y-1 left-1 w-[calc(50%-0.25rem)] rounded-full bg-[#c084fc] shadow-[0_0_16px_rgba(192,132,252,0.5)] transition-transform duration-[380ms] [transition-timing-function:cubic-bezier(0.34,1.35,0.64,1)] ${
                      lang === "en" ? "translate-x-full" : "translate-x-0"
                    }`}
                  />
                  <button
                    type="button"
                    onClick={() => handleLangChange("tr")}
                    aria-pressed={lang === "tr"}
                    className={`relative z-10 cursor-pointer rounded-full px-3.5 py-1 text-[11px] font-bold tracking-wider transition-all duration-200 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c084fc] ${
                      lang === "tr"
                        ? "text-[#12071d]"
                        : "text-[#e9d5ff]/75 hover:text-white"
                    }`}
                  >
                    TR
                  </button>
                  <button
                    type="button"
                    onClick={() => handleLangChange("en")}
                    aria-pressed={lang === "en"}
                    className={`relative z-10 cursor-pointer rounded-full px-3.5 py-1 text-[11px] font-bold tracking-wider transition-all duration-200 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c084fc] ${
                      lang === "en"
                        ? "text-[#12071d]"
                        : "text-[#e9d5ff]/75 hover:text-white"
                    }`}
                  >
                    EN
                  </button>
                </div>
              </div>

              <div className="ax-enter-scale ax-d2 mb-7 flex justify-center">
                <img
                  src="/1000011217_2.gif"
                  alt="AuraX Studio"
                  className="h-auto w-44 rounded-xl border border-[#c084fc]/35 shadow-[0_0_36px_rgba(192,132,252,0.32)] md:w-52"
                />
              </div>

              <div className="mb-8 text-center">
                <div className="ax-enter ax-d3 mb-4 inline-flex items-center gap-2 rounded-full border border-[#c084fc]/40 bg-[#c084fc]/15 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#e9d5ff]">
                  <span className="h-2 w-2 rounded-full bg-[#c084fc] animate-pulse shadow-[0_0_12px_rgba(192,132,252,0.95)]" />
                  <span
                    key={`badge-${isResolved ? "resolved" : "error"}-${displayLang}`}
                    className={`inline-block ${stageTextClass(1)}`}
                  >
                    {isResolved ? t.resolvedBadge : t.errorBadge}
                  </span>
                </div>

                <div className="ax-enter ax-d4 mb-3">
                  <div
                    key={`title-${isResolved ? "resolved" : "error"}-${displayLang}`}
                    className={stageTextClass(2)}
                  >
                    <h1 className="bg-gradient-to-r from-white via-[#f3e8ff] to-[#c084fc] bg-clip-text text-2xl font-bold tracking-tight text-transparent md:text-3xl">
                      {isResolved ? t.resolvedTitle : t.errorTitle}
                    </h1>
                  </div>
                </div>

                <div className="ax-enter ax-d4 mx-auto max-w-md">
                  <p
                    key={`desc-${isResolved ? "resolved" : "error"}-${displayLang}`}
                    className={`text-sm leading-relaxed text-[#f3e8ff]/75 ${stageTextClass(3)}`}
                  >
                    <span className="font-medium text-white">AuraX Studio</span>
                    {isResolved ? t.resolvedDescAfterBrand : t.errorDescAfterBrand}
                  </p>
                </div>
              </div>

              <div className="ax-enter ax-d5 mx-auto mb-8 w-full max-w-[420px] rounded-2xl border border-[#c084fc]/25 bg-[#c084fc]/[0.05] p-5 sm:p-6">
                <div className={stepsWrapClass}>
                  <Steps
                    key={displayLang}
                    orientation="vertical"
                    current={isResolved ? 3 : 2}
                    aria-label={t.stepsLabel}
                    items={isResolved ? t.resolvedSteps : t.errorSteps}
                  />
                </div>
              </div>

              <p className="ax-enter ax-d6 text-center font-mono text-xs tracking-widest text-[#c084fc]/60">
                {t.footer}
              </p>
            </section>
          </main>
        </div>
      ) : null}
    </>
  );
}
