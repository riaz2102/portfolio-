import React from 'react';
import Hero from './Hero/Hero';
import ServiceSection from './Services/Service';
import ResumeSection from './Resume/Resume';
import Works from './Work/Works';
import SkillSection from './skilled/skill';
import Contact from './Contact/Contact';

const Home = () => {
    return (
        <div id="home" className='overflow-hidden '>
          <Hero/>
          <ServiceSection/>
          <ResumeSection/>
          <Works/>
          <SkillSection></SkillSection>
          <Contact/>
        </div>
    );
};

export default Home;