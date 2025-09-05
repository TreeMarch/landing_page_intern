import { ArrowLeft } from "lucide-react";

export default function BackButton({ onClick }) {
  return (
    <button
      onClick={onClick}
      className="flex items-center justify-center gap-2 bg-gray-800 text-white px-44 py-4 hover:bg-gray-900 transition"
    >
      <ArrowLeft size={18} /> Back
    </button>
  );
}
