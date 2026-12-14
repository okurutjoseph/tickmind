const YAXIS = [10000, 9000, 8000, 7000, 6000, 5000, 4000, 3000, 2000, 1000];

export function ProfitCurve({ points }: { points: number[] }) {
  const width = 100;
  const height = 100;
  const max = 10000;
  const min = 0;

  const coords = points.map((value, i) => {
    const x = (i / (points.length - 1)) * width;
    const y = height - ((value - min) / (max - min)) * height;
    return `${x},${y}`;
  });

  const linePath = `M${coords.join(" L")}`;
  const areaPath = `${linePath} L${width},${height} L0,${height} Z`;
  const lastValue = points[points.length - 1];
  const dotTop = height - ((lastValue - min) / (max - min)) * height;

  return (
    <div className="relative mt-3 flex gap-2">
      <div className="flex flex-col justify-between py-1 text-[9px] font-medium text-muted-foreground">
        {YAXIS.map((value) => (
          <span key={value}>{value.toLocaleString()}</span>
        ))}
      </div>
      <div className="relative h-[220px] flex-1">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          preserveAspectRatio="none"
          className="h-full w-full overflow-visible"
        >
          <defs>
            <linearGradient id="profit-fill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#16a34a" stopOpacity="0.25" />
              <stop offset="100%" stopColor="#16a34a" stopOpacity="0" />
            </linearGradient>
          </defs>
          {YAXIS.map((value) => {
            const y = height - ((value - min) / (max - min)) * height;
            return (
              <line
                key={value}
                x1={0}
                x2={width}
                y1={y}
                y2={y}
                stroke="#7c3aed1a"
                strokeDasharray="1.5 1.5"
                vectorEffect="non-scaling-stroke"
              />
            );
          })}
          <path d={areaPath} fill="url(#profit-fill)" stroke="none" />
          <path
            d={linePath}
            fill="none"
            stroke="#16a34a"
            strokeWidth={1.5}
            vectorEffect="non-scaling-stroke"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        <span
          className="absolute h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-buy"
          style={{ left: "100%", top: `${dotTop}%` }}
        />
      </div>
    </div>
  );
}
