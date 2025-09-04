import React from 'react'

export default function FlexExamples() {
  return (
    <div className="space-y-10 p-6">
      <div className="flex justify-start space-x-2 border p-2">
        <button className="px-4 py-2 bg-blue-500 text-white rounded">e1</button>
        <button className="px-4 py-2 bg-blue-500 text-white rounded">e2</button>
        <button className="px-4 py-2 bg-blue-500 text-white rounded">e3</button>
      </div>

      <div className="flex justify-end space-x-2 border p-2">
        <button className="px-4 py-2 bg-blue-500 text-white rounded">e1</button>
        <button className="px-4 py-2 bg-blue-500 text-white rounded">e2</button>
        <button className="px-4 py-2 bg-blue-500 text-white rounded">e3</button>
      </div>

      <div className="flex justify-center space-x-2 border p-2">
        <button className="px-4 py-2 bg-blue-500 text-white rounded">e1</button>
        <button className="px-4 py-2 bg-blue-500 text-white rounded">e2</button>
        <button className="px-4 py-2 bg-blue-500 text-white rounded">e3</button>
      </div>

      <div className="flex justify-between border p-2">
        <button className="px-4 py-2 bg-blue-500 text-white rounded">e1</button>
        <button className="px-4 py-2 bg-blue-500 text-white rounded">e2</button>
        <button className="px-4 py-2 bg-blue-500 text-white rounded">e3</button>
      </div>

      <div className="flex justify-around border p-2">
        <button className="px-4 py-2 bg-blue-500 text-white rounded">e1</button>
        <button className="px-4 py-2 bg-blue-500 text-white rounded">e2</button>
        <button className="px-4 py-2 bg-blue-500 text-white rounded">e3</button>
      </div>

      <div className="flex justify-evenly border p-2">
        <button className="px-4 py-2 bg-blue-500 text-white rounded">e1</button>
        <button className="px-4 py-2 bg-blue-500 text-white rounded">e2</button>
        <button className="px-4 py-2 bg-blue-500 text-white rounded">e3</button>
      </div>
    </div>
  );
}


