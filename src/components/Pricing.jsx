const plans = [
  {
    name: "Starter",
    price: 0,
    period: "Month",
    subtitle: "Perfect for getting started",
    description: "Perfect for individuals just getting started with digital tools.",
    features: [
      "Access to 10 free tools",
      "Basic templates",
      "Community support",
      "1 project per month",
    ],
    cta: "Get Started Free",
    highlighted: false,
  },
  {
    name: "Pro",
    price: 29,
    period: "Month",
    subtitle: "Best for professionals",
    description: "Ideal for freelancers and growing small teams.",
    features: [
      "Access to all premium tools",
      "Unlimited templates",
      "Priority support",
      "Unlimited projects",
      "Cloud sync",
      "Advanced analytics",
    ],
    cta: "Start Pro Trial",
    highlighted: true,
  },
  {
    name: "Enterprise",
    price: 99,
    period: "Month",
    subtitle: "For teams and businesses",
    description: "For large teams and organizations needing full access.",
    features: [
      "Everything in Pro",
      "Team collaboration",
      "Custom integrations",
      "Dedicated support",
      "SLA guarantee",
      "Custom branding",
    ],
    cta: "Contact Sales",
    highlighted: false,
  },
];

const Pricing = () => {
  return (
    <section id="pricing" className="py-16 md:py-24 bg-white px-4 scroll-mt-20">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12 md:mb-14">
          <h2 className="text-3xl md:text-4xl font-extrabold text-[#1f2937] tracking-tight">
            Simple, Transparent Pricing
          </h2>
          <p className="text-[#6b7280] mt-3 text-base max-w-xl mx-auto">
            Choose the plan that fits your needs. Upgrade or downgrade anytime.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 items-stretch">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`relative flex flex-col rounded-2xl border p-8 transition-shadow ${
                plan.highlighted
                  ? "border-[#7c3aed] bg-[#7c3aed] text-white shadow-xl shadow-violet-200/50 md:scale-[1.02] z-[1]"
                  : "border-gray-200 bg-gray-50/80 shadow-sm hover:shadow-md"
              }`}
            >
              {plan.highlighted && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 badge border-0 bg-amber-400 text-amber-950 font-bold px-3 py-2 text-xs">
                  Most Popular
                </div>
              )}
              <h3
                className={`text-xl font-extrabold ${
                  plan.highlighted ? "text-white" : "text-[#1f2937]"
                }`}
              >
                {plan.name}
              </h3>
              <p
                className={`text-sm mt-1 ${
                  plan.highlighted ? "text-violet-200" : "text-[#6b7280]"
                }`}
              >
                {plan.subtitle}
              </p>

              <div className="mt-8 mb-8 flex items-baseline gap-1">
                <span
                  className={`text-4xl md:text-5xl font-extrabold tabular-nums ${
                    plan.highlighted ? "text-white" : "text-[#1f2937]"
                  }`}
                >
                  ${plan.price}
                </span>
                <span
                  className={`text-sm ${
                    plan.highlighted ? "text-violet-200" : "text-[#9ca3af]"
                  }`}
                >
                  /{plan.period}
                </span>
              </div>

              <ul className="space-y-3 mb-10 flex-1">
                {plan.features.map((f, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm">
                    <span
                      className={`mt-0.5 font-bold ${
                        plan.highlighted ? "text-amber-300" : "text-emerald-500"
                      }`}
                    >
                      ✓
                    </span>
                    <span
                      className={
                        plan.highlighted ? "text-violet-100" : "text-[#4b5563]"
                      }
                    >
                      {f}
                    </span>
                  </li>
                ))}
              </ul>

              <button
                type="button"
                className={`btn w-full rounded-full py-3 h-auto min-h-12 font-semibold border-0 ${
                  plan.highlighted
                    ? "bg-white text-[#7c3aed] hover:bg-gray-100"
                    : "bg-[#7c3aed] text-white hover:bg-[#6d28d9]"
                }`}
              >
                {plan.cta}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;
