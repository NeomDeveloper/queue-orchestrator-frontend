import { useEffect, useState } from "react";
import { useTaskStore } from "../store/Tasks";
import { Card } from "./Card";
import { Button } from "./Button";
import { TaskDialog } from "./TasksDialogs";
import { Visualization } from "../pages/Visualization";
import { connectRealtime } from "../lib/realtime";
import ProgressBar from "./ProgressBar";

export function TaskList() {
  const { 
    tasks,
    fetchTasks,
    initWorker,
    incrementRan,
    restartRan
  } = useTaskStore();

  useEffect(() => {
    fetchTasks();

    const socket = connectRealtime();
    socket.onmessage = (event) => {
      const data = JSON.parse(event.data);

      if (data.event === "TaskCreated") {
        fetchTasks();
        restartRan(data.task.queue);
      }

      if (data.event === "TaskCompleted") {
          incrementRan(data.data.queue);
      }

    };
    return () => socket.close();
  }, [
    fetchTasks,
    incrementRan
  ]);

  return (
    <>
    <div className="min-h-screen bg-gray-50 p-10">
      <header className="mb-10 flex justify-between items-center">
        <h1 className="text-3xl font-bold">Queue Orchestrator {tasks.length}</h1>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {tasks.map(task => (
              <Card key={task.queue}>
                  <h2 className="text-xl font-semibold mb-2">{task.queue}</h2>
                  <p className="text-gray-600">Pending: {task.pending}</p>
                  <p className="text-gray-600">Running: {task.running}</p>
                  <p className="text-gray-600">Ran: {task.ran|0}</p>
                  <p className="text-gray-600">Workers: {task.workers_running}</p>
                  <Button
                      className="bg-red-500 m-2 hover:bg-red-600"
                      onClick={() => initWorker(task.queue)}
                  >Start new worker</Button>
                  <TaskDialog task={task} />
                  <ProgressBar value={((task.ran / (task.pending)) * 100)|0} />
              </Card>
        ))}
      </div>
      <Visualization />
    </div>
    </>
  );
}
