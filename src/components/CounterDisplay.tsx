interface CounterDisplayProps {
  value: number;
  label?: string;
}

export default function CounterDisplay({ value, label = 'Mevcut Değer' }: CounterDisplayProps) {
  return (
    <div className="text-center">
      <div className="text-8xl font-bold text-[#4647d3] dark:text-[#8083ff] font-display tracking-tight">
        {value}
      </div>
      <p className="mt-4 text-[#6c778c] dark:text-[#929db4] font-body text-lg">
        {label}
      </p>
    </div>
  );
}
