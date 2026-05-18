type FloatEmoji = {
  emoji: string;
  className: string;
  delay?: string;
};

const defaultFloats: FloatEmoji[] = [
  { emoji: "✨", className: "top-[12%] left-[8%] text-2xl", delay: "0s" },
  { emoji: "💄", className: "top-[20%] right-[10%] text-3xl", delay: "1s" },
  { emoji: "🌸", className: "bottom-[25%] left-[12%] text-2xl", delay: "2s" },
  { emoji: "💋", className: "bottom-[18%] right-[14%] text-2xl", delay: "0.5s" },
  { emoji: "🪷", className: "top-[45%] right-[6%] text-xl opacity-70", delay: "1.5s" },
  { emoji: "✨", className: "top-[55%] left-[5%] text-xl opacity-80", delay: "2.5s" },
];

export function FloatingEmojis({ items = defaultFloats }: { items?: FloatEmoji[] }) {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      {items.map((item, i) => (
        <span
          key={`${item.emoji}-${i}`}
          className={`absolute animate-float select-none ${item.className}`}
          style={{ animationDelay: item.delay }}
        >
          {item.emoji}
        </span>
      ))}
    </div>
  );
}

export function SparkleDivider() {
  return (
    <div className="flex items-center justify-center gap-3 py-2" aria-hidden>
      <span className="h-px w-12 bg-gradient-to-r from-transparent to-rose-300 dark:to-rose-700" />
      <span className="text-lg">✨ 💖 ✨</span>
      <span className="h-px w-12 bg-gradient-to-l from-transparent to-rose-300 dark:to-rose-700" />
    </div>
  );
}

export function BadgePill({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-rose-200/80 bg-white/80 px-4 py-1.5 text-sm font-medium text-rose-700 shadow-sm backdrop-blur-sm dark:border-rose-800/50 dark:bg-rose-950/40 dark:text-rose-200">
      {children}
    </span>
  );
}
