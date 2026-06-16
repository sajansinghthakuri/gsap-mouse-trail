import { useEffect, useRef } from "react";
import "./CursorGlow.css";


export default function CursorGlow() {

  const glowRef = useRef<HTMLDivElement | null>(null);


  useEffect(() => {

    const moveGlow = (event: MouseEvent) => {

      if (!glowRef.current) return;


      glowRef.current.style.left =
        `${event.clientX}px`;


      glowRef.current.style.top =
        `${event.clientY}px`;

    };


    window.addEventListener(
      "mousemove",
      moveGlow
    );


    return () => {

      window.removeEventListener(
        "mousemove",
        moveGlow
      );

    };


  }, []);



  return (

    <div
      ref={glowRef}
      className="cursor-glow"
    />

  );

}