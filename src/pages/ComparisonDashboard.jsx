import React, { useState, useMemo } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { useNavigate } from "react-router-dom";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import * as XLSX from "xlsx";
import {
  ComposableMap,
  Geographies,
  Geography,
} from "react-simple-maps";

const geoUrl =
  "https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json";

const Comparison = () => {
  const [darkMode, setDarkMode] = useState(false);
  const navigate = useNavigate();

  const toggleDarkMode = () => setDarkMode(!darkMode);

  // ✅ Correct district order and names (All 3 included)
  const data = [
    { name: "CHENNAI", amount_spent: 4000000, total_people: 3200000 },
    { name: "MADURAI", amount_spent: 3000000, total_people: 2900000 },
    { name: "TENKASI", amount_spent: 3700000, total_people: 3000000 },
  ];

  // ✅ Auto-calculate Highest and Lowest performers
  const { highest, lowest } = useMemo(() => {
    if (!data.length) return { highest: null, lowest: null };
    const sorted = [...data].sort((a, b) => b.amount_spent - a.amount_spent);
    return {
      highest: sorted[0],
      lowest: sorted[sorted.length - 1],
    };
  }, [data]);

  // ✅ Download PDF
  const downloadPDF = () => {
    const doc = new jsPDF();
    doc.text("All Districts Comparison", 14, 15);
    autoTable(doc, {
      head: [["District", "Amount Spent", "Total People"]],
      body: data.map((d) => [d.name, d.amount_spent, d.total_people]),
    });
    doc.save("districts_comparison.pdf");
  };

  // ✅ Download Excel
  const downloadExcel = () => {
    const ws = XLSX.utils.json_to_sheet(data);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Comparison");
    XLSX.writeFile(wb, "districts_comparison.xlsx");
  };

  return (
    <div
      className={`min-h-screen transition-all duration-500 ${
        darkMode ? "bg-gray-900 text-white" : "bg-[url('/stars-bg.jpg')] text-black"
      } bg-cover bg-center`}
    >
      {/* Top Buttons */}
      <div className="absolute top-5 right-5 flex gap-3">
        <button
          onClick={toggleDarkMode}
          className="px-1 py-1 my-2 rounded-xl  shadow-md font-semibold bg-blue-600 hover:bg-blue-700 text-white transition"
        >
          {darkMode ? "☀ Light Mode " : "🌙 Dark Mode " }
        </button>
      </div>

      <div className="flex flex-col items-center justify-center py-20">
        <div
          className={`w-[95%] md:w-[75%] rounded-2xl p-6 shadow-2xl transition-all duration-500 ${
            darkMode ? "bg-gray-800" : "bg-white/90"
          }`}
        >
          <h2 className="text-2xl font-bold text-center mb-6 flex items-center justify-center gap-2">
            📊 All Districts Comparison
          </h2>

          {/* 🌍 Interactive India Map */}
          <div className="mb-6 text-center">
            <h3 className="text-lg font-semibold mb-2">🌍 District Map </h3>
            <div className="flex justify-center">
              <ComposableMap projectionConfig={{ scale: 250 }}>
                <Geographies geography={geoUrl}>
                  {({ geographies }) =>
                    geographies.map((geo) => (
                      <Geography
                        key={geo.rsmKey}
                        geography={geo}
                        onClick={() => {
                          if (geo.properties.name === "India") navigate("/district/CHENNAI");
                        }}
                        style={{
                          default: { fill: "#D6D6DA", outline: "none" },
                          hover: { fill: "#3B82F6", outline: "none", cursor: "pointer" },
                          pressed: { fill: "#2E59D9", outline: "none" },
                        }}
                      />
                    ))
                  }
                </Geographies>
              </ComposableMap>
            </div>
          </div>

          {/* 📈 Comparison Insights */}
          {highest && lowest && (
            <div
              className={`mb-6 text-center p-3 rounded-xl shadow-md ${
                darkMode ? "bg-gray-700 text-white" : "bg-blue-50 text-gray-800"
              }`}
            >
              <p className="font-semibold">
                📈 Highest Performer:{" "}
                <span className="text-green-700 font-bold">{highest.name}</span> — ₹
                {highest.amount_spent.toLocaleString("en-IN")},{" "}
                {highest.total_people.toLocaleString("en-IN")} Workers
              </p>
              <p className="font-semibold mt-1">
                📉 Lowest Performer:{" "}
                <span className="text-red-600 font-bold">{lowest.name}</span> — ₹
                {lowest.amount_spent.toLocaleString("en-IN")},{" "}
                {lowest.total_people.toLocaleString("en-IN")} Workers
              </p>
            </div>
          )}

          {/* 📊 Chart */}
          <ResponsiveContainer width="100%" height={420}>
            <BarChart data={data} margin={{ top: 20, right: 20, left: 0, bottom: 5 }}>
              <CartesianGrid
                strokeDasharray="3 3"
                stroke={darkMode ? "#555" : "#ccc"}
              />
              <XAxis dataKey="name" stroke={darkMode ? "#fff" : "#000"} />
              {/* ✅ Clean Y-axis labels */}
              <YAxis
                stroke={darkMode ? "#fff" : "#000"}
                tickFormatter={(value) => `${(value / 100000).toFixed(0)}L`}
              />
              <Tooltip
                formatter={(value) =>
                  `₹${value.toLocaleString("en-IN")}`
                }
              />
              <Legend />
              <Bar dataKey="amount_spent" fill="#00C49F" name="Amount Spent" />
              <Bar dataKey="total_people" fill="#0088FE" name="Total People" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Buttons */}
        <div className="flex justify-center gap-4 mt-6 flex-wrap">
          <button
            onClick={downloadPDF}
            className="bg-red-600 text-white px-4 py-2 rounded-xl shadow hover:bg-red-700"
          >
            📕Download PDF
          </button>

          <button
            onClick={downloadExcel}
            className="bg-green-500 text-white px-4 py-2 rounded-xl shadow hover:bg-green-600"
          >
            📗Download Excel
          </button>

          <button
            onClick={() => (window.location.href = "/")}
            className="bg-blue-600 text-white px-4 py-2 rounded-xl shadow hover:bg-blue-700"
          >
            🏠 Home
          </button>
        </div>
      </div>
    </div>
  );
};

export default Comparison;
