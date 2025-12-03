import * as Dialog from "@radix-ui/react-dialog";
import { useState } from "react";
import type { Task } from "../store/Tasks";
import ProgressBar from "./ProgressBar";

export function TaskDialog({ task }: { task: Task }) {
  const [open, setOpen] = useState(false);

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger className="
        px-4 py-2
        rounded-lg
        bg-blue-600
        text-white
        font-medium
        hover:bg-blue-700
        transition
        m-2
      ">
        View Details
      </Dialog.Trigger>

      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 bg-black/40 backdrop-blur-sm" />

        <Dialog.Content
          className="
            fixed top-1/2 left-1/2
            -translate-x-1/2 -translate-y-1/2
            w-[400px] rounded-xl bg-white shadow-xl
            p-6 space-y-4
          "
        >
          <Dialog.Title className="text-xl font-semibold">
            Task Details
          </Dialog.Title>

          <Dialog.Description className="text-gray-600">
            Detailed information about the task queue.
          </Dialog.Description>

          <ul className="list-disc">
            <li>
              <strong>Queue:</strong> {task.queue}
            </li>
            <li>
              <strong>Pending:</strong> {task.pending}
            </li>
            <li>
              <strong>Running:</strong> {task.running}
            </li>
            <li>
              <strong>Ran:</strong> {task.ran}
            </li>
            <li>
              <strong>Workers Running:</strong> {task.workers_running}
            </li>
          </ul>
          <ProgressBar value={(task.ran / (task.pending)) * 100} />
          <div className="flex justify-end">
            <Dialog.Close className="px-3 py-1 rounded bg-gray-300 hover:bg-gray-400 transition">
              Close
            </Dialog.Close>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
