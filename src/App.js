import React, { useState } from "react";
import Sidebar from "./components/Sidebar";
import MidArea from "./components/MidArea";
import PreviewArea from "./components/PreviewArea";
import { DndContext } from "@dnd-kit/core";

export default function App() {
  // store selected blocks
  const [blocks, setBlocks] = useState([]);
  const [lastAction, setLastAction] = useState(null);
  const [playing, setPlaying] = useState(false);

  // function to add blocks
  function addBlock(type) {
    setBlocks((prev) => [...prev, type]);
    setLastAction({
      type,
      id: Date.now(),
    });
  }

  return (
    <DndContext
      onDragEnd={(event) => {
        const { active, over } = event;

        if (!over) return;

        if (over.id === "workspace" && active.data.current) {
          addBlock(active.data.current.type);
          return;
        }
        if (active.id !== over.id) {
          setBlocks((prev) => {
            const updated = [...prev];
            const [moved] = updated.splice(active.id, 1);
            updated.splice(over.id, 0, moved);
            return updated;
          });
        }
      }}
    >
      <div className="bg-blue-100 pt-6 font-sans">
        <div className="h-screen overflow-hidden flex flex-row">
          <div className="flex-1 h-screen overflow-hidden flex flex-row bg-white border-t border-r border-gray-200 rounded-tr-xl mr-2">
            <Sidebar addBlock={addBlock} />

            <MidArea blocks={blocks} />
          </div>
          <div className="w-1/3 h-screen overflow-hidden flex flex-row bg-white border-t border-l border-gray-200 rounded-tl-xl ml-2">
            <PreviewArea lastAction={lastAction} playing={playing} />
          </div>
        </div>
      </div>
      <button
        onClick={() => setPlaying(prev => !prev)}
        className="absolute right-10 top-10 bg-green-500 text-white px-6 py-3 rounded-full"
      >
        Play
      </button>
    </DndContext>
  );
}
