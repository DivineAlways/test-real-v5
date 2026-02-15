import React from 'react';
'use client';

import { motion } from 'framer-motion';

const LuxuryRealEstateLanding = () => {
  return (
    <div className="relative w-full h-screen overflow-hidden bg-gray-900">
      <motion.div
        className="absolute inset-0"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
      >
        <img
          src="https://source.unsplash.com/1600x900/?luxury,real-estate"
          alt="Luxury Property"
          className="w-full h-full object-cover"
        />
      </motion.div>
      <div className="relative z-10 flex flex-col items-center justify-center h-full text-white p-8">
        <motion.h1
          className="text-5xl font-bold text-center"
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          Discover Luxury Living
        </motion.h1>
        <motion.p
          className="mt-4 text-lg text-center max-w-lg"
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          Explore the finest properties and experience unparalleled elegance and comfort.
        </motion.p>
        <motion.button
          className="mt-6 px-6 py-3 text-lg font-semibold text-gray-900 bg-white rounded-lg shadow-lg hover:bg-gray-200 transition"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          View Listings
        </motion.button>
      </div>
      <footer className="absolute bottom-0 left-0 right-0 p-4 text-center text-gray-400">
        <p>&copy; 2023 Luxury Real Estate. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default LuxuryRealEstateLanding;