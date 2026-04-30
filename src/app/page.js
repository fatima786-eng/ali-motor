'use client';
import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import Hero from "./component/Hero";
import Card from "./component/Card";

export default function Home() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    gsap.from(".card", {
      opacity: 0,
      y: 60,
      stagger: 0.2,
      duration: 0.8,
      scrollTrigger: {
        trigger: ".cards",
        start: "top 80%",
      },
    });
  }, []);

  return (
    <>
      <Hero />

      <section className="cards">
        <Card title="Engine Repair" img="/engine.jpg" />
        <Card title="Brake Service" img="/brake.jpg" />
        <Card title="Car Painting" img="/paint.jpg" />
      </section>
    </>
  );
}