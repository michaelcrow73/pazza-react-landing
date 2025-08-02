import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import servicesImage from '../assets/services-image.png';

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8 } },
};

const imageFadeIn = {
  hidden: { opacity: 0, x: -40 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.8, delay: 0.2 } },
};

const Services = () => {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.2 });

  return (
    <section
      id="services"
      className="py-20 px-4 bg-white dark:bg-gray-800 text-gray-800 dark:text-white z-10"
    >
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        {/* Image Section */}
        <motion.div
          variants={imageFadeIn}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="w-full"
        >
          <img
            src={servicesImage}
            alt="Our Services"
            className="rounded-2xl shadow-xl w-full h-auto max-h-[400px] object-cover"
          />
        </motion.div>

        {/* Text Section */}
        <motion.div
          ref={ref}
          variants={fadeInUp}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="space-y-8 text-left"
        >
          <h2 className="text-4xl font-bold">Our Services</h2>
          <p className="text-lg text-gray-700 dark:text-gray-300">
            We offer strategic services for creators and brands looking to connect in meaningful ways.
          </p>

          <ul className="space-y-4">
            <li>
              <h4 className="text-xl font-semibold">Creative Campaign Strategy</h4>
              <p className="text-gray-600 dark:text-gray-400">
                We build custom strategies that align with your audience, message, and creative vision.
              </p>
            </li>
            <li>
              <h4 className="text-xl font-semibold">Content Matching Engine</h4>
              <p className="text-gray-600 dark:text-gray-400">
                Using AI and cultural insight, we pair brands with the right creators for maximum impact.
              </p>
            </li>
            <li>
              <h4 className="text-xl font-semibold">Collaboration Tools</h4>
              <p className="text-gray-600 dark:text-gray-400">
                Manage your campaigns and track results seamlessly in one platform.
              </p>
            </li>
          </ul>
        </motion.div>
      </div>
    </section>
  );
};

export default Services;
