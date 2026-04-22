interface ActionButtonsProps {
  onIncrement: () => void;
  onDecrement: () => void;
  onReset: () => void;
}

export default function ActionButtons({ onIncrement, onDecrement, onReset }: ActionButtonsProps) {
  return (
    <div className="flex flex-col items-center gap-6">
      {/* Action Buttons */}
      <div className="flex items-center gap-6">
        <button
          onClick={onDecrement}
          className="w-16 h-16 rounded-full bg-[#dac9ff] dark:bg-[#5517bf] text-[#5517bf] dark:text-[#f8f0ff] flex items-center justify-center hover:bg-[#ceb9ff] active:scale-95 transition-all"
          aria-label="Azalt"
        >
          <span className="material-symbols-outlined text-2xl">remove</span>
        </button>

        <button
          onClick={onIncrement}
          className="w-20 h-20 rounded-full bg-gradient-to-b from-[#4647d3] to-[#3939c7] text-[#f4f1ff] flex items-center justify-center shadow-[0_8px_24px_rgba(70,71,211,0.25)] hover:opacity-90 active:scale-95 transition-all"
          aria-label="Arttır"
        >
          <span className="material-symbols-outlined text-3xl">add</span>
        </button>
      </div>

      {/* Reset Button */}
      <button
        onClick={onReset}
        className="flex items-center gap-2 px-6 py-3 bg-[#ecf1ff] dark:bg-[#0a1525] text-[#242f41] dark:text-[#f4f6ff] rounded-xl hover:bg-[#dee8ff] dark:hover:bg-[#111c2d] active:scale-95 transition-all shadow-[0_4px_12px_rgba(36,47,65,0.03)]"
        aria-label="Sıfırla"
      >
        <span className="material-symbols-outlined">restart_alt</span>
        <span className="text-sm font-medium tracking-wide uppercase">Sıfırla</span>
      </button>
    </div>
  );
}
