
import React from "react";
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip,
} from "recharts";

export const Chart = ({ data = [] }) => {
  const COLORS = ["#6366F1", "#F59E0B", "#10B981", "#94A3B8"];

  const total = data.reduce(
    (sum, item) => sum + Number(item.total || 0),
    0
  );

  return (
    <div className="w-full flex flex-col sm:flex-row items-center justify-center gap-6 h-[350px]">
      <div className="relative w-full sm:w-3/5 h-[300px]">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              dataKey="total"
              nameKey="name"
              cx="50%"
              cy="50%"
              innerRadius="60%"
              outerRadius="80%"
              paddingAngle={4}
              cornerRadius={6}
              stroke="none"
            >
              {data.map((entry, index) => (
                <Cell
                  key={`cell-${index}`}
                  fill={COLORS[index % COLORS.length]}
                />
              ))}
            </Pie>

            <Tooltip
              formatter={(value, name) => [`${value} tasks`, name]}
            />
          </PieChart>
        </ResponsiveContainer>

        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
          <span className="text-4xl font-bold text-gray-800">
            {total}
          </span>
          <span className="text-sm text-gray-500 mt-1">
            Total Tasks
          </span>
        </div>
      </div>

      <div className="flex flex-col gap-5 min-w-[130px]">
        {data.map((item, index) => (
          <div key={item.name} className="flex items-center gap-3">
            <span
              className="w-3 h-3 rounded-full shrink-0"
              style={{ backgroundColor: COLORS[index % COLORS.length] }}
            />
            <div>
              <p className="text-sm text-gray-600 capitalize">
                {item.name}
              </p>
              <p className="text-lg font-semibold text-gray-800">
                {item.total}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
