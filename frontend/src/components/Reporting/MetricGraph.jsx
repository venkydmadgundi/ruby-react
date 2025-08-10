import React from "react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, Legend, LineChart, Line } from "recharts";

const MetricGraph = ({ metrics, type = "bar" }) => {
  const data = metrics.map((m) => ({
    name: m.name,
    current: m.current_value,
    previous: m.previous_value,
  }));

  return (
    <div className="my-4">
      {type === "bar" ? (
        <BarChart width={600} height={300} data={data}>
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />
          <Legend />
          <Bar dataKey="current" fill="#82ca9d" />
          <Bar dataKey="previous" fill="#8884d8" />
        </BarChart>
      ) : (
        <LineChart width={600} height={300} data={data}>
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />
          <Legend />
          <Line type="monotone" dataKey="current" stroke="#82ca9d" />
          <Line type="monotone" dataKey="previous" stroke="#8884d8" />
        </LineChart>
      )}
    </div>
  );
};

export default MetricGraph;
