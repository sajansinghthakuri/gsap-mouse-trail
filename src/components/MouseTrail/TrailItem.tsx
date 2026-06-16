import { useEffect, useRef } from "react";
import { gsap } from "gsap";


type Props = {
  x:number;
  y:number;
  Icon:React.ElementType;
  bg:string;
};



export default function TrailItem({
  x,
  y,
  Icon,
  bg
}:Props){


  const itemRef =
    useRef<HTMLDivElement>(null);



  useEffect(()=>{


    if(!itemRef.current)
      return;



    gsap.fromTo(

      itemRef.current,

      {
        scale:0,
        opacity:1,
        rotate:0
      },


      {

        x:gsap.utils.random(
          -120,
          120
        ),

        y:gsap.utils.random(
          -150,
          -80
        ),


        rotation:
          gsap.utils.random(
            -360,
            360
          ),


        scale:
          gsap.utils.random(
            1,
            1.5
          ),


        opacity:0,


        duration:2,


        ease:"power3.out"

      }

    );


  },[]);



  return(

    <div

      ref={itemRef}

      className="trail-item"

      style={{
        left:x,
        top:y,
        background:bg
      }}

    >

      <Icon
        size={28}
        strokeWidth={2.5}
      />

    </div>

  );
}