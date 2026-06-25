import React from "react";
import { EditFormState } from "./types";

interface EditProductModalProps {
  editingProductId: string | null;
  closeEditModal: () => void;
  editForm: EditFormState;
  setEditForm: React.Dispatch<React.SetStateAction<EditFormState>>;
  saveProductChanges: () => Promise<void>;
  savingId: string | null;
}

export default function EditProductModal({
  editingProductId,
  closeEditModal,
  editForm,
  setEditForm,
  saveProductChanges,
  savingId,
}: EditProductModalProps) {
  if (!editingProductId) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4"
      onClick={closeEditModal}
    >
      <div
        className="w-full max-w-[560px] rounded-2xl border-[3px] border-black bg-white p-6 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-5 flex items-start justify-between gap-4">
          <div>
            <h3 className="text-[28px] font-extrabold text-black">Edit Product</h3>
            <p className="text-sm text-gray-500">
              Update the product details and whether it appears in Check This Out.
            </p>
          </div>

          <button
            type="button"
            onClick={closeEditModal}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-black text-lg font-bold text-black hover:bg-gray-100"
          >
            ×
          </button>
        </div>

        <div className="space-y-4">
          <div>
            <label className="mb-1 block text-sm font-bold text-black">Name</label>
            <input
              type="text"
              value={editForm.name}
              onChange={(e) =>
                setEditForm((prev) => ({
                  ...prev,
                  name: e.target.value,
                }))
              }
              className="w-full rounded-xl border-2 border-black px-4 py-3 text-base text-black outline-none"
              placeholder="Product name"
            />
          </div>

          <div>
            <label className="mb-1 block text-sm font-bold text-black">Description</label>
            <textarea
              value={editForm.description}
              onChange={(e) =>
                setEditForm((prev) => ({
                  ...prev,
                  description: e.target.value,
                }))
              }
              className="min-h-[120px] w-full rounded-xl border-2 border-black px-4 py-3 text-base text-black outline-none"
              placeholder="Product description"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="mb-1 block text-sm font-bold text-black">Price</label>
              <input
                type="number"
                step="0.01"
                min="0"
                value={editForm.price}
                onChange={(e) =>
                  setEditForm((prev) => ({
                    ...prev,
                    price: e.target.value,
                  }))
                }
                className="w-full rounded-xl border-2 border-black px-4 py-3 text-base text-black outline-none"
                placeholder="0.00"
              />
            </div>

            <div>
              <label className="mb-1 block text-sm font-bold text-black">Type</label>
              <input
                type="text"
                value={editForm.type}
                onChange={(e) =>
                  setEditForm((prev) => ({
                    ...prev,
                    type: e.target.value,
                  }))
                }
                className="w-full rounded-xl border-2 border-black px-4 py-3 text-base text-black outline-none"
                placeholder="Shirt, Cap, etc."
              />
            </div>
          </div>

          <div>
            <label className="mb-1 block text-sm font-bold text-black">Visibility</label>
            <select
              value={editForm.visible}
              onChange={(e) =>
                setEditForm((prev) => ({
                  ...prev,
                  visible: e.target.value as "true" | "false",
                }))
              }
              className="w-full rounded-xl border-2 border-black px-4 py-3 text-base text-black outline-none"
            >
              <option value="true">Visible in Check This Out</option>
              <option value="false">Hidden from Check This Out</option>
            </select>
          </div>
        </div>

        <div className="mt-6 flex justify-end gap-3">
          <button
            type="button"
            onClick={closeEditModal}
            disabled={savingId === editingProductId}
            className="rounded-full border border-black px-5 py-2 text-sm font-bold text-black hover:bg-gray-100 disabled:opacity-50"
          >
            Cancel
          </button>

          <button
            type="button"
            onClick={saveProductChanges}
            disabled={savingId === editingProductId}
            className="rounded-full bg-[#4285F4] px-5 py-2 text-sm font-bold text-white hover:bg-[#3367d6] disabled:opacity-50"
          >
            {savingId === editingProductId ? "Saving..." : "Save Changes"}
          </button>
        </div>
      </div>
    </div>
  );
}
