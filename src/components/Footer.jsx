import Logo from "../assets/Logo.png";
import X from "../assets/social_twitter.png";
import linkedin from "../assets/social_linkedin.png";
import faceBook from "../assets/Vector.png";

export default function Footer() {
  return (
    <div className="">
      <div className="top-footer h-[275.86px] flex justify-around items-center">
        <div className="footer-left flex flex-col gap-[26px]">
          <p>
            <span className="uppercase text-[#2947A9] font-medium">
              address
            </span>
            : 6391 Elgin St. Celina, Delaware 10299
          </p>
          <p>
            <span className="uppercase text-[#2947A9] font-medium">phone</span>:
            +84 1102 2703
          </p>
          <p>
            <span className="uppercase text-[#2947A9] font-medium">email</span>:
            hello@thebox.com
          </p>
          <div className="flex items-center gap-2">
            <img src={Logo} className="w-[27.81px] h-[34.76px]" />
            <a href="#home" className="font-bold italic text-[#2947A9]">
              The
              <span className="not-italic">Box</span>
            </a>
          </div>
        </div>
        <div className="footer-right flex flex-col gap-[26px]">
          <div className="newsletters flex flex-col gap-[21px] ">
            <p className="uppercase text-blue-700 font-medium">newsletters:</p>
            <form className="flex gap-3 bg-white rounded-md p-1">
              <input
                type="text"
                name="email"
                placeholder="Your email here"
                className="flex-1 text-black px-4 py-1 bg-white border border-slate-300 rounded-sm focus:outline-none"
              />
              <button className="bg-amber-500 text-white rounded-md px-6 py-1">
                Subscribe
              </button>
            </form>
          </div>
          <div className="social flex flex-col gap-[21px]">
            <p className="uppercase text-[#2947A9] font-medium ">social:</p>
            <ul className="flex gap-[12px]">
              <li>
                <a href="#">
                  <img src={faceBook} alt="facebook" />
                </a>
              </li>
              <li>
                <a href="#">
                  <img src={X} alt="X" />
                </a>
              </li>
              <li>
                <a href="#">
                  <img src={linkedin} alt="Linkedin" />
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
      <footer className="p-6 text-white bg-[#2947A9]">
        <p>TheBox Company © 2022. All Rights Reserved</p>
      </footer>
    </div>
  );
}
