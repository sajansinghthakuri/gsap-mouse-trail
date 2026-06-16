import { useEffect, useRef } from "react";
import gsap from "gsap";

import MouseTrail from "./components/MouseTrail/MouseTrail";
import CursorGlow from "./components/CursorGlow/CursorGlow";

import "./App.css";


function App() {


  const heroRef = useRef<HTMLDivElement | null>(null);



  useEffect(() => {


    const ctx = gsap.context(() => {


      const tl = gsap.timeline({
        defaults: {
          ease: "power3.out"
        }
      });



      tl.from(".tag", {

        y: -30,
        opacity: 0,
        duration: 0.7

      })



      .from(".hero-title", {

        y: 80,
        opacity: 0,
        filter: "blur(15px)",
        duration: 1

      }, "-=0.2")



      .from(".description", {

        y: 40,
        opacity: 0,
        duration: 0.8

      }, "-=0.5")



      .from(".actions", {

        y: 30,
        opacity: 0,
        duration: 0.7

      }, "-=0.4");




      gsap.to(".hero-glow", {

        scale: 1.2,

        duration: 5,

        repeat: -1,

        yoyo: true,

        ease: "sine.inOut"

      });



    }, heroRef);



    return () => ctx.revert();


  }, []);




  return (

    <main
      className="hero"
      ref={heroRef}
    >


      <div className="hero-glow"></div>


      <CursorGlow />


      <MouseTrail />



      <section className="hero-content">


        <div className="tag">

          ✨ Creative Developer

        </div>



        <h1 className="hero-title">

          Turning Ideas
          <br />

          Into <span>Motion</span>

        </h1>




        <p className="description">

          Crafting interactive digital experiences
          with smooth animations, creative design,
          and modern web technologies.

        </p>




        <div className="actions">


          <a

            href="https://github.com/sajansinghthakuri"

            target="_blank"

            rel="noopener noreferrer"

            className="hero-button"

          >

            View GitHub ↗

          </a>



          <a

            href="https://github.com/sajansinghthakuri"

            target="_blank"

            rel="noopener noreferrer"

            className="secondary-button"

          >

            Explore Work

          </a>


        </div>


      </section>


    </main>

  );

}


export default App;