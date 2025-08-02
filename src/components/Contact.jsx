import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import contactImage from '../assets/contact-image.png';
import {
  FaTwitter,
  FaInstagram,
  FaYoutube,
  FaTelegram,
  FaWhatsapp,
} from 'react-icons/fa';

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7 } },
};

const imageFadeIn = {
  hidden: { opacity: 0, x: 40 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.7, delay: 0.2 } },
};

const Contact = () => {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.2 });

  return (
    <section
      id="contact"
      className="py-20 px-4 bg-gray-100 dark:bg-gray-900 text-center text-gray-900 dark:text-white z-10"
    >
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-start">
        {/* Form and text */}
        <motion.div
          ref={ref}
          variants={fadeInUp}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="space-y-6"
        >
          <h2 className="text-3xl md:text-4xl font-bold">Contact Us</h2>
          <p className="text-base md:text-lg text-gray-700 dark:text-gray-300">
            Have a collaboration need? Contact us today to design a collaboration that works with your brand.
          </p>

          <form className="space-y-4">
            <div>
              <label className="block text-sm font-medium">Name</label>
              <input
                type="text"
                placeholder="Your name"
                className="w-full px-4 py-2 rounded-md border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-sm font-medium">Email</label>
              <input
                type="email"
                placeholder="you@example.com"
                className="w-full px-4 py-2 rounded-md border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-sm font-medium">Message</label>
              <textarea
                rows="3"
                placeholder="How can we help?"
                className="w-full px-4 py-2 rounded-md border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 focus:outline-none"
              />
            </div>
            <button
              type="submit"
              className="w-full md:w-auto px-6 py-2 rounded-md bg-blue-600 text-white font-semibold hover:bg-blue-700 transition"
            >
              Send Message
            </button>
          </form>
        </motion.div>

        {/* Contact Info + Image */}
        <motion.div
          variants={imageFadeIn}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="w-full space-y-6"
        >
          <img
            src={contactImage}
            alt="Contact"
            className="rounded-xl shadow-lg w-full max-w-md mx-auto object-contain"
          />

          {/* Contact Details */}
          <div className="space-y-2 text-sm md:text-base">
            <p><strong>Location:</strong> Nairobi, Kenya</p>
            <p><strong>Phone:</strong> +254 888-999-000</p>
            <p><strong>Email:</strong> PazeoSocial@gmail.com</p>
            <p><strong>Address:</strong> 2927 Westheimer Rd. Santa Ana, IL 85486</p>
            <p><strong>Call back:</strong> +1 800-91-83-91</p>
            <p><strong>Contact us:</strong> Telegram / WhatsApp / Instagram</p>
            <p><strong>Business Email:</strong> info@pazeo.com</p>
          </div>

          {/* Social Icons */}
          <div className="flex space-x-4 text-2xl mt-4 text-blue-600 dark:text-blue-400">
            <a href="https://twitter.com" target="_blank" rel="noreferrer">
              <FaTwitter className="hover:text-blue-500 transition" />
            </a>
            <a href="https://instagram.com" target="_blank" rel="noreferrer">
              <FaInstagram className="hover:text-pink-500 transition" />
            </a>
            <a href="https://youtube.com" target="_blank" rel="noreferrer">
              <FaYoutube className="hover:text-red-600 transition" />
            </a>
            <a href="https://t.me" target="_blank" rel="noreferrer">
              <FaTelegram className="hover:text-cyan-500 transition" />
            </a>
            <a href="https://wa.me" target="_blank" rel="noreferrer">
              <FaWhatsapp className="hover:text-green-500 transition" />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
