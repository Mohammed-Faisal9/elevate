import React from 'react'
import InnerHero from '../components/InnerHero'
import Stats from '../components/about/Stats'
import OurStory from '../components/about/OurStory'
import OurValues from '../components/about/OurValues'
import Team from '../components/about/Team'
import CtaAbout from '../components/about/CtaAbout'

export default function About() {
  return (
    <div>
        <InnerHero 
            image={"/about.jpg"}
            badge={"About Us"}
            title={"Building the Future"}
            gradientText={"Together"}
            description={"We're on a mission to transform how businesses operate by providing innovative, powerful, and intuitive solutions that drive growth and success."}
        >
        </InnerHero>
        <Stats />
        <OurStory />
        <OurValues />
        <Team />
        <CtaAbout />
    </div>
  )
}
