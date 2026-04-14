import { useState, useEffect, useRef } from "react";
import confetti from "canvas-confetti";

// --------------------
// Utility
// --------------------
const playClickSound = () => {
  try {
    const audio = new Audio("/click.mp3");
    audio.volume = 0.25;
    audio.play().catch(() => {});
  } catch (e) {}
};

export default function App() {
  const [step, setStep] = useState(0);
  const [typedText, setTypedText] = useState("");
  const [syncProgress, setSyncProgress] = useState(0);
  const canvasRef = useRef(null);
  const audioRef = useRef(null);

  const fullText =
    "Hey you... I don’t say this enough, but you matter to me more than you realize.";

  const startMusic = () => {
    if (audioRef.current) return;
    const audio = new Audio("/romantic.mp3");
    audio.loop = true;
    audio.volume = 0.2;
    audio.play().catch(() => {});
    audioRef.current = audio;
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    let particles = [];
    let frame;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    resize();
    window.addEventListener("resize", resize);

    for (let i = 0; i < 65; i++) {
      particles.push({
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        vx: (Math.random() - 0.5) * 0.7,
        vy: -Math.random() * 1.3 - 0.3,
        r: Math.random() * 2.2 + 0.6,
        life: Math.random() * 120,
      });
    }

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particles.forEach((p) => {
        ctx.beginPath();
        ctx.fillStyle = "rgba(255,120,40,0.25)";
        ctx.shadowBlur = 18;
        ctx.shadowColor = "rgba(255,80,0,0.45)";
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();

        p.x += p.vx;
        p.y += p.vy;
        p.vx += Math.sin(p.y * 0.01) * 0.01;
        p.life -= 1;

        if (p.life <= 0 || p.y < 0) {
          p.x = Math.random() * canvas.width;
          p.y = canvas.height;
          p.life = 120;
        }
      });

      frame = requestAnimationFrame(draw);
    };

    draw();
    return () => cancelAnimationFrame(frame);
  }, []);

  useEffect(() => {
    if (step !== 2) return;

    let i = 0;
    const interval = setInterval(() => {
      setTypedText(fullText.slice(0, i));
      i++;
      if (i > fullText.length) clearInterval(interval);
    }, 55);

    return () => clearInterval(interval);
  }, [step]);

  useEffect(() => {
    if (step !== 1) return;

    let p = 0;
    const interval = setInterval(() => {
      p += 2;
      setSyncProgress(p);

      if (p >= 100) {
        clearInterval(interval);
        setTimeout(() => setStep(2), 900);
      }
    }, 55);

    return () => clearInterval(interval);
  }, [step]);

  const next = () => {
    playClickSound();
    startMusic();
    setStep((s) => s + 1);
  };

  return (
    <div className="h-screen w-screen bg-black text-white flex items-center justify-center overflow-hidden relative">
      <div className="absolute inset-0 bg-black" />
      <canvas ref={canvasRef} className="absolute inset-0" />

      <div className="relative z-10 text-center max-w-md w-full px-4">
        {step === 0 && (
          <div onClick={next} className="animate-pulse cursor-pointer">
            <h1 className="text-2xl">Something built around us...</h1>
            <p className="text-sm opacity-60">tap to begin</p>
          </div>
        )}

        {step === 1 && (
          <div>
            <p className="mb-4 opacity-70">syncing emotional compatibility...</p>
            <div className="h-1 bg-white/10 w-full">
              <div
                className="h-1 bg-pink-500 transition-all"
                style={{ width: `${syncProgress}%` }}
              />
            </div>
            <p className="text-xs opacity-50 mt-3">calculating chaos potential</p>
          </div>
        )}

        {step === 2 && (
          <div onClick={next}>
            <p className="text-lg min-h-[80px] leading-relaxed">
              {typedText}
            </p>
            <p className="text-xs opacity-60">tap to continue</p>
          </div>
        )}

        {step === 3 && <MessageSequence onDone={() => setStep(4)} />}
        {step === 4 && <QuizGame onDone={() => setStep(5)} />}

        {/* decoding destiny (now slowed + penultimate emphasis) */}
        {step === 5 && <DecodingDestiny onDone={() => setStep(6)} />}

        {step === 6 && <UnlockCardGame onDone={() => setStep(7)} />}
        {step === 7 && <FinalReveal />}
      </div>
    </div>
  );
}

