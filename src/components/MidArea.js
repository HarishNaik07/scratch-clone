import React from "react";
import { useDroppable, useDraggable } from "@dnd-kit/core";
import { CSS } from "@dnd-kit/utilities";

/* draggable block inside workspace */
function WorkspaceBlock({ id, block }) {
  const { attributes, listeners, setNodeRef, transform } = useDraggable({
    id: id,
  });

  const style = {
    transform: CSS.Translate.toString(transform),
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...listeners}
      {...attributes}
      className="bg-white px-3 py-2 my-2 shadow rounded border-l-4 border-blue-500 cursor-grab"
    >
      {block}
    </div>
  );
}

export default function MidArea({ blocks = [] }) {
  const { setNodeRef } = useDroppable({
    id: "workspace",
  });

  return (
    <div
      ref={setNodeRef}
      className="flex-1 h-full overflow-auto p-4 bg-gray-50"
    >
      <h2 className="font-bold mb-3">Workspace</h2>

      {blocks.length === 0 && (
        <p className="text-gray-400">Drag blocks here</p>
      )}

      {blocks.map((block, index) => (
        <WorkspaceBlock key={index} id={index} block={block} />
      ))}
    </div>
  );
}