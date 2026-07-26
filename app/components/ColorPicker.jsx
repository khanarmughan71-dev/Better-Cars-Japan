"use client";

const colors = [
  {
    name: "",
    label: "All",
    className: "bg-transparent border-2 border-dashed border-slate-500",
  },

  { name: "White", className: "bg-white" },

  { name: "Black", className: "bg-black border border-slate-500" },

  { name: "Silver", className: "bg-slate-300" },

  { name: "Gray", className: "bg-gray-500" },

  { name: "Blue", className: "bg-blue-600" },

  { name: "Red", className: "bg-red-600" },

  { name: "Green", className: "bg-green-600" },

  { name: "Yellow", className: "bg-yellow-400" },

  { name: "Brown", className: "bg-amber-700" },
];

export default function ColorPicker({ selected, onSelect }) {
  return (
    <div className="flex flex-wrap gap-4">
      {colors.map((color) => (
        <button
          key={color.label || color.name}
          onClick={() => onSelect(color.name)}
          className="group flex flex-col items-center gap-2"
        >
          <div
            className={`
              h-10
              w-10
              rounded-full
              transition-all
              duration-200
              ${color.className}
              ${
                selected === color.name
                  ? "ring-4 ring-emerald-500 scale-110"
                  : "hover:scale-110 hover:ring-2 hover:ring-slate-500"
              }
            `}
          />

          <span
            className={`
              text-xs
              ${selected === color.name ? "text-emerald-400" : "text-slate-400"}
            `}
          >
            {color.label || color.name}
          </span>
        </button>
      ))}
    </div>
  );
}
