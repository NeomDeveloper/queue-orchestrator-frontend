import { useEffect, useRef } from "react";
import Plotly from "plotly.js-dist-min";
import { connectRealtime } from "../lib/realtime";

export function Visualization() {
  const chartRef = useRef<HTMLDivElement>(null);
  let x = [];
  let y = [];

  useEffect(() => {
    const socket = connectRealtime();

    socket.onmessage = (event) => {
      const data = JSON.parse(event.data);
      //console.log("New task created in Visualization:", data);

      if (data.event === "TaskCompleted") {
  //        const { tasks } = useTaskStore();
        //console.log("Completing task:", data.task);
        if (!chartRef.current) return;

        x.push(data.task.x);
        y.push(data.task.y);

        Plotly.newPlot(chartRef.current, 
          [
            {
              x: x,
              y: y,
              type: "scatter",
              mode: "lines+markers",
            },
          ]
        );

        //console.log("Realtime message tasks created:", data);
          // notify Zustand store
          // tasks.push(data.task);
      }
    };

    return () => socket.close();
  }, []);

  

  return (
    <div className="p-6">
      <h1 className="text-xl font-bold mb-4">Seconds executed per Job</h1>
      <div ref={chartRef} />
    </div>
  );
}
