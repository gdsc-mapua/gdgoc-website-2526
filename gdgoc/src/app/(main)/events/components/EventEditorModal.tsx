import React from "react";
import { EditScope } from "./types";

interface EventEditorModalProps {
  isEditorOpen: boolean;
  isAdmin: boolean;
  editScope: EditScope;
  activeTab: number;
  editForm: { title: string; desc: string; date: string; image: string };
  setEditForm: React.Dispatch<React.SetStateAction<{ title: string; desc: string; date: string; image: string }>>;
  resetDemoContent: () => void;
  setIsEditorOpen: (open: boolean) => void;
  saveEventChanges: () => void;
}

export default function EventEditorModal({
  isEditorOpen,
  isAdmin,
  editScope,
  activeTab,
  editForm,
  setEditForm,
  resetDemoContent,
  setIsEditorOpen,
  saveEventChanges
}: EventEditorModalProps) {
  if (!isEditorOpen || !isAdmin) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 px-4">
      <div className="w-full max-w-xl rounded-2xl border-4 border-black bg-white p-6 shadow-xl">
        <h3 className="text-2xl font-black text-black">
          Edit {editScope === "current" ? "Current Event" : `Previous Event ${activeTab + 1}`}
        </h3>
        <p className="mt-1 text-sm text-zinc-600">
          Admin-only edit panel for Events content preview.
        </p>

        <div className="mt-5 space-y-4">
          <label className="block">
            <span className="mb-1 block text-sm font-semibold text-black">Title</span>
            <input
              value={editForm.title}
              onChange={(e) => setEditForm((prev) => ({ ...prev, title: e.target.value }))}
              className="w-full rounded-lg border-2 border-black px-3 py-2 text-sm text-black"
            />
          </label>

          <label className="block">
            <span className="mb-1 block text-sm font-semibold text-black">Date</span>
            <input
              value={editForm.date}
              onChange={(e) => setEditForm((prev) => ({ ...prev, date: e.target.value }))}
              className="w-full rounded-lg border-2 border-black px-3 py-2 text-sm text-black"
            />
          </label>

          <label className="block">
            <span className="mb-1 block text-sm font-semibold text-black">Image Path</span>
            <input
              value={editForm.image}
              onChange={(e) => setEditForm((prev) => ({ ...prev, image: e.target.value }))}
              className="w-full rounded-lg border-2 border-black px-3 py-2 text-sm text-black"
              placeholder="/events/your-image.jpg"
            />
          </label>

          <label className="block">
            <span className="mb-1 block text-sm font-semibold text-black">Description</span>
            <textarea
              value={editForm.desc}
              onChange={(e) => setEditForm((prev) => ({ ...prev, desc: e.target.value }))}
              className="min-h-32 w-full rounded-lg border-2 border-black px-3 py-2 text-sm text-black"
            />
          </label>
        </div>

        <div className="mt-6 flex items-center justify-end gap-3">
          <button
            type="button"
            onClick={resetDemoContent}
            className="rounded-full border-2 border-black bg-white px-5 py-2 text-sm font-semibold text-black hover:bg-zinc-100"
          >
            Reset Demo
          </button>
          <button
            type="button"
            onClick={() => setIsEditorOpen(false)}
            className="rounded-full border-2 border-black px-5 py-2 text-sm font-bold hover:bg-zinc-100"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={saveEventChanges}
            className="rounded-full border-2 border-black bg-[#4285F4] px-5 py-2 text-sm font-bold text-white hover:bg-[#3367d6]"
          >
            Save
          </button>
        </div>
      </div>
    </div>
  );
}
