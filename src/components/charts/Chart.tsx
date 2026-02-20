interface ChartProps {
  data: { date: string; amount: number }[];
}

export default function Chart({ data }: ChartProps) {
  
  const max = Math.max(...data.map(d => d.amount), 1);
  return (
    <div className="flex items-end h-32 gap-2 w-full mb-4">
      {data.map((d, i) => (
        <div
          key={i}
          className="flex flex-col items-center justify-end"
          style={{ width: 28 }}
        >
          <div
            className="bg-blue-400 rounded-t w-full flex items-end justify-center text-xs text-white transition-all duration-300"
            style={{ height: `${(d.amount / max) * 100 || 2}px`, minHeight: 8 }}
            title={d.date}
          >
            {d.amount > 0 ? d.amount : ''}
          </div>
          <span className="text-[10px] text-gray-500 mt-1">{d.date.slice(5)}</span>
        </div>
      ))}
    </div>
  );
}
