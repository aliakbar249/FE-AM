import React, { useState } from "react";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  Sector
} from "recharts";
import { Card, Typography } from "@mui/material";

const outerData = [
  { name: "Active", value: 68, color: "#81C784" },
  { name: "Maintenance", value: 20, color: "#4DB6AC" },
  { name: "Scrapped", value: 6, color: "#BA68C8" },
  { name: "Decom", value: 6, color: "#4FC3F7" }
];

const innerData = [
  { name: "Group 1", value: 30, color: "#EF9A9A" },
  { name: "Group 2", value: 15, color: "#CE93D8" },
  { name: "Group 3", value: 10, color: "#90CAF9" },
  { name: "Group 4", value: 5, color: "#A5D6A7" },
  { name: "Group 5", value: 10, color: "#FFE082" },
  { name: "Group 6", value: 5, color: "#B0BEC5" },
  { name: "Group 7", value: 5, color: "#FFD54F" },
  { name: "Group 8", value: 10, color: "#80CBC4" },
  { name: "Group 9", value: 10, color: "#B39DDB" }
];

const renderActiveShape = (props) => {
  const {
    cx, cy, innerRadius, outerRadius, startAngle, endAngle,
    fill, payload, percent
  } = props;

  return (
    <g>
      <Sector
        cx={cx}
        cy={cy}
        innerRadius={innerRadius}
        outerRadius={outerRadius}
        startAngle={startAngle}
        endAngle={endAngle}
        fill={fill}
      />
      <text x={cx} y={cy - 10} dy={8} textAnchor="middle" fill="#333" fontWeight={600}>
        {payload.name}
      </text>
      <text x={cx} y={cy + 10} dy={8} textAnchor="middle" fill={fill}>
        {`${(percent * 100).toFixed(1)}%`}
      </text>
    </g>
  );
};

const PieChartTwo = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  return (
    <Card
    variant="outlined"
    sx={{
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      borderRadius: "8px",
      p: 2,
      boxShadow: 1,
      backgroundColor: "#fff",
      maxWidth: 600,
      position: "relative",
    }}
    >
      <Typography
        variant="subtitle2"
        sx={{
          fontWeight: 500,
          fontSize: 14,
          mb: 1,
        }}
      >
        Assets by Status
      </Typography>

      <ResponsiveContainer width="100%" height={290}>
        <PieChart>
          <Pie
            data={outerData}
            cx="50%"
            cy="50%"
            innerRadius={80}
            outerRadius={120}
            dataKey="value"
            onMouseEnter={(_, index) => setActiveIndex(index)}
            onMouseLeave={() => setActiveIndex(null)}
            activeIndex={activeIndex}
            activeShape={renderActiveShape}
          >
            {outerData.map((entry, index) => (
              <Cell
                key={`outer-${index}`}
                fill={entry.color}
                opacity={activeIndex === null || activeIndex === index ? 1 : 0.2}
                style={{ cursor: "pointer" }}
              />
            ))}
          </Pie>

          <Pie
            data={innerData}
            cx="50%"
            cy="50%"
            innerRadius={50}
            outerRadius={70}
            dataKey="value"
            stroke="white"
            strokeWidth={1}
          >
            {innerData.map((entry, index) => (
              <Cell
                key={`inner-${index}`}
                fill={entry.color}
                style={{ cursor: "pointer" }}
              />
            ))}
          </Pie>

          <Tooltip
            contentStyle={{ fontSize: 12, borderRadius: 8 }}
            formatter={(value, name) => [`Assets: ${value}%`, name]}
          />
        </PieChart>
      </ResponsiveContainer>
    </Card>
  );
};

export default PieChartTwo;
