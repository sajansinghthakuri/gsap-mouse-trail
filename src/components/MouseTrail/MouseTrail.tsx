import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import "./MouseTrail.css";


const STICKERS = [
  "✨",
  "⭐",
  "⚡",
  "🍀",
  "🌸",
  "🌼",
  "💎",
];


export default function MouseTrail() {


  const containerRef =
    useRef<HTMLDivElement>(null);


  const lastPosition =
    useRef({
      x: 0,
      y: 0,
    });


  // stores recently used stickers
  const recentStickers =
    useRef<string[]>([]);


  // stores currently visible icons
  const activeIcons =
    useRef<HTMLDivElement[]>([]);


  const MAX_ICONS = 10;



  useEffect(() => {


    const handleMouseMove =
      (e: MouseEvent) => {


        const distance =
          Math.hypot(
            e.clientX -
            lastPosition.current.x,

            e.clientY -
            lastPosition.current.y
          );


        // controls spacing between icons
        if (distance < 70)
          return;



        lastPosition.current = {
          x: e.clientX,
          y: e.clientY,
        };



        // remove oldest icon if limit reached
        if (
          activeIcons.current.length >= MAX_ICONS
        ) {


          const oldIcon =
            activeIcons.current.shift();


          if (oldIcon) {

            gsap.to(
              oldIcon,
              {
                scale: 0,
                opacity: 0,
                duration: 0.3,

                onComplete: () => {
                  oldIcon.remove();
                },
              }
            );

          }

        }



        // avoid same icons appearing together
        const availableStickers =
          STICKERS.filter(
            icon =>
              !recentStickers.current.includes(icon)
          );



        const sticker =
          availableStickers.length > 0
            ?
            availableStickers[
              Math.floor(
                Math.random() *
                availableStickers.length
              )
            ]
            :
            STICKERS[
              Math.floor(
                Math.random() *
                STICKERS.length
              )
            ];



        recentStickers.current.push(
          sticker
        );


        // remember last 3 icons
        if (
          recentStickers.current.length > 3
        ) {

          recentStickers.current.shift();

        }



        const element =
          document.createElement("div");


        element.className =
          "floating-sticker";


        element.textContent =
          sticker;



        element.style.left =
          `${e.clientX}px`;


        element.style.top =
          `${e.clientY}px`;



        containerRef.current?.appendChild(
          element
        );


        activeIcons.current.push(
          element
        );



        gsap.timeline({

          onComplete: () => {


            element.remove();


            activeIcons.current =
              activeIcons.current.filter(
                item =>
                  item !== element
              );

          }

        })



        // appear animation
        .fromTo(

          element,

          {
            scale: 0.4,
            opacity: 0,

            rotation:
              gsap.utils.random(
                -30,
                30
              ),

          },

          {

            scale: 1,
            opacity: 1,

            duration: 0.35,

            ease:
              "power2.out",

          }

        )



        // falling animation
        .to(

          element,

          {

            y:
              gsap.utils.random(
                160,
                240
              ),


            x:
              gsap.utils.random(
                -60,
                60
              ),


            rotation:
              gsap.utils.random(
                -180,
                180
              ),


            opacity: 0,


            duration: 1.8,


            ease:
              "power2.in",

          }

        );


      };



    window.addEventListener(
      "mousemove",
      handleMouseMove
    );



    return () => {

      window.removeEventListener(
        "mousemove",
        handleMouseMove
      );

    };


  }, []);



  return (

    <div
      ref={containerRef}
      className="trail-container"
    />

  );

}