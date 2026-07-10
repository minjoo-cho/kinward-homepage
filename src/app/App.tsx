import { useState, useEffect, useRef, type RefObject } from "react";
import { Smartphone, Users, CreditCard, ArrowRight, AlertTriangle } from "lucide-react";

const CTA_URL = "https://walla.my/v/dAdZuDVHSn2CcGdVGb5f";

function sr(seed: number) {
  const x = Math.sin(seed + 1) * 10000;
  return x - Math.floor(x);
}

const rawDots = Array.from({ length: 300 }, (_, i) => ({
  id: i,
  x: sr(i * 3) * 92 + 4,
  y: sr(i * 3 + 1) * 92 + 4,
  r: 1.3 + sr(i * 3 + 2) * 1.4,
  tier: i === 0 ? "alert" : i < 30 ? "warning" : "normal",
}));
const dots = [...rawDots].sort((a, b) => sr(a.id * 13 + 5) - sr(b.id * 13 + 5));
const alertDot = dots.find(d => d.tier === "alert")!;

function useProgress(ref: RefObject<HTMLElement | null>) {
  const [p, setP] = useState(0);
  useEffect(() => {
    const fn = () => {
      if (!ref.current) return;
      const rect = ref.current.getBoundingClientRect();
      const total = ref.current.offsetHeight - window.innerHeight;
      if (total <= 0) return;
      setP(Math.max(0, Math.min(1, -rect.top / total)));
    };
    window.addEventListener("scroll", fn, { passive: true });
    fn();
    return () => window.removeEventListener("scroll", fn);
  }, [ref]);
  return p;
}

function useFadeIn(threshold = 0.2) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return { ref, visible };
}

function FadeUp({ children, delay = 0, threshold = 0.15 }: {
  children: React.ReactNode; delay?: number; threshold?: number;
}) {
  const { ref, visible } = useFadeIn(threshold);
  return (
    <div ref={ref} style={{
      opacity: visible ? 1 : 0,
      transform: visible ? "none" : "translateY(24px)",
      transition: `opacity 0.85s ease ${delay}s, transform 0.85s ease ${delay}s`,
    }}>
      {children}
    </div>
  );
}

function GlitchAvatar() {
  const [on, setOn] = useState(false);
  const [f, setF] = useState(0);
  const t = useRef<ReturnType<typeof setTimeout> | null>(null);
  const iv = useRef<ReturnType<typeof setInterval> | null>(null);

  const start = () => {
    setOn(true);
    let n = 0;
    iv.current = setInterval(() => setF(++n % 8), 65);
    t.current = setTimeout(() => { setOn(false); clearInterval(iv.current!); }, 1500);
  };
  const stop = () => { setOn(false); clearTimeout(t.current!); clearInterval(iv.current!); };
  useEffect(() => () => stop(), []);

  const dx = (sr(f * 3 + 1) - 0.5) * 12;
  const sliceTop = Math.floor(sr(f * 7) * 55 + 10);
  const sliceH = Math.floor(sr(f * 7 + 1) * 22 + 6);

  return (
    <div className="relative cursor-pointer select-none" onMouseEnter={start} onMouseLeave={stop}
      style={{ width: 88, height: 88, flexShrink: 0 }}>
      <div className="absolute inset-0 rounded-full" style={{ border: `2.5px solid ${on ? "rgba(255,51,34,0.8)" : "rgba(255,255,255,0.18)"}`, transition: "border-color 0.12s", zIndex: 10 }} />
      <div className="absolute inset-0 rounded-full flex items-center justify-center overflow-hidden" style={{ background: "linear-gradient(145deg,#1C1C2E,#281820)", fontSize: 40 }}>
        <span style={{ transform: on ? `translate(${dx}px,${(sr(f*3+2)-0.5)*5}px)` : "none", transition: on ? "none" : "transform 0.3s ease", opacity: on ? 0.45 : 1 }}>&#128522;</span>
      </div>
      {on && <div className="absolute inset-x-0 overflow-hidden flex items-center justify-center" style={{ top: `${sliceTop}%`, height: `${sliceH}%`, background: "#0A0A12", zIndex: 5 }}>
        <span style={{ fontSize: 40, marginTop: `-${sliceTop * 0.8}%`, transform: `translateX(${-dx * 1.2}px)`, opacity: 0.9 }}>&#128100;</span>
      </div>}
      {on && <>
        <div className="absolute inset-0 rounded-full flex items-center justify-center overflow-hidden pointer-events-none" style={{ zIndex: 6, mixBlendMode: "screen" }}>
          <span style={{ fontSize: 40, transform: `translate(${-dx*0.5}px,2px)`, opacity: 0.3, color: "#ff0000" }}>&#128522;</span>
        </div>
        <div className="absolute inset-0 rounded-full flex items-center justify-center overflow-hidden pointer-events-none" style={{ zIndex: 6, mixBlendMode: "screen" }}>
          <span style={{ fontSize: 40, transform: `translate(${dx*0.5}px,-2px)`, opacity: 0.3, color: "#00ffff" }}>&#128522;</span>
        </div>
      </>}
      <div className="absolute inset-0 rounded-full pointer-events-none" style={{ background: "repeating-linear-gradient(0deg,transparent,transparent 2px,rgba(0,0,0,0.2) 2px,rgba(0,0,0,0.2) 4px)", zIndex: 7 }} />
      {on && <div className="absolute -inset-2 rounded-full pointer-events-none" style={{ boxShadow: "0 0 22px rgba(255,51,34,0.55)", zIndex: 8 }} />}
    </div>
  );
}

