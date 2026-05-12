const stats = [
  { id: 1, value: "60K+", label: "Active Users" },
  { id: 2, value: "210+", label: "Premium Tools" },
  { id: 3, value: "4.9", label: "Rating" },
];

const Stats = () => {
  return (
    <section id="testimonials" className="bg-[#7c3aed] py-10 md:py-12 px-4 scroll-mt-20">
      <div className="max-w-5xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-white/25">
          {stats.map((stat) => (
            <div
              key={stat.id}
              className="flex flex-col items-center justify-center py-6 md:py-4 text-center px-4"
            >
              <span className="text-3xl md:text-4xl font-extrabold text-white tabular-nums">
                {stat.value}
              </span>
              <span className="mt-1 text-sm md:text-base text-white/90 font-medium">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;
