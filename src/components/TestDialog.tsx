import * as Dialog from "@radix-ui/react-dialog";

export default function TestDialog() {
  return (
    <div className="p-8 bg-gray-100 min-h-screen flex items-center justify-center">
      <Dialog.Root>
        <Dialog.Trigger className="px-4 py-2 rounded bg-blue-500 text-white hover:bg-blue-700 hover:rotate-90 hover:transition hover:underline">
          Open Dialog
        </Dialog.Trigger>

        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 bg-black/40" />

          <Dialog.Content className="fixed left-1/2 top-1/2 w-[300px] -translate-x-1/2 -translate-y-1/2 bg-white p-6 rounded shadow-xl">
            <Dialog.Title className="text-lg font-semibold">
              Test Dialog
            </Dialog.Title>

            <Dialog.Description className="mt-2 text-gray-600">
              If you can see this, Radix UI + Tailwind is working.
            </Dialog.Description>

            <Dialog.Close className="mt-4 px-3 py-1 bg-gray-200 rounded">
              Close
            </Dialog.Close>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </div>
  );
}
