import AboutUsImg from "../assets/About-us.jpg";

export default function AboutUs() {
  return (
    <div>
      <div className="relative flex justify-center items-center h-[691.49px] w-full bg-transparent">
        <img
          src={AboutUsImg}
          alt="img ceo?"
          className="w-[66%] h-[498.53px] object-cover shadow-lg absolute left-40"
        />

        <div
          className="absolute right-[12%] top-1/2 -translate-y-1/2 
               bg-indigo-700 text-white p-8 flex flex-col 
               items-start text-start w-[357.09px] h-[382.7px] 
               justify-between z-10 shadow-lg rounded-sm"
        >
          <h1 className="font-bold text-2xl">About us</h1>

          <div className="space-y-4 text-sm leading-relaxed">
            <p>
              For more than 30 years we have been delivering world-class
              construction and we’ve built many lasting relationships along the
              way.
            </p>
            <p>
              We’ve matured into an industry leader and trusted resource for
              those seeking quality, innovation and reliability when building in
              the U.S.
            </p>
          </div>

          <button className="px-4 py-2 bg-white rounded font-semibold text-xs text-blue-900">
            More on Our History
          </button>
        </div>
      </div>
    </div>
  );
}
