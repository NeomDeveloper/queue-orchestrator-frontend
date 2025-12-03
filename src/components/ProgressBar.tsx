function ProgressBar({ value }) {
  return (
    <div className="relative w-full bg-gray-200 h-3 rounded-full">
      <div
        className="bg-blue-600 h-3 rounded-full transition-all duration-300"
        style={{ width: `${value}%` }}
      ></div>
      {/* Text inside the bar */}
      <span className="absolute inset-0 flex items-center justify-center px-2 text-xs font-semibold text-black">
        {value.toFixed(2)}%
      </span>
    </div>
  );
}

export default ProgressBar;
