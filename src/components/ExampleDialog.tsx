import { useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";

export default function ExampleDialog() {
  const [open, setOpen] = useState(false);

  return (
    <div className="p-6">
      <Dialog.Root open={open} onOpenChange={setOpen}>
        <Dialog.Trigger className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition">
          Open Dialog
        </Dialog.Trigger>

        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 bg-black/40" />
          <Dialog.Content className="fixed left-1/2 top-1/2 w-80 -translate-x-1/2 -translate-y-1/2 bg-white p-6 rounded-xl shadow-2xl">
            <Dialog.Title className="font-semibold text-lg">Hello!</Dialog.Title>
            <Dialog.Description className="text-gray-600 mt-2">
              This is a Radix UI Dialog with Tailwind styling.
            </Dialog.Description>

            <div className="mt-4 flex justify-end">
              <Dialog.Close className="px-4 py-2 bg-gray-200 rounded-lg hover:bg-gray-300 transition">
                Close
              </Dialog.Close>
            </div>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </div>
  );
}
