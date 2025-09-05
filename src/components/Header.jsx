import Logo from "../assets/Logo.png";
import { navLinks } from "../data/navLinks";

export default function Header() {
  return (
    <div>
      <header className="w-[1280px] mx-auto flex justify-between items-center p-4">
        <div className="flex items-center gap-2">
          <img src={Logo} className="w-[27.81px] h-[34.76px]" />
          <a href="#home" className="font-bold italic text-indigo-700">
            The
            <span className="not-italic">Box</span>
          </a>
        </div>
        <nav className="space-x-8 font-normal">
          {navLinks.map((link, index) => (
            <a
              key={index}
              href={link.href}
              className={`hover:text-indigo-400 ${
                link.isActive ? "text-amber-500" : ""
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>
      </header>
    </div>
  );
}
