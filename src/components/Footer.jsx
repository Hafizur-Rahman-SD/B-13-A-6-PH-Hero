import { FaYoutube, FaFacebookF, FaLinkedinIn } from "react-icons/fa";

const socialLinks = [
  { Icon: FaYoutube, href: "#", label: "YouTube" },
  { Icon: FaFacebookF, href: "#", label: "Facebook" },
  { Icon: FaLinkedinIn, href: "#", label: "LinkedIn" },
];

const Footer = () => {
  const columns = [
    {
      title: "Product",
      links: [
        { label: "Features", href: "#steps" },
        { label: "Pricing", href: "#pricing" },
        { label: "Templates", href: "#products" },
        { label: "Integrations", href: "#contact" },
      ],
    },
    {
      title: "Company",
      links: [
        { label: "About", href: "#" },
        { label: "Blog", href: "#" },
        { label: "Careers", href: "#" },
        { label: "Press", href: "#" },
      ],
    },
    {
      title: "Resources",
      links: [
        { label: "Documentation", href: "#" },
        { label: "Help Center", href: "#" },
        { label: "Community", href: "#" },
        { label: "Contact", href: "#contact" },
      ],
    },
  ];

  return (
    <footer id="contact" className="bg-[#0c1222] text-gray-400 scroll-mt-20">
      <div className="max-w-6xl mx-auto px-4 py-14 md:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-10 lg:gap-8 lg:items-start">
          <div className="sm:col-span-2 lg:col-span-2">
            <div className="flex items-center gap-2 text-white font-extrabold text-xl">
              <img
                src="/assets/brand-logo-package.png"
                alt=""
                width={28}
                height={28}
                className="h-7 w-7 object-contain opacity-95 shrink-0"
              />
              DigiTools
            </div>
            <p className="text-sm text-gray-400 leading-relaxed mt-4 max-w-sm">
              Premium digital tools for creators, professionals, and businesses.
              Work smarter with our suite of powerful tools.
            </p>
          </div>

          {columns.map((col) => (
            <div key={col.title} className="min-w-0">
              <h4 className="text-white font-semibold text-sm mb-4">{col.title}</h4>
              <ul className="space-y-3">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-sm text-gray-400 hover:text-white transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div className="sm:col-span-2 lg:col-span-1 lg:max-w-[11rem]">
            <h4 className="text-white font-semibold text-sm mb-4">Social Links</h4>
            <div className="flex flex-row items-center gap-3 flex-nowrap">
              {socialLinks.map(({ Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white text-[#0c1222] shadow-sm transition-colors hover:bg-gray-100"
                >
                  <Icon className="h-[18px] w-[18px]" aria-hidden />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 mt-12 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs md:text-sm">
          <p className="text-gray-500">© 2026 DigiTools. All rights reserved.</p>
          <div className="flex flex-wrap gap-6 justify-center">
            <a href="#" className="text-gray-400 hover:text-white transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="text-gray-400 hover:text-white transition-colors">
              Terms of Service
            </a>
            <a href="#" className="text-gray-400 hover:text-white transition-colors">
              Cookies
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
