import { useState } from "react";
import { Bars3Icon, XMarkIcon } from "@heroicons/react/24/outline";
import { profile, socials } from "../data/index.js";

const links = [
  { label: "Home", href: "#about-me" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Certificates", href: "#certificates" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <div className="w-full h-[65px] fixed top-0 shadow-lg shadow-[#2A0E61]/50 bg-[#030014]/80 backdrop-blur-md z-50 px-4 md:px-10">
      <div className="w-full h-full flex flex-row items-center justify-between m-auto">
        <a href="#about-me" className="flex flex-row items-center">
          <div className="h-10 w-10 rounded-full border border-[#7042f88b] flex items-center justify-center text-white font-bold bg-[#0300145e]">
            AD
          </div>
          <span className="font-bold ml-[8px] hidden xl:block text-gray-300">
            {profile.name}
          </span>
        </a>

        {/* Desktop links */}
        <div className="hidden lg:flex items-center border border-[#7042f861] bg-[#0300145e] px-[20px] py-[10px] rounded-full text-gray-200 gap-6 text-sm">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="cursor-pointer hover:text-purple-300">
              {l.label}
            </a>
          ))}
        </div>

        <div className="flex flex-row items-center gap-4 md:gap-5 text-gray-200 text-xl md:text-2xl">
          {socials.map(({ name, href, Icon }) => (
            <a key={name} href={href} target="_blank" rel="noreferrer" aria-label={name} className="hover:text-purple-300">
              <Icon />
            </a>
          ))}
          {/* Mobile menu button */}
          <button
            type="button"
            className="lg:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen(!open)}
          >
            {open ? <XMarkIcon className="h-7 w-7" /> : <Bars3Icon className="h-7 w-7" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="lg:hidden absolute top-[65px] left-0 w-full bg-[#030014]/95 backdrop-blur-md border-t border-[#7042f861] flex flex-col py-2">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="px-6 py-3 text-gray-200 hover:text-purple-300"
            >
              {l.label}
            </a>
          ))}
        </div>
      )}
    </div>
  );
}
