import { useEffect, useRef } from "react";
import { startSuns } from "./engine";
import "./Suns.css";

export function Suns() {
  const back = useRef<HTMLCanvasElement>(null);
  const front = useRef<HTMLCanvasElement>(null);
  useEffect(() => startSuns(back.current!, front.current!), []);
  return (
    <>
      <canvas ref={back} className="suns suns--back" aria-hidden="true" />
      <canvas ref={front} className="suns suns--front" aria-hidden="true" />
    </>
  );
}
