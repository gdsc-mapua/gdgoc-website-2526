import React, { useState } from "react";

export default function GoalCard({ icon, title, description, bgColor }: { icon: string; title: string; description: string; bgColor: string; }) {
  const [open, setOpen] = useState(false);
  const firstWord = title.split(" ")[0];
  const rest = title.split(" ").slice(1).join(" ");

  return (
    <div
      className={`${bgColor} rounded-3xl p-8 cursor-pointer hover:shadow-lg border-3 border-black`}
      onClick={() => setOpen((o) => !o)}
    >
      <div className="flex items-center">
        <span className="text-3xl mr-3">{icon}</span>
        <p className="font-bold text-lg">
          {firstWord} <span className="font-normal">{rest}</span>
        </p>
      </div>
      {open && <p className="mt-4 text-base lg:text-xl leading-relaxed">{description}</p>}
    </div>
  );
}
