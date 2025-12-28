export const TailwindCard = () => {
  return (
    <div className="p-6 max-w-sm bg-white rounded-xl shadow-lg">
      <div className="flex items-center space-x-4 mb-4">
        <div className="shrink-0">
          <div className="h-12 w-12 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full flex items-center justify-center">
            <span className="text-white text-xl font-bold">TW</span>
          </div>
        </div>
        <div>
          <div className="text-xl font-medium text-black">Tailwind Component</div>
          <p className="text-slate-500">Using Tailwind Classes</p>
        </div>
      </div>
      <div className="border-t pt-4">
        <p className="text-gray-700 mb-4">
          This card is styled with <span className="font-semibold text-cyan-600">Tailwind CSS</span> classes and is isolated in Shadow DOM from Bootstrap.
        </p>
        <div className="flex gap-2">
          <button className="px-4 py-2 bg-blue-500 hover:bg-blue-700 text-white font-bold rounded transition">
            Primary
          </button>
          <button className="px-4 py-2 bg-gray-200 hover:bg-gray-300 text-gray-800 font-semibold rounded transition">
            Secondary
          </button>
        </div>
      </div>
      <div className="bg-gradient-to-r from-purple-400 via-pink-500 to-red-500 p-4 rounded-lg mt-4">
        <p className="text-white font-medium">
          🎨 Gradient backgrounds work perfectly!
        </p>
      </div>
    </div>
  );
};