function IMessageChat() {
  const [step, setStep] = useState(0);
  const msgs = [
    { text: "Darling, I miss you already", stamp: null },
    { text: "I just need a little help this time...", stamp: "2 months later" },
    { text: "You're the only one I trust.", stamp: "3 months later" },
  ];
  useEffect(() => {
    const ts = [setTimeout(() => setStep(1), 900), setTimeout(() => setStep(2), 2700), setTimeout(() => setStep(3), 4800)];
    return () => ts.forEach(clearTimeout);
  }, []);

  return (
    <div style={{ width: 270, background: "#000", borderRadius: 26, overflow: "hidden", border: "1px solid rgba(255,255,255,0.09)" }}>
      <div className="flex items-center justify-between px-5 pt-3 pb-1">
        <span style={{ color: "#fff", fontSize: "0.68rem", fontWeight: 600 }}>9:41</span>
        <div style={{ width: 15, height: 7, border: "1px solid rgba(255,255,255,0.35)", borderRadius: 2, position: "relative" }}>
          <div style={{ position: "absolute", inset: 1, right: 4, background: "#30D158", borderRadius: 1 }} />
        </div>
      </div>
      <div className="flex flex-col items-center gap-1 py-3" style={{ borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
        <div className="w-9 h-9 rounded-full flex items-center justify-center text-lg" style={{ background: "#2C2C2E" }}>&#128522;</div>
        <div style={{ color: "#fff", fontSize: "0.7rem", fontWeight: 600 }}>Robert H.</div>
        <div style={{ color: "#8E8E93", fontSize: "0.58rem" }}>iMessage</div>
      </div>
      <div className="flex flex-col gap-0.5 px-3 py-3" style={{ minHeight: 140 }}>
        {step >= 1 && <div className="text-center mb-1" style={{ color: "#8E8E93", fontSize: "0.56rem", animation: "fadeUp 0.3s ease forwards" }}>Day 1 &middot; 6:02 PM</div>}
        {msgs.slice(0, step).map((m, i) => (
          <div key={i}>
            {m.stamp && <div className="text-center my-2" style={{ color: i === 2 ? "rgba(255,80,60,0.85)" : "#8E8E93", fontSize: "0.56rem", animation: "fadeUp 0.3s ease forwards" }}>{m.stamp}</div>}
            <div className="flex justify-start" style={{ animation: "bubbleIn 0.3s cubic-bezier(0.34,1.4,0.64,1) forwards" }}>
              <div className="px-3 py-2 leading-relaxed" style={{
                background: i === 2 ? "rgba(70,8,8,0.95)" : "#1C1C1E",
                color: i === 2 ? "#FF9999" : "#FFF",
                borderRadius: "16px 16px 16px 3px",
                maxWidth: "84%", fontSize: "0.8rem",
                fontFamily: "-apple-system,'SF Pro Text',sans-serif",
                border: i === 2 ? "1px solid rgba(255,51,34,0.25)" : "none",
              }}>{m.text}</div>
            </div>
          </div>
        ))}
      </div>
      <div className="flex items-center gap-2 px-3 py-2" style={{ borderTop: "1px solid rgba(255,255,255,0.05)" }}>
        <div className="flex-1 px-3 py-1.5 rounded-full text-xs" style={{ background: "#1C1C1E", color: "#48484A" }}>iMessage</div>
        <div className="w-6 h-6 rounded-full flex items-center justify-center text-xs" style={{ background: "#1C1C1E", color: "#48484A" }}>&#8593;</div>
      </div>
    </div>
  );
}

function VictimQuotes() {
  const [idx, setIdx] = useState(0);
  const qs = [
    { text: 'The man that I loved was never real.', accent: false },
    { text: 'Everything was a lie. Just to take my money.', accent: true },
  ];
  useEffect(() => {
    const t = setInterval(() => setIdx(i => (i + 1) % 2), 4500);
    return () => clearInterval(t);
  }, []);
  return (
    <div style={{ position: "relative", width: "100%", height: "7rem" }}>
      {qs.map((q, i) => (
        <div key={i} style={{
          position: "absolute", inset: 0,
          opacity: idx === i ? 1 : 0,
          transition: "opacity 1.4s ease",
          pointerEvents: idx === i ? "auto" : "none",
          display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 4,
        }}>
          <span style={{
            fontFamily: "Georgia,'Times New Roman',serif",
            fontSize: "2.8rem", lineHeight: 0.6,
            color: q.accent ? "rgba(255,51,34,0.3)" : "rgba(255,255,255,0.08)",
            userSelect: "none", display: "block",
          }}>&ldquo;</span>
          <p style={{
            fontFamily: "Georgia,'Times New Roman',serif",
            fontSize: "clamp(0.95rem,2vw,1.15rem)",
            color: q.accent ? "#C8A09E" : "#6A6A88",
            fontStyle: "italic", fontWeight: 400, lineHeight: 1.55,
            letterSpacing: "0.015em",
            textAlign: "center",
          }}>{q.text}</p>
        </div>
      ))}
      <div style={{ position: "absolute", bottom: -14, left: "50%", transform: "translateX(-50%)", display: "flex", gap: 6 }}>
        {qs.map((_, i) => (
          <div key={i} onClick={() => setIdx(i)} style={{
            width: idx === i ? 18 : 5, height: 2, borderRadius: 2,
            background: idx === i ? "#FF3322" : "rgba(255,255,255,0.1)",
            transition: "all 0.4s ease", cursor: "pointer",
          }} />
        ))}
      </div>
    </div>
  );
}

function MissionVision() {
  return (
    <section id="mission" style={{ background: "#07070F", padding: "8rem clamp(2rem,8vw,6rem) 10rem" }}>
      <div style={{ maxWidth: 720, margin: "0 auto", display: "flex", flexDirection: "column", gap: "7rem" }}>

        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <FadeUp>
            <p className="display font-bold" style={{ fontSize: "clamp(2rem,4.5vw,3.2rem)", lineHeight: 1.1, color: "#5A5A7A" }}>
              No one should be scammed alone.
            </p>
          </FadeUp>
          <FadeUp delay={0.12}>
            <p className="display font-bold" style={{ fontSize: "clamp(2rem,4.5vw,3.2rem)", lineHeight: 1.1, color: "#ECEAE2" }}>
              We turn moments of risk into moments of connection.
            </p>
          </FadeUp>
          <FadeUp delay={0.24}>
            <a href={CTA_URL} target="_blank" rel="noopener noreferrer"
              className="group inline-flex items-center gap-3 px-7 py-3.5 rounded transition-all duration-300"
              style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.11)", color: "#ECEAE2", fontFamily: "'Barlow Condensed',sans-serif", fontWeight: 700, fontSize: "1rem", letterSpacing: "0.08em" }}>
              SEE HOW IT WORKS
              <ArrowRight size={15} className="transition-transform group-hover:translate-x-1 duration-300" />
            </a>
          </FadeUp>
        </div>

        <FadeUp>
          <p className="display font-black" style={{ fontSize: "clamp(2.8rem,7.5vw,5.6rem)", lineHeight: 0.9, letterSpacing: "-0.024em", color: "#ECEAE2" }}>
            A world where trust<br />is not a vulnerability.
          </p>
        </FadeUp>

        <div style={{ display: "flex", flexDirection: "column", gap: 14, maxWidth: 520 }}>
          <FadeUp>
            <p style={{ color: "#5A5A78", lineHeight: 1.85, fontWeight: 300, fontSize: "1.05rem" }}>
              Grooming scams work because they weaponize the best parts of us: trust, affection, hope.
            </p>
          </FadeUp>
          <FadeUp delay={0.1}>
            <p style={{ color: "#5A5A78", lineHeight: 1.85, fontWeight: 300, fontSize: "1.05rem" }}>
              {"We're building toward a world where opening your heart doesn't have to be a risk."}
            </p>
          </FadeUp>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 28 }}>
          {[
            { n: "1", text: "Scams aren't a transaction problem. They're a relationship problem.", big: false, d: 0 },
            { n: "2", text: "You can protect someone without watching them.", big: false, d: 0.08 },
            { n: "3", text: "The best intervention isn't a smarter warning. It's a human connection.", big: true, d: 0.16 },
          ].map(b => (
            <FadeUp key={b.n} delay={b.d}>
              <div style={{ display: "flex", gap: 18, alignItems: "flex-start" }}>
                <span className="mono" style={{
                  color: b.big ? "#FF3322" : "#2A2A42",
                  fontSize: "0.62rem", letterSpacing: "0.14em",
                  marginTop: b.big ? 8 : 5, flexShrink: 0,
                }}>{b.n}.</span>
                <p className="display italic" style={{
                  fontWeight: b.big ? 900 : 700,
                  fontSize: b.big ? "clamp(2rem,5vw,3.5rem)" : "clamp(1.15rem,2.6vw,1.75rem)",
                  color: b.big ? "#ECEAE2" : "#5A5A78",
                  lineHeight: b.big ? 0.97 : 1.25,
                  letterSpacing: b.big ? "-0.015em" : "0",
                }}>
                  &ldquo;{b.text}&rdquo;
                </p>
              </div>
            </FadeUp>
          ))}

          <FadeUp delay={0.24}>
            <div style={{ borderLeft: "2px solid #FF3322", paddingLeft: 20, marginTop: 8 }}>
              <p className="display font-bold" style={{ fontSize: "clamp(0.95rem,2vw,1.3rem)", color: "#FF3322" }}>
                &ldquo;If isolation is the scammer&rsquo;s weapon, connection is ours.&rdquo;
              </p>
            </div>
          </FadeUp>
        </div>
      </div>
    </section>
  );
}

