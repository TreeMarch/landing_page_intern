export default function Card({ icon, title, content }) {
  return (
    <div>
      <div>
        <div className="flex-1 min-w-[200px] max-w-[300px] mx-2 p-6  border border-gray-200 rounded-lg ">
          <img src={icon} className=""></img>
          <h5 className="text-start mb-2 text-2xl font-semibold tracking-tight text-gray-900 ">
            {title}
          </h5>
          <p className="text-start mb-3 font-normal text-gray-500 dark:text-gray-400">
            {content}
          </p>
        </div>
      </div>
    </div>
  );
}
