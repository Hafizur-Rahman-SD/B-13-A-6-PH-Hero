/** Pre-footer CTA  design only; links match existing sections */
const CtaBanner = () => {

  return (
    <section className="py-16 md:py-20 px-4 bg-[#8B5CF6]">
      <div className="max-w-3xl mx-auto text-center">
        <h2 className="text-2xl md:text-3xl lg:text-4xl font-extrabold text-white tracking-tight">
          Ready To Transform Your Workflow?
        </h2>
        <p className="mt-4 text-white/90 text-sm md:text-base leading-relaxed">
          Join thousands of professionals who are already using DigiTools to work smarter.
          Start your free trial today.
        </p>


        <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center items-center">
          <a
            href="#products"
            className="btn rounded-full px-8 border-0 bg-white text-[#7c3aed] hover:bg-white/95 font-semibold"
          >
            Explore Products
          </a>

          
          <a
            href="#pricing"
            className="btn rounded-full px-8 btn-outline text-white border-white hover:bg-white/10 font-semibold"
          >
            View Pricing
          </a>
        </div>
        <p className="mt-6 text-xs md:text-sm text-white/75">
          14-day free trial · No credit card required · Cancel anytime
        </p>
      </div>
    </section>
  );
};

export default CtaBanner;
