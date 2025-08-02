import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import aboutImage from '../assets/about-image.png';

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8 } },
};

const imageFadeIn = {
  hidden: { opacity: 0, x: 40 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.8, delay: 0.2 } },
};

const About = () => {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.2 });

  return (
    <section
      id="about"
      className="py-20 px-4 bg-gray-50 dark:bg-gray-900 text-center text-gray-800 dark:text-white"
    >
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        {/* Text Block */}
        <motion.div
          ref={ref}
          variants={fadeInUp}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="space-y-10 text-left"
        >
          <div>
            <h2 className="text-4xl font-bold">About Us</h2>
            <p className="text-lg">
              We believe in nurturing relationships built on trust, shared values and a mutual understanding and commitment to success.
            </p>
          </div>

          <div className="space-y-6">
            <h3 className="text-2xl font-semibold">PAZA Social</h3>
            <p className="text-gray-700 dark:text-gray-300">
              Paza was born in Nairobi from a simple but urgent insight: creators—full of talent and vision—lacked structured access to meaningful, lasting opportunities.
              We’re continuously expanding our platform to support structured, successful campaigns—ensuring every collaboration is meaningful and built to last.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h4 className="text-xl font-bold mb-2">Vision</h4>
              <p className="text-gray-700 dark:text-gray-300">
                Be the premier space for collaboration in the creator economy, enabling strategic brand integration across creative content.
              </p>
            </div>
            <div>
              <h4 className="text-xl font-bold mb-2">Our Mission</h4>
              <p className="text-gray-700 dark:text-gray-300">
                Make it easy to collaborate globally while maximizing the potential of every collaboration.
              </p>
            </div>
          </div>

          <div>
            <h4 className="text-xl font-bold mb-2">Why Choose Us</h4>
            <p className="text-gray-700 dark:text-gray-300 mb-4">
              At Paza, it’s about forging collaborations where identity, tone, and vision converge—delivering culture-shaping campaigns.
            </p>
            <a
              href="#contact"
              className="inline-block mt-4 text-blue-600 hover:underline font-semibold"
            >
              Start your journey →
            </a>
          </div>
        </motion.div>

        {/* Single Animated Image */}
        <motion.div
          variants={imageFadeIn}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="w-full"
        >
          <img
            src={aboutImage}
            alt="About Paza"
            className="rounded-2xl shadow-xl w-full h-auto max-h-[400px] object-cover"
          />
        </motion.div>
      </div>
    </section>
  );
};

export default About;
