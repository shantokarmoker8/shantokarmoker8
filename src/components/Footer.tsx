import Link from "next/link";
import {
  FiGithub,
  FiLinkedin,
  FiArrowUpRight,
  FiArrowUp,
} from "react-icons/fi";

const navigation = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Services", href: "#services" },
  { name: "Projects", href: "#projects" },
  { name: "Skills", href: "#skills" },
  { name: "Contact", href: "#contact" },
];

export default function Footer() {
  return (
    <footer className="bg-[#e6e8e5] px-5 pt-14 sm:px-8 lg:px-16">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-10 border-b border-gray-300 pb-10 md:grid-cols-[1.4fr_1fr_1fr]">
          {/* Brand */}
          <div>
            <Link href="/" className="text-2xl font-bold tracking-tight">
              <span className="text-black">Shanto</span>
              <span className="text-[#147744]"> Karmoker</span>
            </Link>

            <p className="mt-4 max-w-sm text-sm leading-7 text-gray-600">
              Web Application Developer | AI Automation
            </p>

            <a
              href="mailto:shantokarmoker8@gmail.com"
              className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-[#147744] transition-colors hover:text-black"
            >
              shantokarmoker8@gmail.com
              <FiArrowUpRight />
            </a>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="mb-5 text-sm font-bold uppercase tracking-wider text-black">
              Quick Links
            </h3>

            <ul className="grid grid-cols-2 gap-x-5 gap-y-3">
              {navigation.map((item) => (
                <li key={item.name}>
                  <a
                    href={item.href}
                    className="text-sm text-gray-600 transition-colors hover:text-[#147744]"
                  >
                    {item.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Social Links */}
          <div>
            <h3 className="mb-5 text-sm font-bold uppercase tracking-wider text-black">
              Connect With Me
            </h3>

            <div className="flex gap-3">
              <a
                href="https://github.com/shantokarmoker8"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="flex h-11 w-11 items-center justify-center rounded-lg border border-gray-300 text-xl text-gray-700 transition-all hover:border-[#147744] hover:bg-[#147744] hover:text-white"
              >
                <FiGithub />
              </a>

              <a
                href="https://www.linkedin.com/in/shantokarmoker8/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="flex h-11 w-11 items-center justify-center rounded-lg border border-gray-300 text-xl text-gray-700 transition-all hover:border-[#147744] hover:bg-[#147744] hover:text-white"
              >
                <FiLinkedin />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="flex flex-col items-center justify-between gap-4 py-6 text-center sm:flex-row sm:text-left">
          <p className="text-xs text-gray-600 sm:text-sm">
            © 2026 Shanto Karmoker. All rights reserved.
          </p>

          <a
            href="#home"
            aria-label="Back to top"
            className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#147744] text-lg text-white transition-all hover:-translate-y-1 hover:bg-[#105e36]"
          >
            <FiArrowUp />
          </a>
        </div>
      </div>
    </footer>
  );
}