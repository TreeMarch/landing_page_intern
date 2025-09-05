import servicesData from "../data/servicesData";
import CardServer from "./Cards/services";

export default function Service() {
  return (
    <div>
      <section className="w-full bg-zinc-100 py-16">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Services</h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
            {servicesData.map((service, index) => (
              <CardServer key={index} {...service} active={index % 2 === 1} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
