export default function services({ title, icon, active }) {
  return (
    <div
      className={`flex flex-col items-center justify-center h-40 rounded-md shadow-sm transition duration-300 
    ${
      active
        ? "bg-indigo-700 text-white"
        : "bg-white text-indigo-700 border border-gray-200"
    } 
    hover:bg-indigo-500 hover:text-white hover:scale-105 hover:shadow-md hover:cursor-pointer`}
    >
      <img
        src={icon}
        alt={title}
        className="w-8 h-8 mb-4 group-hover:brightness-125"
      />
      <h3 className="font-semibold">{title}</h3>
      <div
        className={`w-10 h-[2px] mt-2 ${
          active ? "bg-white" : "bg-indigo-700"
        } group-hover:bg-white`}
      />
    </div>
  );
}
