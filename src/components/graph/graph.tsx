"use client";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  Line,
} from "recharts";

const data = [
  { month: "Jan", income: 3000, momGrowth: 20 },
  { month: "Feb", income: 4000, momGrowth: 35 },
  { month: "Mar", income: 6500, momGrowth: -10 },
  { month: "Apr", income: 2000, momGrowth: -60 },
  { month: "May", income: 7000, momGrowth: 75 },
  { month: "Jun", income: 5000, momGrowth: 20 },
];

export default function Graph() {
  return (
    <div className="py-4 px-3 border border-solid border-[#F2F2F2] rounded-[16px] bg-white">
      <h2 className="text-[14px] font-semibold text-[#6B7280]">Income Trend</h2>
      <p className="text-[14px] text-[#6B7280] mb-8">
        Your monthly income and growth for the last 6 months.
      </p>

      <div className="w-full h-64 md:h-128 ">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} />
            <XAxis dataKey="month" />
            <YAxis
              yAxisId="left"
              orientation="left"
              stroke="#6B7280"
              tickFormatter={(val) => `$${val / 1000}k`}
            />
            <YAxis
              yAxisId="right"
              orientation="right"
              stroke="#6B7280"
              tickFormatter={(val) => `${val}%`}
            />
            <Tooltip />
            <Legend />
            <Bar
              yAxisId="left"
              dataKey="income"
              fill="#A855F7"
              barSize={40}
              radius={[6, 6, 0, 0]}
            />
            <Line
              yAxisId="right"
              type="monotone"
              dataKey="momGrowth"
              stroke="#8B0000"
              strokeWidth={2}
              dot={{ r: 4 }}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
