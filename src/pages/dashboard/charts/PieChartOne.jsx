import React, { useState } from "react";
import { PieChart, Pie, Cell } from "recharts";
import { Box, Card, Typography } from "@mui/material";

// Color sets per ring: [activeColor, inactiveColor]
const COLORS = [
  ["#9575cd", "#dfd9f1"],  // Antivirus
  ["#42a5f5", "#d4e6fc"],  // Updates
  ["#4db6ac", "#ccefeb"]   // Firewall
];

const data = [
  { name: "Rejected", value: 85 },
  { name: "In Progress", value: 75 },
  { name: "Completed", value: 66 }
];

const PieChartOne = () => {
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
        Orders Status
      </Typography>

      <PieChart width={450} height={290}>
        {data.map((layer, index) => {
          const isActive = activeIndex === index;

          return (
            <Pie
              key={index}
              data={[
                { value: layer.value },
                { value: 100 - layer.value }
              ]}
              cx="50%"
              cy="50%"
              innerRadius={40 + index * 25}
              outerRadius={60 + index * 25}
              startAngle={90}
              endAngle={-270}
              paddingAngle={2}
              cornerRadius={10}
              dataKey="value"
              onMouseEnter={() => setActiveIndex(index)}
              onMouseLeave={() => setActiveIndex(null)}
              cursor="pointer"
            >
              <Cell
                fill={COLORS[index][0]}
                opacity={isActive || activeIndex === null ? 1 : 0.2}
              />
              <Cell
                fill={COLORS[index][1]}
                opacity={isActive || activeIndex === null ? 1 : 0.1}
              />
            </Pie>
          );
        })}
      </PieChart>

      {activeIndex !== null && (
        <Box
          sx={{
            position: "absolute",
            top: "56%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            textAlign: "center",
            pointerEvents: "none",
            p: 1,
          }}
        >
          <Typography
            variant="subtitle2"
            sx={{
              fontSize: "0.9rem",
              color: "#333",
              fontWeight: 500,
            }}
          >
            {data[activeIndex].name}
          </Typography>
          <Typography
            variant="h6"
            sx={{
              fontWeight: 600,
              color: COLORS[activeIndex][0],
            }}
          >
            {data[activeIndex].value}%
          </Typography>
        </Box>
      )}
    </Card>
  );
};

export default PieChartOne;
