export default function Stars({ value = 0, outOf = 5 }) {
    const full = Math.floor(value);
    const half = value - full >= 0.5;
    const arr = [];
    for (let i = 0; i < full; i++) arr.push("full");
    if (half) arr.push("half");
    while (arr.length < outOf) arr.push("empty");
  
    return (
      <span
        aria-label={`${value} out of ${outOf}`}
        title={`${value}`}
        className="flex text-yellow-400"
      >
        {arr.map((t, i) => (
          <span key={i} className="text-lg">
            {t === "full" ? "★" : "☆"}
          </span>
        ))}
      </span>
    );
  }
  