const steps = [
  {
    id: "01",
    title: "Create Account",
    description: "Sign up for free in seconds. No credit card required to get started.",
    iconSrc: "/assets/icon-user.png",
    alt: "Account",
  },
  {
    id: "02",
    title: "Choose Products",
    description: "Browse our catalog and select the tools that fit your needs.",
    iconSrc: "/assets/brand-logo-package.png",
    alt: "Products",
  },
  {
    id: "03",
    title: "Start Creating",
    description: "Download and start using your premium tools immediately.",
    iconSrc: "/assets/icon-rocket.png",
    alt: "Launch",
  },
];

const Steps = () => {
  return (
    <section id="steps" className="py-16 md:py-24 bg-gray-50 px-4 scroll-mt-20">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-14 md:mb-16">
          <h2 className="text-3xl md:text-4xl font-extrabold text-[#1f2937] tracking-tight">
            Get Started In 3 Steps
          </h2>
          <p className="text-[#6b7280] mt-3 text-base max-w-lg mx-auto">
            Start using premium digital tools in minutes, not hours.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {steps.map((step) => (
            <div
              key={step.id}
              className="relative rounded-2xl bg-white border border-gray-100 shadow-sm p-8 pt-10 text-center"
            >
              <span className="absolute top-4 right-4 flex h-9 w-9 items-center justify-center rounded-full bg-[#7c3aed] text-white text-xs font-bold">
                {step.id}
              </span>
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-violet-100 border border-violet-200/80 mb-6">
                <img
                  src={step.iconSrc}
                  alt=""
                  width={36}
                  height={36}
                  className="h-9 w-9 object-contain"
                />
              </div>
              <h3 className="text-lg font-bold text-[#1f2937]">{step.title}</h3>
              <p className="text-[#6b7280] text-sm mt-2 leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Steps;
