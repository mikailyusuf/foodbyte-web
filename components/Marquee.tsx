const items = [
  "Jollof rice",
  "Fresh vegetables",
  "Suya",
  "Dairy & eggs",
  "Shawarma",
  "Fruits",
  "Pizza",
  "Rice & pantry",
  "Breakfast",
  "Meat & poultry",
  "Drinks",
  "Parcels",
];

/** A moving strip of what people order, between the hero and the services. */
export default function Marquee() {
  const row = [...items, ...items];
  return (
    <section aria-label="What you can order" className="overflow-hidden bg-brand py-5 text-ink">
      <div className="marquee-track flex w-max gap-10 whitespace-nowrap">
        {row.map((item, i) => (
          <span key={i} aria-hidden={i >= items.length} className="display-type flex items-center gap-10 text-2xl font-semibold sm:text-3xl">
            {item}
            <span aria-hidden="true" className="h-2 w-2 rounded-full bg-ink" />
          </span>
        ))}
      </div>
    </section>
  );
}
