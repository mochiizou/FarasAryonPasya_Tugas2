interface HeaderProps {
  incompleteCount: number;
}

export default function Header({ incompleteCount }: HeaderProps) {
  return (
    <div className="text-center py-10">

      {/* Guild Title */}
      <h1 className="text-5xl font-black tracking-wide bg-gradient-to-r from-sky-300 via-blue-500 to-indigo-400 bg-clip-text text-transparent drop-shadow-md">
        ✦ Adventurer Guild Board ✦
      </h1>

      <p className="mt-3 text-slate-500 italic text-sm tracking-wide">
        "Every completed quest becomes another cherished memory."
      </p>

      {/* Status Card */}
      <div className="inline-flex items-center gap-2 mt-8 px-6 py-3 rounded-2xl
                      bg-white/70 backdrop-blur-md
                      border border-sky-200
                      shadow-lg shadow-sky-200/30">

        <span className="text-xl">🪻</span>

        <span className="font-semibold text-slate-700">
          <span className="text-sky-600 font-bold">
            {incompleteCount}
          </span>{" "}
          Quest belum diselesaikan
        </span>

        <span className="text-xl">🪻</span>
      </div>

      {/* Decorative Flowers */}
      <div className="mt-6 flex justify-center gap-3 text-xl opacity-70 select-none">
        ❀ ✿ 🪻 ✿ ❀
      </div>

      {/* Guild Divider */}
      <div className="mt-5 text-xs tracking-[0.35em] uppercase text-sky-400/70">
        ───── Guild Mission Board ─────
      </div>

    </div>
  );
}