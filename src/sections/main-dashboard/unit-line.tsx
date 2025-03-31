"use client";

import { Box, Card } from "@mui/material";
import { useRouter } from "next/navigation";
import { Chart } from "src/components/chart";

const pieChartData = [
  {
    name: "Shop Distribution",
    data: [30, 20] // Example data for pie chart
  }
];

const pieChartLabels = ["OPERATIONAL", "PROCCESING"]; // Labels for the pie chart

const rangeBarChartData = [
  {
    name: "Project 1",
    data: [ 
      { x: 'Task 1', y: [new Date('2023-01-01').getTime(), new Date('2023-01-10').getTime()] },
      { x: 'Task 2', y: [new Date('2023-01-11').getTime(), new Date('2023-01-20').getTime()] },
      { x: 'Task 3', y: [new Date('2023-01-21').getTime(), new Date('2023-01-30').getTime()] }
    ]
  },
  {
    name: "Project 2",
    data: [
      { x: 'Task 1', y: [new Date('2023-02-01').getTime(), new Date('2023-02-10').getTime()] },
      { x: 'Task 2', y: [new Date('2023-02-11').getTime(), new Date('2023-02-20').getTime()] },
      { x: 'Task 3', y: [new Date('2023-02-21').getTime(), new Date('2023-02-28').getTime()] }
    ]
  }
];

export default function UnitLine() {

  const router = useRouter();

  return (
    <Box display="flex" flexDirection="column" gap={3} sx={{ height: 500 }}>
      <Card sx={{ p: 1, flex: 1, display: 'flex', flexDirection: 'column', flexShrink: 0 }}>
        <Box sx={{ flex: 1 }} display="flex">
          <Chart
            type="pie"
            series={pieChartData[0].data}
            options={{
              labels: pieChartLabels,
              legend: {
                position: "bottom"
              }
            }}
          />
        </Box>
      </Card>
      <Card sx={{ p: 1, flex: 1, display: 'flex', flexDirection: 'column', flexShrink: 0 }}>
        <Box sx={{ flex: 1 }} display="flex">
          <Chart type="rangeBar" series={rangeBarChartData} options={{}} />
        </Box>
      </Card>
    </Box>
  )
}