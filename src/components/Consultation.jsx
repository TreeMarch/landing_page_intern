import imgConsultation from "../assets/contact.jpg";

export default function Consultation() {
  return (
    <div className="relative w-full h-48 md:h-56 lg:h-64">
      <img
        src={imgConsultation}
        alt="Kitchen"
        className="absolute inset-0 w-full h-full object-cover"
      />

      <div className="absolute inset-0 bg-black bg-opacity-40"></div>

      <div className="relative z-10 flex items-center justify-around px-6 md:px-12 h-full">
        <div className="text-white">
          <h2 className="text-lg md:text-2xl font-bold">
            Free consultation with exceptional quality
          </h2>
          <p className="text-sm md:text-base mt-4">
            Just one call away:{" "}
            <span className="text-gray-200">+84 1102 2703</span>
          </p>
        </div>

        <div>
          <button className="px-4 py-2 border border-white text-white rounded hover:bg-white hover:text-black transition">
            Get your consultation
          </button>
        </div>
      </div>
    </div>
  );
}
