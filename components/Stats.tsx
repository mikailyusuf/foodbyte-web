const stats = [
  { value: "20–45 min", label: "Average delivery time" },
  { value: "Live", label: "Real-time order tracking" },
  { value: "Online / Cash", label: "Flexible payment options" },
  { value: "24/7", label: "Customer support" },
];

export default function Stats() {
  return (
    <section aria-label="Why choose Foodbyte" className="bg-ink py-10">
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-8 px-4 sm:px-6 lg:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className="text-center">
            <p className="text-2xl font-black text-brand sm:text-3xl">{s.value}</p>
            <p className="mt-1 text-sm font-semibold text-white/70">{s.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
