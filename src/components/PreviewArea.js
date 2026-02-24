import React, { useEffect, useState, useRef } from "react";
import CatSprite from "./CatSprite";

export default function PreviewArea({ lastAction, playing }) {
  // store multiple sprites
  const [sprites, setSprites] = useState({
    cat: { x: 50, y: 80, direction: 0, dx: 2 },
    hero: { x: 300, y: 80, direction: 0, dx: -2 },
  });

  // currently selected sprite
  const [activeSprite, setActiveSprite] = useState("cat");

  const playRunning = useRef(false);

  useEffect(() => {
    if (!lastAction) return;

    const action = lastAction.type;

    setSprites((prev) => {
      const updated = { ...prev };
      const sprite = updated[activeSprite];

      if (action === "move") sprite.x += 50;
      if (action === "turnLeft") sprite.direction -= 15;
      if (action === "turnRight") sprite.direction += 15;

      if (action === "goto") {
        sprite.x = 150;
        sprite.y = 80;
      }

      if (action === "say") {
        sprite.bubbleType = "say";
        sprite.message = "Hello!";
        setTimeout(() => {
          setSprites((p) => ({
            ...p,
            [activeSprite]: { ...p[activeSprite], message: "" },
          }));
        }, 2000);
      }

      if (action === "think") {
        sprite.bubbleType = "think";
        sprite.message = "Hmm...";
        setTimeout(() => {
          setSprites((p) => ({
            ...p,
            [activeSprite]: { ...p[activeSprite], message: "" },
          }));
        }, 2000);
      }
      return updated;
    });
  }, [lastAction]);

  useEffect(() => {
    if (!playing) return;

    playRunning.current = true; // ✅ stop collision updates

    const actions = ["move", "turnRight", "move", "turnLeft"];

    actions.forEach((act, index) => {
      setTimeout(() => {
        setSprites((prev) => {
          const updated = { ...prev };

          Object.keys(updated).forEach((sprite) => {
            if (act === "move") updated[sprite].x += 50;
            if (act === "turnRight") updated[sprite].direction += 15;
            if (act === "turnLeft") updated[sprite].direction -= 15;
          });

          return updated;
        });

        // ✅ allow collision again after last action
        if (index === actions.length - 1) {
          playRunning.current = false;
        }
      }, index * 600);
    });
  }, [playing]);

  useEffect(() => {
    if (playing) return;

    const interval = setInterval(() => {
      setSprites((prev) => {
        const updated = { ...prev };

        updated.cat.x += updated.cat.dx;
        updated.hero.x += updated.hero.dx;

        const collided = Math.abs(updated.cat.x - updated.hero.x) < 60;

        if (collided) {
          updated.cat.x = 50;
          updated.hero.x = 300;
        }

        return updated;
      });
    }, 60);
 
    return () => clearInterval(interval);
  }, [playing]);

  return (
    <div className="flex-1 h-full relative bg-darkgray-100">
      {/* sprite selector */}
      <div className="absolute top-2 left-2 space-x-2 z-10">
        <button
          className="bg-white px-2 py-1 border"
          onClick={() => setActiveSprite("cat")}
        >
          Cat
        </button>
        <button
          className="bg-white px-2 py-1 border"
          onClick={() => setActiveSprite("hero")}
        >
          Hero
        </button>
      </div>

      {/* Cat sprite */}
      <CatSprite
        x={sprites.cat.x}
        y={sprites.cat.y}
        direction={sprites.cat.direction}
        message={sprites.cat.message}
        bubbleType={sprites.cat.bubbleType}
      />
      <div
        style={{
          position: "absolute",
          transform: `translate(${sprites.hero.x}px, ${sprites.hero.y}px)`,
        }}
      >
        <div
          style={{
            position: "absolute",
            top: -10,
            left: 20,
            padding: "4px 8px",
            borderRadius: "10px",
            fontSize: "12px",
          }}
        ></div>

        <div className="w-12 h-12 bg-red-500 rounded-full"></div>
      </div>
    </div>
  );
}
