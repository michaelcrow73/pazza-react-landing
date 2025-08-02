import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import heroImage from '../assets/hero-image.png';

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8 } },
};

const Hero = () => {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.2 });

  return (
    <section
      id="home"
      className="relative text-center py-24 z-10 overflow-hidden bg-cover bg-center bg-no-repeat"
      style={{
        backgroundImage: `url(${heroImage})`,
        backgroundAttachment: 'fixed',
        minHeight: '100vh',
      }}
    >
      {/* Overlay */}
      <div className="absolute top-0 left-0 w-full h-full bg-black/60 z-10" />

      {/* Content */}
      <motion.div
        ref={ref}
        variants={fadeInUp}
        initial="hidden"
        animate={inView ? 'visible' : 'hidden'}
        className="relative z-20 flex flex-col justify-center items-center h-screen text-white px-4"
      >
        <h1 className="text-5xl md:text-7xl font-bold mb-4">Welcome to Paza</h1>
        <p className="text-xl md:text-2xl mb-6">
          Where creators meet opportunities.
        </p>
        <a
          href="#about"
          className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg transition"
        >
          Learn More
        </a>
      </motion.div>
    </section>
  );
};

export default Hero;
