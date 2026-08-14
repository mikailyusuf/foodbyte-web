const stats = [
  { value: "20–45 min", label: "Average delivery time" },
  { value: "Live", label: "Real-time order tracking" },
  { value: "Online / Cash", label: "Flexible payment options" },
  { value: "24/7", label: "Customer support" },
];

export default function Stats() {
  return (
    <section aria-label="Why choose Foodbyte" className="border-b border-ink/10 bg-white py-8">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-y-8 px-3 min-[380px]:px-5 sm:px-8 lg:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className="border-ink/10 text-center lg:border-r lg:last:border-r-0">
            <p className="display-type text-xl font-black text-ink min-[380px]:text-2xl sm:text-3xl">{s.value}</p>
            <p className="mx-auto mt-1 max-w-32 text-[.65rem] font-black uppercase tracking-wider text-ink/45 min-[380px]:text-xs">{s.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
