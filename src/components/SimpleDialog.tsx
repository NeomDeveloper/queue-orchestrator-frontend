import * as Dialog from "@radix-ui/react-dialog";

export function SimpleDialog() {
  return (
    <div className="p-6">
      <Dialog.Root>
        <Dialog.Trigger className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700">
          Open Dialog
        </Dialog.Trigger>

        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 bg-black/40" />
          <Dialog.Content
            className="
              fixed top-1/2 left-1/2 
              -translate-x-1/2 -translate-y-1/2
              bg-white rounded-xl shadow-xl p-6
              w-[300px]
            "
          >
            <Dialog.Title className="text-lg font-semibold">
              Hello Radix
            </Dialog.Title>

            <Dialog.Description className="mt-2 text-sm text-gray-600">
              This is a test dialog using Radix + Tailwind.
            </Dialog.Description>
        
            <div className="mt-4 flex justify-end">
              <Dialog.Close className="px-3 py-1 bg-gray-200 rounded hover:bg-gray-300">
                Close
              </Dialog.Close>
            </div>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </div>
  );
}
