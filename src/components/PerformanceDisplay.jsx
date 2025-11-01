const PerformanceDisplay = ({ performance }) => {
  if (!performance?.data?.length)
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <p className="text-gray-600 text-lg">No Data Available ❌</p>
      </div>
    );

  const latest = performance.data[performance.data.length - 1];

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-8">
      <div className="bg-white rounded-2xl shadow-lg p-10 w-full max-w-xl text-center">
        <h3 className="text-3xl font-bold text-blue-700 mb-4">
          {performance.district} — Performance
        </h3>
        <div className="text-gray-700 space-y-2">
          <p className="text-lg">
            <span className="font-semibold">Year:</span> {latest.year}
          </p>
          <p className="text-lg">
            <span className="font-semibold">Month:</span> {latest.month}
          </p>
          <p className="text-lg">
            <span className="font-semibold">Workdays:</span> {latest.total_workdays}
          </p>
          <p className="text-lg">
            <span className="font-semibold">Amount Spent:</span> ₹{latest.amount_spent}
          </p>
        </div>
      </div>
    </div>
  );
};

export default PerformanceDisplay;