/* -------------------- NEW CONTROLLED TRANSITION -------------------- */
function DecodingDestiny({ onDone }) {
  useEffect(() => {
    const t1 = setTimeout(() => {}, 1200);
    const t2 = setTimeout(() => {}, 2800);
    const t3 = setTimeout(() => onDone(), 5200);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, []);

  return (
    <div className="space-y-4 text-lg">
      <p className="text-pink-400 animate-pulse">decoding destiny...</p>
      <p className="opacity-70">analyzing emotional trajectory...</p>
      <p className="opacity-60">this may take a moment…</p>
    </div>
  );
}

function MessageSequence({ onDone }) {
  const [i, setI] = useState(0);

  useEffect(() => {
    const t1 = setTimeout(() => setI(1), 2200);
    const t2 = setTimeout(() => setI(2), 5200);
    const t3 = setTimeout(() => setI(3), 8200);
    const t4 = setTimeout(() => onDone(), 11000);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(t4);
    };
  }, []);

  return (
    <div className="space-y-4 text-lg">
      {i >= 1 && <p className="opacity-80">you mean a lot to me...</p>}
      {i >= 2 && <p className="opacity-80">i have a few questions for you...</p>}
      {i >= 3 && <p className="opacity-80">are you ready?</p>}
    </div>
  );
}

function QuizGame({ onDone }) {
  const [q, setQ] = useState(0);

  const questions = [
    { q: "Where did we first connect?", options: ["Online", "Through friends", "Random moment"] },
    { q: "Who usually starts chaos?", options: ["Me", "You", "Both equally"] },
    { q: "What defines us most?", options: ["Comfort", "Chaos", "Both"] }
  ];

  const progress = (q / questions.length) * 100;

  const pick = () => {
    playClickSound();
    if (q < questions.length - 1) setQ(q + 1);
    else onDone();
  };

  return (
    <div>
      <div className="mb-4">
        <div className="h-1 bg-white/10 w-full rounded">
          <div className="h-1 bg-pink-500 rounded transition-all" style={{ width: `${progress}%` }} />
        </div>
      </div>

      <h2 className="text-lg mb-6">{questions[q].q}</h2>

      <div className="space-y-4">
        {questions[q].options.map((o, i) => (
          <div
            key={i}
            onClick={(e) => {
              playClickSound();
              e.currentTarget.style.transform = "translateY(6px) scale(0.97)";
              setTimeout(() => {
                e.currentTarget.style.transform = "translateY(0) scale(1)";
              }, 160);
              pick(i);
            }}
            className="bg-white/10 border border-white/10 p-4 rounded-xl cursor-pointer transition-all hover:bg-white/20 active:scale-95"
          >
            {o}
          </div>
        ))}
      </div>
    </div>
  );
}

function UnlockCardGame({ onDone }) {
  const [phase, setPhase] = useState("pick");

  const pick = () => {
    playClickSound();
    setPhase("spin");

    setTimeout(() => setPhase("reveal"), 2200);
    setTimeout(() => setPhase("result"), 9000);
    setTimeout(() => onDone(), 8000);
  };

  return (
    <div>
      {phase === "pick" && (
        <div className="flex gap-6 justify-center">
          {[1, 2].map((id) => (
            <div
              key={id}
              onClick={pick}
              className="w-28 h-40 bg-gradient-to-br from-pink-500/40 to-purple-600/40 rounded-xl flex items-center justify-center cursor-pointer transform transition duration-700 hover:scale-105"
            >
              SEALED
            </div>
          ))}
        </div>
      )}

      {phase === "spin" && <div className="mt-10 animate-spin">flipping...</div>}

      {phase === "reveal" && <div className="mt-6 animate-pulse">decoding destiny...</div>}

      {phase === "result" && (
        <div className="mt-6 text-lg space-y-3">
          <p className="text-pink-400 animate-pulse">hmmm… interesting choice</p>
          <p className="opacity-80">processing outcome slowly…</p>
          <p className="text-white">
            you are paying for our next bowling date 🎳😂
          </p>
        </div>
      )}
    </div>
  );
}

function FinalReveal() {
  return (
    <div className="text-center space-y-4">
      <p className="text-pink-400 text-xl animate-pulse">
        you are paying for our next bowling date 🎳😂
      </p>
      <p className="opacity-70">decision locked. no retries.</p>
    </div>
  );
}