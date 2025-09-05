export default function StatCard({ icon, number, label, position }) {
  return (
    <div>
      <div className="bg-white rounded-lg shadow-md p-6 flex items-center gap-4 w-64">
        {position === "right" ? (
          <img
            src={icon}
            alt={label}
            className="absolute -right-4 -right-4 w-12 h-12"
          />
        ) : (
          <img
            src={icon}
            alt={label}
            className="absolute -top-4 -left-4 w-12 h-12"
          />
        )}
        <div>
          <h3 className="text-5xl font-bold text-gray-800">{number}</h3>
          <p className="text-sm text-gray-700 flex items-center mt-2">
            <span className="w-1 h-4 bg-yellow-400 mr-2"></span>
            {label}
          </p>
        </div>
      </div>
    </div>
  );
}
