import React, { useState } from "react";
import axios from "axios";

const DistrictData = () => {
  const [district, setDistrict] = useState("");
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleFetch = async () => {
    if (!district) {
      setError("Please enter a district name");
      return;
    }
    setError("");
    setLoading(true);
    try {
      const response = await axios.get(`http://127.0.0.1:8000/districts/${district}/`);
      setData(response.data.data);
    } catch (err) {
      setError("District not found or server error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-6 min-h-screen bg-gray-50 flex flex-col items-center">
      <h1 className="text-3xl font-bold mb-6">District Data Viewer</h1>

      <div className="flex space-x-2 mb-6">
        <input
          type="text"
          value={district}
          onChange={(e) => setDistrict(e.target.value)}
          placeholder="Enter district name"
          className="border rounded-lg px-4 py-2 shadow-sm focus:outline-none"
        />
        <button
          onClick={handleFetch}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
        >
          Fetch Data
        </button>
      </div>

      {loading && <p>Loading...</p>}
      {error && <p className="text-red-500">{error}</p>}

      {data.length > 0 && (
        <table className="min-w-[600px] border-collapse border border-gray-300">
          <thead className="bg-gray-200">
            <tr>
              <th className="border p-2">Year</th>
              <th className="border p-2">Month</th>
              <th className="border p-2">Total People</th>
              <th className="border p-2">Total Workdays</th>
              <th className="border p-2">Amount Spent</th>
            </tr>
          </thead>
          <tbody>
            {data.map((item, i) => (
              <tr key={i} className="text-center">
                <td className="border p-2">{item.year || "—"}</td>
                <td className="border p-2">{item.month || "—"}</td>
                <td className="border p-2">{item.total_people || "—"}</td>
                <td className="border p-2">{item.total_workdays || "—"}</td>
                <td className="border p-2">{item.amount_spent || "—"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default DistrictData;
