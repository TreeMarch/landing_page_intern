import { ArrowRight } from "lucide-react";

export default function NextButton({ onClick }) {
  return (
    <button
      onClick={onClick}
      className="flex items-center justify-center gap-2 bg-gray-800 text-white px-6 py-2 hover:bg-gray-900 transition"
    >
      Next <ArrowRight size={18} />
    </button>
  );
}
