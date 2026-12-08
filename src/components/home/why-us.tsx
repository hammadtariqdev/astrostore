const points = [
  ["Carefully selected", "We add a product only after we have checked it ourselves."],
  ["Transparent pricing", "The price you see, plus delivery shown before you order."],
  ["Easy ordering", "No account needed. Fill in your details and send."],
  ["Customer assistance", "A real person replies to your messages."],
];

export function WhyUs() {
  return (
    <section className="mx-auto mt-16 max-w-6xl px-4">
      <h2 className="font-display text-3xl font-medium tracking-tight text-forest-deep md:text-4xl">Why shop with us</h2>
      <dl className="mt-6 grid gap-6 sm:grid-cols-2">
        {points.map(([t, d]) => (
          <div key={t} className="border-l-2 border-gold pl-4">
            <dt className="font-medium">{t}</dt>
            <dd className="mt-1 text-mute">{d}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
