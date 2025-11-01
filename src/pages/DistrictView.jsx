import { useEffect, useState, useRef } from "react";
import { useParams } from "react-router-dom";
import {
  Bar,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
  Legend,
  ComposedChart,
} from "recharts";
import * as XLSX from "xlsx";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";
import { saveAs } from "file-saver";

const API_BASE = "http://127.0.0.1:8000";

function DistrictView() {
  const { district } = useParams();
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const reportRef = useRef();

  useEffect(() => {
    if (!district) return;
    async function load() {
      try {
        setLoading(true);
        const encoded = encodeURIComponent(district);
        const res = await fetch(`${API_BASE}/districts/${encoded}/`);
        if (!res.ok) throw new Error(`Error ${res.status}`);
        const result = await res.json();
        const items = result?.data ?? (Array.isArray(result) ? result : []);
        setData(items);
        setError(null);
      } catch (err) {
        console.error("Error fetching:", err);
        setError("Unable to load data for this district.");
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [district]);

 const totalSpent = data.reduce(
    (s, it) => s + (parseFloat(it.amount_spent) || 0),
    0
  );
  const totalWorkers = data.reduce(
    (s, it) => s + (parseInt(it.total_people) || 0),
    0
  );

  const chartData = data
    .filter((d) => d && d.month)
    .map((d) => ({
      month: d.month,
      amount_spent: parseFloat(d.amount_spent) || 0,
      total_people: parseInt(d.total_people) || 0,
     }));


  // ✅ Download Excel
  const downloadExcel = () => {
    if (!chartData.length) return alert("No data to export");
    const ws = XLSX.utils.json_to_sheet(chartData);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, `${district || "report"}`);
    XLSX.writeFile(wb, `${(district || "report")}_report.xlsx`);
  };

  

  // ✅ Download PDF
  const downloadPDF = async () => {
    const input = reportRef.current;
    if (!input) return alert("No report section found to export.");
    try {
      const canvas = await html2canvas(input, {
        scale: 2,
        backgroundColor: "#ffffff",
      });
      const imgData = canvas.toDataURL("image/png");
      const pdf = new jsPDF("p", "mm", "a4");
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const imgHeight = (canvas.height * pdfWidth) / canvas.width;
      pdf.text(`MGNREGA Report - ${district}`, 14, 20);
      pdf.addImage(imgData, "PNG", 10, 30, pdfWidth - 20, imgHeight);
      pdf.save(`${district}_report.pdf`);
    } catch (err) {
      console.error("Error generating PDF:", err);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50 flex flex-col items-center py-6">
      {loading && (
        <p className="text-blue-600 text-xl font-semibold animate-pulse mt-10">
          Loading data...
        </p>
      )}
      {error && <p className="text-red-500 font-semibold mt-10">{error}</p>}

      {!loading && !error && (
        <>
          <div
            ref={reportRef}
            className="w-full max-w-4xl bg-white rounded-3xl shadow-xl border border-gray-200 p-6"
          >
            <div className="text-center mb-4">
              <h2 className="text-2xl font-extrabold text-blue-700 capitalize">
                {district} - Performance Dashboard
              </h2>
              <p className="text-gray-500 text-sm">
                MGNREGA | District Level Insights
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4 mb-6">
              <div className="bg-green-50 p-4 rounded-2xl shadow text-center">
                <p className="text-2xl font-bold text-green-700 mb-1">
                  ₹ {totalSpent.toLocaleString("en-IN")}
                </p>
                <p className="text-gray-600 text-sm font-medium">
                  Total Amount Spent
                </p>
              </div>

              <div className="bg-purple-50 p-4 rounded-2xl shadow text-center">
                <p className="text-2xl font-bold text-purple-700 mb-1">
                  {totalWorkers.toLocaleString("en-IN")}
                </p>
                <p className="text-gray-600 text-sm font-medium">
                  Total People Worked
                </p>
              </div>
            </div>

            <div className="bg-white p-4 rounded-2xl shadow border border-gray-100">
              <h3 className="text-lg font-semibold text-gray-700 mb-4 text-center">
                Monthly Performance (₹ vs People Worked)
              </h3>

              {chartData.length > 0 ? (
                <ResponsiveContainer width="100%" height={320}>
                  <ComposedChart
                    data={chartData}
                    margin={{ top: 10, right: 20, left: 0, bottom: 10 }}
                  >
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis yAxisId="left" />
                    <YAxis yAxisId="right" orientation="right" />
                    <Tooltip />
                    <Legend />
                    <Bar
                      yAxisId="left"
                      dataKey="amount_spent"
                      fill="#3B82F6"
                      radius={[6, 6, 0, 0]}
                    />
                    <Line
                      yAxisId="right"
                      type="monotone"
                      dataKey="total_people"
                      stroke="#A855F7"
                      strokeWidth={3}
                    />
                  </ComposedChart>
                </ResponsiveContainer>
              ) : (
                <p className="text-center text-gray-500 italic">
                  No chart data available
                </p>
              )}
            </div>
          </div>

          <div className="flex justify-center gap-4 mt-4 flex-wrap">
            <button
              onClick={downloadPDF}
              className="bg-red-600 text-white px-4 py-2 rounded-xl shadow hover:bg-red-700"
            >
              📕 Download PDF
            </button>
            <button
              onClick={downloadExcel}
              className="bg-green-500 text-white px-4 py-2 rounded-xl shadow hover:bg-green-700"
            >
              📗 Download Excel
            </button>
         
            <button
              onClick={() => (window.location.href = "/")}
              className="bg-blue-600 text-white px-4 py-2 rounded-xl shadow hover:bg-blue-700"
            >
              🏠 Home
            </button>
          </div>
        </>
      )}
    </div>
  );
}

export default DistrictView;
