import React from "react";
import {
  FiHome,
  FiImage,
  FiVideo,
  FiZap,
  FiEdit3,
  FiFolder,
  FiBell,
  FiSettings,
  FiHelpCircle,
} from "react-icons/fi";
import { motion } from "framer-motion";

export default function Navbar() {
  return (
    <header className="bg-white shadow-sm border-t ">
      <div className="container mx-auto px-6 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-9 h-9 bg-gradient-to-br from-indigo-500 to-pink-500 rounded-full flex items-center justify-center text-white font-bold">
            K
          </div>
            <select>
              <option className="text-gray-700 font-semibold">benevolentnimblebot</option>
              <option value="text-gray-700 font-semibold"></option>
            </select>
        
        </div>

        
        <div className="flex items-center gap-4 bg-gray-50 rounded-full px-4 py-2">
          <motion.button
            whileHover={{ scale: 1.1 }}
            className="p-2 rounded-full bg-white shadow text-black"
          >
            <FiHome size={18} />
          </motion.button>


          <motion.button
            whileHover={{ scale: 1.1 }}
            className="p-2 rounded-full hover:bg-gray-200"
          >
            <FiImage size={18} />
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.1 }}
            className="p-2 rounded-full hover:bg-gray-200"
          >
            <FiVideo size={18} />
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.1 }}
            className="p-2 rounded-full hover:bg-gray-200"
          >
            <FiZap size={18} />
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.1 }}
            className="p-2 rounded-full hover:bg-gray-200"
          >
            <FiEdit3 size={18} />
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.1 }}
            className="p-2 rounded-full hover:bg-gray-200"
          >
            <FiFolder size={18} />
          </motion.button>
        </div>

        
        <div className="flex items-center gap-5 text-sm">
          {/* Gallery */}
          <div className="flex items-center gap-1 cursor-pointer text-gray-700 hover:text-black rounded-full bg-gray-50 py-2 px-4">
            <FiImage size={16} />
            <span>Gallery</span>
          </div>

          {/* Support */}
          <div className="flex items-center gap-1 cursor-pointer text-gray-700 hover:text-black rounded-full bg-gray-50 py-2 px-4">
            <FiHelpCircle size={16} />
            <span>Support</span>
          </div>

        
          <motion.button
            whileHover={{ scale: 1.1 }}
            className="p-2 rounded-full hover:bg-gray-100  bg-gray-50 py-2 px-4"
          >
            <FiBell size={18} />
          </motion.button>

    
          <motion.button
            whileHover={{ scale: 1.1 }}
            className="p-2  hover:bg-gray-100 rounded-full bg-gray-50 py-2 px-4"
          >
            <FiSettings size={18} />
          </motion.button>

          
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-500 to-pink-500 flex items-center justify-center text-white text-sm font-bold">
            K
          </div>
        </div>
      </div>
    </header>
  );
}
