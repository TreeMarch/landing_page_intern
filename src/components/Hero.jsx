import heroIMG from "../assets/hero_img.jpg";
import arrowIcon from "../assets/vec.png";

export default function Hero() {
  return (
    <div className="relative h-[90vh] overflow-hidden">
      <img
        src={heroIMG}
        alt="Hero"
        className="absolute top-0 left-0 w-full h-full object-cover object-center"
      />

      <div className="absolute inset-0 bg-gradient-to-r from-white to-transparent" />

      <div className="relative z-20 w-[304.4px] h-[109.76px] top-[430px] left-[1144px]">
        <div className="feature-projects bg-[#3559C7] text-white p-6 flex flex-col items-center text-center ">
          <p className="font-bold mb-[1rem]">Feature Projects</p>
          <p>The National University of Architecture</p>
        </div>
        <div className="back-n-next bg-black text-white flex">
          <button
            type="button"
            className="flex-1 flex items-center justify-center gap-2 px-4 py-2 border-r border-white"
          >
            <img src={arrowIcon} className="w-4 h-4" alt="Back" />
            Back
          </button>

          <button
            type="button"
            className="flex-1 flex items-center justify-center gap-2 px-4 py-2"
          >
            Next
            <img src={arrowIcon} className="w-4 h-4 rotate-180" alt="Next" />
          </button>
        </div>
      </div>

      <div className="relative z-10 flex items-center h-full px-6">
        <p className="font-semibold text-[52.68px] max-w-[406.7px] ml-[6rem] absolute top-20">
          Building things is our mission.
        </p>
      </div>
    </div>
  );
}
