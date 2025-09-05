import StatsCard from "./Cards/stat";
import statsData from "../data/experiencesData";

export default function ContactUs() {
  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto w-full h-96 flex flex-row justify-around">
        <div className="relative w-[500px] h-[400px]">
          {statsData.map((stat, index) => (
            <div key={index} className={`absolute ${stat.position}`}>
              <StatsCard
                icon={stat.icon}
                number={stat.number}
                label={stat.label}
              />
            </div>
          ))}
        </div>
        <div className="flex flex-col justify-around items-start w-[240px]">
          <label className="text-5xl text-blue-800 font-bold ">
            30 Years Experience
          </label>
          <p className="text-blue-800">
            Our company has been the leading provided construction services to
            clients throughout the USA since 1988.
          </p>
          <button className="p-2 bg-blue-800 text-white font-bold rounded-sm">
            Contact Us
          </button>
        </div>
      </div>
    </section>
  );
}
