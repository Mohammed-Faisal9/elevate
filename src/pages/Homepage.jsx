import React from "react";
import Hero from "../components/homepage/Hero";
import Features from "../components/homepage/Features";
import Showcase from "../components/homepage/Showcase";
import Testimonials from "../components/homepage/Testimonials";
import CTA from "../components/homepage/Cta";

export default function Homepage() {
  return (
    <main>
      <Hero />
      <Features />
      <Showcase />
      <Testimonials />
      <CTA />
    </main>
  );
}