function DotSection() {
  const ref = useRef<HTMLDivElement>(null);
  const p = useProgress(ref as RefObject<HTMLElement>);
  const phase = p < 0.30 ? 0 : p < 0.58 ? 1 : p < 0.82 ? 2 : 3;

  const labels = [
    { n: "300", text: "tiny shifts in behavior",             c: "#5A5A7A" },
    { n: "29",  text: "signs someone could have noticed",    c: "#FF8844" },
    { n: "1",   text: "the transfer your bank finally sees", c: "#FF3322" },
  ];
  const lbl = labels[Math.min(phase, 2)];

  return (
    <>
      <div ref={ref} id="problem" style={{ height: "280vh" }}>
        <div className="sticky top-0 h-screen overflow-hidden" style={{ background: "#07070F" }}>

          <h2 className="absolute display font-black text-center" style={{
            top: "13%", left: "50%", transform: "translateX(-50%)",
            fontSize: "clamp(1.6rem,3.5vw,2.6rem)", color: "#ECEAE2",
            opacity: phase < 3 ? 1 : 0, transition: "opacity 0.7s ease",
            whiteSpace: "nowrap",
          }}>
            Anyone can become a target.
          </h2>

          <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice">
            {phase >= 2 && <rect x="0" y="0" width="100" height="100" fill="rgba(7,7,15,0.86)" />}
            {dots.map(dot => {
              if (dot.tier === "alert") return null;
              let fill = "#28283E", r = dot.r * 0.72, opacity = 0.35;
              if (phase === 1) {
                if (dot.tier === "warning") { fill = "#FF8844"; r = dot.r * 2.2; opacity = 0.95; }
                else { fill = "#14142A"; r = dot.r * 0.58; opacity = 0.15; }
              } else if (phase >= 2) { fill = "#0E0E20"; r = dot.r * 0.48; opacity = 0.07; }
              return (
                <circle key={dot.id} cx={dot.x} cy={dot.y} r={r} fill={fill} opacity={opacity}
                  style={{ transition: "all 0.85s cubic-bezier(0.4,0,0.2,1)" }} />
              );
            })}
            {phase < 2 && (
              <circle cx={alertDot.x} cy={alertDot.y}
                r={phase === 1 ? alertDot.r * 2.6 : alertDot.r * 0.72}
                fill={phase === 1 ? "#FF3322" : "#28283E"}
                opacity={phase === 1 ? 1 : 0.35}
                style={{ transition: "all 0.85s ease" }} />
            )}
            {phase >= 2 && <>
              <circle cx={alertDot.x} cy={alertDot.y} r={6.5} fill="#FF3322" />
              <circle cx={alertDot.x} cy={alertDot.y} r={9.5} fill="none" stroke="#FF3322" strokeWidth={0.5} opacity={0.5}
                style={{ animation: "pulseRing 2s ease-out infinite" }} />
              <circle cx={alertDot.x} cy={alertDot.y} r={13.5} fill="none" stroke="#FF3322" strokeWidth={0.3} opacity={0.22}
                style={{ animation: "pulseRing 2s ease-out 0.75s infinite" }} />
            </>}
          </svg>

          <div className="absolute text-center" style={{
            bottom: "20%", left: "50%", transform: "translateX(-50%)",
            opacity: phase < 3 ? 1 : 0, transition: "opacity 0.7s ease",
          }}>
            <span className="display font-black" style={{ fontSize: "clamp(3.5rem,9vw,7rem)", color: lbl.c, letterSpacing: "-0.02em" }}>
              {lbl.n}
            </span>
            <p className="mono text-xs mt-1" style={{ color: "#3A3A58", letterSpacing: "0.12em" }}>{lbl.text}</p>
          </div>

          <div className="absolute inset-0 flex flex-col items-center justify-center gap-10 px-6 text-center"
            style={{ opacity: phase === 3 ? 1 : 0, transition: "opacity 0.9s ease", pointerEvents: phase === 3 ? "auto" : "none" }}>
            <div style={{ display: "flex", alignItems: "flex-end", gap: "clamp(20px,5vw,52px)" }}>
              <div className="flex flex-col items-center" style={{ gap: 8 }}>
                <span className="display font-black" style={{ fontSize: "clamp(4.5rem,13vw,10rem)", lineHeight: 0.88, color: "#1E1E30", letterSpacing: "-0.03em" }}>300</span>
                <span className="mono" style={{ fontSize: "0.52rem", color: "#18182A", letterSpacing: "0.14em" }}>SMALL SHIFTS</span>
              </div>
              <div style={{ width: 1, height: "clamp(3rem,8vw,6rem)", background: "linear-gradient(180deg,transparent,rgba(255,255,255,0.06))", marginBottom: 24, flexShrink: 0 }} />
              <div className="flex flex-col items-center" style={{ gap: 8 }}>
                <span className="display font-black" style={{ fontSize: "clamp(3rem,9vw,7rem)", lineHeight: 0.88, color: "rgba(255,136,68,0.28)", letterSpacing: "-0.025em" }}>29</span>
                <span className="mono" style={{ fontSize: "0.52rem", color: "rgba(255,136,68,0.2)", letterSpacing: "0.14em" }}>CLEAR SIGNS</span>
              </div>
              <div style={{ width: 1, height: "clamp(2rem,5vw,4rem)", background: "linear-gradient(180deg,transparent,rgba(255,51,34,0.12))", marginBottom: 24, flexShrink: 0 }} />
              <div className="flex flex-col items-center" style={{ gap: 8 }}>
                <span className="display font-black" style={{ fontSize: "clamp(1.8rem,5.5vw,4.2rem)", lineHeight: 0.88, color: "#FF3322", letterSpacing: "-0.015em", textShadow: "0 0 24px rgba(255,51,34,0.9),0 0 60px rgba(255,51,34,0.5)" }}>1</span>
                <span className="mono" style={{ fontSize: "0.52rem", color: "rgba(255,51,34,0.5)", letterSpacing: "0.14em" }}>TRANSFER</span>
              </div>
            </div>
            <p className="display font-bold max-w-lg" style={{ fontSize: "clamp(1.05rem,2.3vw,1.65rem)", color: "#AAAACC", lineHeight: 1.4 }}>
              Isolation grows in that gap.{" "}
              <span style={{ color: "#FF3322" }}>We reach you first.</span>
            </p>
          </div>
        </div>
      </div>

      <div className="flex flex-col items-center gap-8 px-6 pt-10 pb-20" style={{ background: "#07070F" }}>
        <p className="max-w-2xl text-center leading-[1.9]" style={{ color: "#4A4A68", fontSize: "1.05rem", fontWeight: 300 }}>
          Safety science calls this the 1:29:300 rule. Every major accident is preceded by 29 near-misses,
          and 300 small warning signs before that.{" "}
          <span style={{ color: "#AAAACC" }}>Scams follow the same curve.</span>{" "}
          {"We're built to reach you at the 300, long before it becomes the 1."}
        </p>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 w-full max-w-3xl">
          {[
            { n: "€4.2B", l: "EEA payment fraud losses, 2024" },
            { n: "85%",        l: "Borne by victims, not banks" },
            { n: "+55%",       l: "UK investment scams, H1 2025" },
            { n: "+35%",       l: "UK romance scams, H1 2025" },
          ].map(s => (
            <div key={s.n} className="flex flex-col gap-1 px-4 py-4 rounded"
              style={{ background: "rgba(255,255,255,0.022)", border: "1px solid rgba(255,255,255,0.05)" }}>
              <span className="display font-black text-2xl" style={{ color: "#FF3322" }}>{s.n}</span>
              <span className="mono" style={{ fontSize: "0.6rem", color: "#3A3A58", letterSpacing: "0.05em", lineHeight: 1.4 }}>{s.l}</span>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

function FeatureCard({ id, icon, title, tag, subtitle, items }: {
  id: string; icon: React.ReactNode; title: string; tag?: string; subtitle: string; items: string[];
}) {
  return (
    <div id={id} className="flex flex-col gap-5 p-7 rounded-lg scroll-mt-28"
      style={{ background: "rgba(12,12,22,0.95)", border: "1px solid rgba(255,255,255,0.07)" }}>
      <div className="flex items-start justify-between gap-3">
        <div className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0"
          style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)" }}>{icon}</div>
        {tag && <span className="mono text-xs px-2.5 py-1 rounded-full flex-shrink-0"
          style={{ background: "rgba(255,136,68,0.08)", border: "1px solid rgba(255,136,68,0.3)", color: "#FF8844", letterSpacing: "0.06em" }}>{tag}</span>}
      </div>
      <div>
        <h3 className="display font-bold text-xl mb-1">{title}</h3>
        {subtitle && <p className="text-sm" style={{ color: "#6A6A88" }}>{subtitle}</p>}
      </div>
      <ul className="flex flex-col gap-2.5">
        {items.map((item, i) => (
          <li key={i} className="flex gap-2.5 text-sm leading-relaxed" style={{ color: "#8888AE" }}>
            <span className="mt-2 w-1 h-1 rounded-full flex-shrink-0" style={{ background: "#3A3A58" }} />
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

function HowStep({ num, title, desc, active, onClick }: {
  num: string; title: string; desc: string; featureId?: string; active: boolean; onClick: () => void;
}) {
  return (
    <div onClick={onClick} className="flex flex-col gap-4 p-6 rounded-lg cursor-pointer transition-all duration-300"
      style={{ background: active ? "rgba(255,51,34,0.07)" : "rgba(12,12,22,0.6)", border: active ? "1px solid rgba(255,51,34,0.28)" : "1px solid rgba(255,255,255,0.06)" }}>
      <span className="mono text-xs" style={{ color: active ? "#FF3322" : "#2E2E48", letterSpacing: "0.14em" }}>{num}</span>
      <h3 className="display font-black text-2xl" style={{ color: active ? "#ECEAE2" : "#5A5A78" }}>{title}</h3>
      <p className="text-sm leading-relaxed" style={{ color: active ? "#8888AE" : "#3A3A50" }}>{desc}</p>
      {active && (
        <div className="flex items-center gap-1.5 text-xs mt-1"
          style={{ color: "#FF3322", fontFamily: "'JetBrains Mono',monospace", letterSpacing: "0.08em" }}>
          SELECTED
        </div>
      )}
    </div>
  );
}

export default function App() {
  const [activeStep, setActiveStep] = useState(0);

  const navLinks = [
    { label: "Why we exist", href: "#mission" },
    { label: "The problem",  href: "#problem" },
    { label: "How it works", href: "#features" },
  ];

  const scrollTo = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const steps = [
    { num: "01 · DETECT",  title: "Detect",  desc: "Communication pattern shifts tracked in real-time, entirely on your device. No data leaves. No server sees it.", featureId: "feature-ondevice" },
    { num: "02 · SIGNAL",  title: "Signal",  desc: "When the threshold is crossed, a content-free risk signal goes to the person you pre-designated. Just the signal — nothing else.", featureId: "feature-family" },
    { num: "03 · CONNECT", title: "Connect", desc: "They reach out person to person. Not an interrogation — the kind of conversation that actually breaks the spell.", featureId: "feature-bank" },
  ];

  return (
    <div style={{ minHeight: "100vh", overflowX: "clip", background: "#07070F", color: "#ECEAE2", fontFamily: "'DM Sans',sans-serif" }}>
      <style>{`
        @keyframes bubbleIn  { from { opacity:0; transform:translateY(5px) scale(0.97); } to { opacity:1; transform:none; } }
        @keyframes fadeUp    { from { opacity:0; transform:translateY(8px); } to { opacity:1; transform:none; } }
        @keyframes pulseRing { 0% { opacity:0.5; } 100% { r:20; opacity:0; } }
        .display { font-family:'Barlow Condensed',sans-serif; }
        .mono    { font-family:'JetBrains Mono',monospace; }
        ::-webkit-scrollbar { width:0; }
        html { scroll-behavior:smooth; }
      `}</style>

      {/* NAV */}
      <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 py-5"
        style={{ backdropFilter: "blur(20px)", background: "rgba(7,7,15,0.9)", borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
        <div className="flex items-center gap-2.5">
          <div className="relative w-5 h-5">
            <div className="absolute inset-0 rounded-full" style={{ background: "#FF3322" }} />
            <div className="absolute inset-[3px] rounded-full" style={{ background: "#07070F" }} />
          </div>
          <span className="display font-bold text-base" style={{ letterSpacing: "0.12em" }}>PATTERN</span>
        </div>
        <div className="hidden md:flex items-center gap-1">
          {navLinks.map(l => (
            <button key={l.label} onClick={() => scrollTo(l.href)}
              className="px-4 py-2 rounded text-sm transition-all duration-200 hover:text-white hover:bg-white/5"
              style={{ color: "#5A5A7A" }}>
              {l.label}
            </button>
          ))}
        </div>
        <a href={CTA_URL} target="_blank" rel="noopener noreferrer"
          className="px-5 py-2 rounded text-sm display font-bold tracking-wider hover:opacity-85 transition-opacity"
          style={{ background: "#FF3322", color: "#fff", letterSpacing: "0.08em" }}>
          GET EARLY ACCESS
        </a>
      </nav>

      {/* HERO */}
      <section className="relative min-h-screen flex flex-col items-center justify-center pt-28 pb-20 px-6 gap-12"
        style={{ background: "radial-gradient(ellipse 85% 55% at 50% 35%,rgba(50,8,8,0.8) 0%,#07070F 65%)" }}>
        <div className="absolute inset-0 pointer-events-none opacity-[0.04]"
          style={{ background: "repeating-linear-gradient(0deg,transparent,transparent 3px,rgba(255,255,255,1) 3px,rgba(255,255,255,1) 4px)" }} />

        <h1 className="display font-black text-center leading-none"
          style={{ fontSize: "clamp(3rem,9vw,7rem)", letterSpacing: "-0.018em", lineHeight: 0.9 }}>
          {"TRUST ISN’T"}
          <br />
          <span style={{ color: "#FF3322" }}>THE VULNERABILITY.</span>
        </h1>

        <div className="flex flex-col sm:flex-row items-center gap-10 sm:gap-14">
          <GlitchAvatar />
          <IMessageChat />
        </div>

        <div className="flex flex-col items-center gap-6 max-w-xl w-full">
          <VictimQuotes />
        </div>
      </section>

      {/* MISSION & VISION */}
      <MissionVision />

      {/* TARGET HOOK */}
      <section className="py-32 px-6" style={{ background: "linear-gradient(180deg,#07070F 0%,#0C0C1A 100%)" }}>
        <div className="max-w-3xl mx-auto">
          <FadeUp>
            <h2 className="display font-black leading-tight mb-8"
              style={{ fontSize: "clamp(2.2rem,5.5vw,3.8rem)", letterSpacing: "-0.015em" }}>
              Has your parent seemed&hellip;{" "}
              <span style={{ color: "#FF8844" }}>different lately?</span>
            </h2>
          </FadeUp>
          <FadeUp delay={0.1}>
            <p className="max-w-2xl" style={{ color: "#5A5A78", fontSize: "1.1rem", fontWeight: 300, lineHeight: 1.9 }}>
              Texting more than usual. Talking about someone new. Asking questions about money they never used to ask.
              <br /><br />
              <span style={{ color: "#AAAACC" }}>{"It's probably nothing."}</span>
              <span style={{ color: "#FF8844" }}>{" It's also exactly how it starts."}</span>
            </p>
          </FadeUp>
        </div>
      </section>

      {/* PROBLEM */}
      <DotSection />

      {/* FEATURES */}
      <section className="py-28 px-6" style={{ background: "#0C0C1A" }} id="features">
        <div className="max-w-5xl mx-auto flex flex-col gap-14">
          <div className="max-w-2xl">
            <FadeUp>
              <h2 className="display font-black leading-tight mb-3" style={{ fontSize: "clamp(2rem,5vw,3.4rem)", letterSpacing: "-0.01em" }}>
                Three ways we notice.<br />
                <span style={{ color: "#FF8844" }}>Without ever watching you.</span>
              </h2>
              <p style={{ color: "#4A4A62", lineHeight: 1.8 }}>{"Privacy isn't the tradeoff. It's the design."}</p>
            </FadeUp>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <FeatureCard id="feature-ondevice" icon={<Smartphone size={18} style={{ color: "#ECEAE2" }} />}
              title="On-device Detection" subtitle=""
              items={[
                "Outgoing frequency, time-of-day patterns, response latency shifts",
                "Money and investment language appearing in your own messages",
                "Platform migration: dating app → private messenger",
                "Raw data never stored — only derived risk value stays on-device",
              ]} />
            <FeatureCard id="feature-family" icon={<Users size={18} style={{ color: "#ECEAE2" }} />}
              title="Family Signal" subtitle=""
              items={[
                "Content-free risk signal only — no names, conversations, evidence",
                "Signal recipient is pre-designated by the user",
                "False positive costs one caring phone call, nothing more",
                "Signal frequency cap prevents alarm fatigue",
              ]} />
            <FeatureCard id="feature-bank" icon={<CreditCard size={18} style={{ color: "#FF8844" }} />}
              title="Bank Transfer Shield" subtitle=""
              items={[
                "On-device risk score piped into transfer confirmation via SDK",
                "Context-aware friction: re-confirm payee, delay, agent handoff",
                "Risk score never leaves the device — only friction level transmitted",
                "Reduces bank liability under UK PSR mandatory reimbursement",
              ]} />
          </div>
          <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 py-5 px-6 rounded-lg"
            style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.05)" }}>
            {["On-device only", "No verdicts on people", "Judgment stays human"].map((pr, i) => (
              <div key={pr} className="flex items-center gap-8">
                <span className="mono text-xs" style={{ color: "#3A3A55", letterSpacing: "0.1em" }}>{pr.toUpperCase()}</span>
                {i < 2 && <span style={{ color: "#1A1A2C" }}>&middot;</span>}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="py-28 px-6" style={{ background: "#07070F" }}>
        <div className="max-w-5xl mx-auto flex flex-col gap-14">
          <div className="max-w-2xl">
            <FadeUp>
              <h2 className="display font-black leading-tight mb-5" style={{ fontSize: "clamp(2rem,5vw,3.2rem)", letterSpacing: "-0.01em" }}>
                Their weapon is isolation.<br />
                <span style={{ color: "#FF3322" }}>Ours is connection.</span>
              </h2>
              <p style={{ color: "#5A5A78", lineHeight: 1.85, fontWeight: 300, maxWidth: 540 }}>
                {"A warning on their phone plays into the scammer's script. It's exactly the kind of interference they've been prepared to dismiss. A call from you doesn't."}{" "}
                <span style={{ color: "#AAAACC" }}>{"So when the signal is high, we don't warn them. We reach you."}</span>
              </p>
            </FadeUp>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {steps.map((s, i) => (
              <HowStep key={i} num={s.num} title={s.title} desc={s.desc} featureId={s.featureId}
                active={activeStep === i} onClick={() => setActiveStep(i)} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-36 px-6 text-center relative"
        style={{ background: "radial-gradient(ellipse 60% 55% at 50% 50%,rgba(55,8,8,0.9) 0%,#07070F 62%)" }}>
        <div className="relative z-10 max-w-2xl mx-auto flex flex-col items-center gap-9">
          <FadeUp>
            <div className="w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-2"
              style={{ background: "rgba(255,51,34,0.1)", border: "1px solid rgba(255,51,34,0.22)" }}>
              <AlertTriangle size={20} style={{ color: "#FF3322" }} />
            </div>
            <h2 className="display font-black leading-tight"
              style={{ fontSize: "clamp(2.2rem,6vw,4rem)", letterSpacing: "-0.022em", lineHeight: 0.93 }}>
              {"You can't always see it coming."}
              <br /><span style={{ color: "#FF3322" }}>{"But you don't have to face it alone."}</span>
            </h2>
          </FadeUp>
          <div className="flex flex-col sm:flex-row items-center gap-4">
            <a href={CTA_URL} target="_blank" rel="noopener noreferrer"
              className="px-9 py-4 rounded display font-black tracking-wider hover:opacity-85 transition-opacity"
              style={{ background: "#FF3322", color: "#fff", fontSize: "1.05rem", letterSpacing: "0.07em" }}>
              PROTECT SOMEONE YOU LOVE
            </a>
          </div>
          <p className="mono text-xs" style={{ color: "#2A2A44", letterSpacing: "0.12em" }}>
            ON-DEVICE &middot; NO MESSAGE READING &middot; JUST A CALL FROM SOMEONE WHO CARES
          </p>
          <p className="display font-bold" style={{ fontSize: "1.1rem", color: "#4A4A62", fontStyle: "italic" }}>
            &ldquo;Because trust shouldn&rsquo;t be a vulnerability.&rdquo;
          </p>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{ borderTop: "1px solid rgba(255,255,255,0.04)", background: "#07070F" }}>
        {/* Sitemap row */}
        <div className="px-8 py-12 grid grid-cols-1 sm:grid-cols-3 gap-10 max-w-5xl mx-auto">
          {/* Brand */}
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-2.5">
              <div className="relative w-4 h-4">
                <div className="absolute inset-0 rounded-full" style={{ background: "#FF3322" }} />
                <div className="absolute inset-[2.5px] rounded-full" style={{ background: "#07070F" }} />
              </div>
              <span className="display font-bold text-sm" style={{ letterSpacing: "0.12em" }}>PATTERN</span>
            </div>
            <p className="mono" style={{ fontSize: "0.6rem", color: "#2A2A40", letterSpacing: "0.06em" }}>
              Luxembourg
            </p>
          </div>

          {/* Product links */}
          <div className="flex flex-col gap-3">
            <span className="mono" style={{ fontSize: "0.55rem", color: "#1E1E30", letterSpacing: "0.18em" }}>PRODUCT</span>
            {[
              { label: "Why we exist", href: "#mission" },
              { label: "The problem",  href: "#problem" },
              { label: "How it works", href: "#features" },
              { label: "Get early access", href: CTA_URL, external: true },
            ].map(l => (
              <a key={l.label}
                href={l.href}
                target={l.external ? "_blank" : undefined}
                rel={l.external ? "noopener noreferrer" : undefined}
                onClick={!l.external ? (e) => { e.preventDefault(); scrollTo(l.href); } : undefined}
                className="text-xs hover:text-white transition-colors"
                style={{ color: "#2A2A44" }}>
                {l.label}
              </a>
            ))}
          </div>

          {/* Contact */}
          <div className="flex flex-col gap-3">
            <span className="mono" style={{ fontSize: "0.55rem", color: "#1E1E30", letterSpacing: "0.18em" }}>CONTACT</span>
            <a href="mailto:contact@kinward.eu"
              className="text-xs hover:text-white transition-colors"
              style={{ color: "#2A2A44", fontFamily: "'JetBrains Mono',monospace" }}>
              contact@kinward.eu
            </a>
            <p className="text-xs" style={{ color: "#1A1A2C", marginTop: 4 }}>Luxembourg</p>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-2"
          style={{ borderTop: "1px solid rgba(255,255,255,0.03)" }}>
          <p className="mono text-xs" style={{ color: "#14141E", letterSpacing: "0.06em" }}>
            &copy; 2025 PATTERN &middot; ALL RIGHTS RESERVED
          </p>
          <div className="flex gap-6">
            {["Privacy Policy", "Terms"].map(l => (
              <a key={l} href={CTA_URL} target="_blank" rel="noopener noreferrer"
                className="text-xs hover:text-white transition-colors" style={{ color: "#1A1A2C" }}>{l}</a>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}
