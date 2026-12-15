import { useEffect, useState } from "react";

const MESSAGES = [
  "Setting up the board...",
  "Polishing the pawns...",
  "Waking up the knights...",
  "Teaching the bishops to stay diagonal...",
  "Asking the rooks to move in straight lines...",
  "Counting all 64 squares...",
  "The queen is choosing a crown...",
  "Warming up the engine...",
  "Finding you a worthy opponent...",
];

const C = 44;      // square size in px
const SIZE = 5;    // a 5 x 5 mini board

// squares the knight lands on, with the moment it arrives (seconds into the 7 s loop)
const LANDINGS: [number, number, number][] = [
  [1, 2, 0.84],
  [3, 3, 2.59],
  [2, 1, 4.34],
  [0, 0, 6.09],
];

export const Connecting = () => {
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => clearInterval(t);
  }, []);

  const message = MESSAGES[Math.floor(seconds / 2.4) % MESSAGES.length];

  return (
    <div
      role="status"
      aria-live="polite"
      className="min-h-screen bg-white text-black flex flex-col items-center justify-center gap-8 p-6 text-center"
    >
      <style>{`
        @keyframes cs-tour {
          0%, 5%    { transform: translate(0, 0) }
          12%, 30%  { transform: translate(calc(var(--c) * 1), calc(var(--c) * 2)) }
          37%, 55%  { transform: translate(calc(var(--c) * 3), calc(var(--c) * 3)) }
          62%, 80%  { transform: translate(calc(var(--c) * 2), calc(var(--c) * 1)) }
          87%, 100% { transform: translate(0, 0) }
        }
        @keyframes cs-hop {
          0%, 5%, 12%, 30%, 37%, 55%, 62%, 80%, 87%, 100% { transform: translateY(0) scale(1) }
          8.5%, 33.5%, 58.5%, 83.5% { transform: translateY(-16px) scale(1.2) }
        }
        @keyframes cs-flash {
          0%   { opacity: 0 }
          3%   { opacity: 0.8 }
          22%  { opacity: 0 }
          100% { opacity: 0 }
        }
        @keyframes cs-fade   { from { opacity: 0; transform: translateY(6px) } to { opacity: 1; transform: none } }
        @keyframes cs-bounce { 0%, 100% { transform: translateY(0) } 50% { transform: translateY(-10px) } }
        @keyframes cs-in     { from { opacity: 0; transform: scale(0.96) } to { opacity: 1; transform: none } }
      `}</style>

      {/* the board and the hopping knight */}
      <div
        className="relative rounded-xl overflow-hidden shadow-2xl"
        style={{
          width: SIZE * C,
          height: SIZE * C,
          ["--c" as string]: `${C}px`,
          animation: "cs-in 0.5s ease-out",
        }}
      >
        <div className="grid" style={{ gridTemplateColumns: `repeat(${SIZE}, ${C}px)` }}>
          {Array.from({ length: SIZE * SIZE }, (_, i) => {
            const r = Math.floor(i / SIZE);
            const c = i % SIZE;
            return (
              <div
                key={i}
                style={{ width: C, height: C, background: (r + c) % 2 === 0 ? "#c3e77c" : "#8cb458" }}
              />
            );
          })}
        </div>

        {/* yellow flash on each square the knight lands on */}
        {LANDINGS.map(([x, y, at]) => (
          <div
            key={`${x}-${y}`}
            className="absolute"
            style={{
              left: x * C,
              top: y * C,
              width: C,
              height: C,
              background: "rgba(255, 235, 59, 0.6)",
              opacity: 0,
              animation: `cs-flash 7s linear ${at}s infinite`,
            }}
          />
        ))}

        {/* the knight: the outer layer travels, the inner layer hops */}
        <div
          className="absolute top-0 left-0 flex items-center justify-center"
          style={{ width: C, height: C, animation: "cs-tour 7s ease-in-out infinite" }}
        >
          <span
            style={{
              fontSize: 34,
              lineHeight: 1,
              color: "#171717",
              textShadow: "0 1px 0 rgba(255,255,255,0.7)",
              animation: "cs-hop 7s ease-in-out infinite",
            }}
          >
            {"♞\uFE0E"}
          </span>
        </div>
      </div>

      {/* rotating message */}
      <div className="min-h-[3.5rem]">
        <p key={message} className="text-xl font-semibold" style={{ animation: "cs-fade 0.5s ease-out" }}>
          {message}
        </p>
        <p className="mt-1 text-sm text-gray-500">Connecting to the game server · {seconds}s</p>
      </div>

      {/* pieces as bouncing loading dots */}
      <div className="flex gap-3 text-3xl text-[#81b64c]">
        {["♟", "♞", "♝", "♜", "♛", "♚"].map((p, i) => (
          <span key={i} style={{ animation: `cs-bounce 1.2s ease-in-out ${i * 0.12}s infinite` }}>
            {p + "\uFE0E"}
          </span>
        ))}
      </div>

      {/* a free server can take a while to wake up, so explain it */}
      {seconds >= 8 && (
        <p className="max-w-sm text-sm text-gray-400" style={{ animation: "cs-fade 0.5s ease-out" }}>
          The server sleeps when nobody is playing, so the first connection can take up to a minute. Hang tight.
        </p>
      )}

      {seconds >= 75 && (
        <button
          onClick={() => window.location.reload()}
          className="rounded-lg bg-[#81b64c] px-6 py-2.5 font-bold text-black hover:bg-[#95c15f]"
          style={{ animation: "cs-fade 0.5s ease-out" }}
        >
          Try again
        </button>
      )}
    </div>
  );
};