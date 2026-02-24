import React from "react";
import Icon from "./Icon";
import { useDraggable } from "@dnd-kit/core";

function DraggableBlock({ type, label, color,addBlock }) {
  const { attributes, listeners, setNodeRef } = useDraggable({
    id: type,
    data: { type },
  });

  return (
    <div
      ref={setNodeRef}
      {...listeners}
      {...attributes}
       onMouseDown={() => addBlock(type)} 
      className={`${color} text-white px-2 py-1 my-2 text-sm cursor-grab`}
    >
      {label}
    </div>
  );
}

export default function Sidebar({ addBlock }) {
  const blockStyle =
    "flex flex-row flex-wrap text-white px-2 py-1 my-2 text-sm cursor-pointer";

  return (
    <div className="w-60 flex-none h-full overflow-y-auto flex flex-col items-start p-2 border-r border-gray-200">
      <div className="font-bold">Events</div>

      <div
        onClick={() => addBlock("flag")}
        className={`${blockStyle} bg-yellow-500`}
      >
        When <Icon name="flag" size={15} className="text-green-600 mx-2" />{" "}
        clicked
      </div>

      <div
        onClick={() => addBlock("spriteClick")}
        className={`${blockStyle} bg-yellow-500`}
      >
        When this sprite clicked
      </div>

      <div className="font-bold mt-4">Motion</div>

      <DraggableBlock
        type="move"
        label="Move 10 steps"
        color="bg-blue-500"
        addBlock={addBlock}
      />

      <div
        onClick={() => addBlock("turnLeft")}
        className={`${blockStyle} bg-blue-500`}
      >
        Turn <Icon name="undo" size={15} className="mx-2" /> 15 degrees
      </div>

      <div
        onClick={() => addBlock("turnRight")}
        className={`${blockStyle} bg-blue-500`}
      >
        Turn <Icon name="redo" size={15} className="mx-2" /> 15 degrees
      </div>

      <div
        onClick={() => addBlock("goto")}
        className={`${blockStyle} bg-blue-500`}
      >
        Go to x:150 y:80
      </div>

      <div className="font-bold mt-4">Looks</div>

      <div
        onClick={() => addBlock("say")}
        className="flex flex-row flex-wrap bg-purple-500 text-white px-2 py-1 my-2 text-sm cursor-pointer"
      >
        Say Hello for 2 sec
      </div>

      <div
        onClick={() => addBlock("think")}
        className="flex flex-row flex-wrap bg-purple-500 text-white px-2 py-1 my-2 text-sm cursor-pointer"
      >
        Think Hmm for 2 sec
      </div>
    </div>
  );
}
