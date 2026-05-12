const Banner = () => {


  return (
    <section id="home" className="scroll-mt-20 bg-white pt-12 pb-16 md:pt-16 md:pb-24 px-4 lg:px-12">
      <div className="max-w-6xl mx-auto flex flex-col-reverse lg:flex-row items-center gap-12 lg:gap-16">
        <div className="flex-1 text-center lg:text-left">
          <span className="inline-flex items-center gap-2 rounded-full bg-violet-50 text-[#7c3aed] text-sm font-semibold px-4 py-2 mb-6 border border-violet-100">
            <span className="h-2 w-2 rounded-full bg-[#7c3aed]" aria-hidden />
            New: AI-Powered Tools Available
          </span>



          <h1 className="text-[#1f2937] text-4xl md:text-5xl lg:text-[3.25rem] font-extrabold leading-tight tracking-tight">
            Supercharge Your Digital Workflow
          </h1>


          <p className="mt-5 text-[#6b7280] text-base md:text-lg max-w-xl mx-auto lg:mx-0 leading-relaxed">
            Access premium AI tools, design assets, templates, and productivity software—all in one place.
            Start creating faster today.
          </p>


          <a href="#products" className="inline-block mt-6 text-sm font-semibold text-[#7c3aed] hover:underline">
            Explore Products
          </a>


          <div className="mt-6 flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
            <a
              href="#products"
              className="btn rounded-full px-8 border-0 text-white font-semibold bg-[#7c3aed] hover:bg-[#6d28d9] h-12 min-h-12"
            >
              Explore Products
            </a>

            
            <a
              href="#pricing"
              className="btn btn-outline rounded-full px-8 border-[#7c3aed] text-[#7c3aed] hover:bg-violet-50 h-12 min-h-12 gap-2 font-semibold"
            >
              <img src="/assets/icon-play.png" alt="" className="w-5 h-5 object-contain opacity-90" />
              Watch Demo
            </a>
          </div>
        </div>

        <div className="flex-1 flex justify-center w-full">
          <div className="relative w-full max-w-md lg:max-w-lg">
            <div className="rounded-3xl overflow-hidden shadow-[0_25px_60px_-15px_rgba(124,58,237,0.25)] ring-1 ring-gray-100 bg-white">
              <img
                src="/assets/hero-digital-tools.png"
                alt="Professional using a digital interface for tools and analytics"
                className="w-full h-auto max-h-[min(28rem,70vh)] object-cover object-center"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Banner;
