import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";

export default function SimpleChart({ data }) {
  const chartData = data.map((d) => ({
    name: `${d.month}-${d.year}`,
    amount: d.amount_spent,
  }));

  return (
    <div style={{ width: "100%", height: 350, marginTop: "20px" }}>
      <h3 className="text-center font-bold mb-2 text-gray-700">
        Monthly Performance (Amount Spent)
      </h3>

      <ResponsiveContainer>
        <LineChart data={chartData}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />
          <Line type="monotone" dataKey="amount" stroke="#007bff" strokeWidth={3} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
