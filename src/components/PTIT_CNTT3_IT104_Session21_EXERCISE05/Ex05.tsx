import React from "react";

export default function Ex05() {
  return (
    <div>
      <div className="relative w-64 h-40 bg-sky-200 rounded-lg p-4 shadow-md">
        <p className="text-gray-700">Relative parent</p>
        <div className="absolute bottom-2 left-2 bg-sky-500 text-white px-3 py-1 rounded shadow-md">
          Absolute child
        </div>
      </div>
    </div>
  );
}
