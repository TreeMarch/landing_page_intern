export default function ProjectCard({ image, title, address }) {
  return (
    <div className="w-full">
      <img src={image} alt={title} className="w-full h-48 object-cover" />
      <div className="bg-indigo-800 text-white p-3">
        <h3 className="font-bold text-sm md:text-base">{title}</h3>
        <p className="text-xs md:text-sm">{address}</p>
      </div>
    </div>
  );
}
