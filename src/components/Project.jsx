import BackButton from "./Button/backBtn";
import NextButton from "./Button/nextBtn";
import ProjectCard from "./Cards/project";
import projectData from "../data/projectData";

export default function Project() {
  return (
    <div className="px-6 md:px-12 py-8">
      <h2 className="text-2xl font-bold mb-6">Projects</h2>

      <div className="flex gap-12">
        <div className="w-1/4">
          <ul className="space-y-3 text-gray-400 font-medium">
            <li className="text-indigo-600 font-bold border-l-4 border-blue-700 pl-2">
              All
            </li>
            <li>Commercial</li>
            <li>Residential</li>
            <li>Other</li>
          </ul>
        </div>

        <div className="w-3/4 flex flex-col">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {projectData.map((p, index) => (
              <ProjectCard
                key={index}
                image={p.image}
                title={p.title}
                address={p.address}
              />
            ))}
          </div>

          <div className="flex items-center justify-between mt-8">
            <BackButton onClick={() => console.log("Back clicked")} />

            <div className="flex items-center gap-4">
              <span className="w-3 h-3 rounded-full bg-indigo-600"></span>
              <span className="w-3 h-3 rounded-full bg-gray-300"></span>
              <span className="w-3 h-3 rounded-full bg-gray-300"></span>
              <span className="w-3 h-3 rounded-full bg-gray-300"></span>
              <span className="w-3 h-3 rounded-full bg-gray-300"></span>
            </div>

            <NextButton onClick={() => console.log("Next clicked")} />
          </div>
        </div>
      </div>
    </div>
  );
}
