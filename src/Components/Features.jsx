import { motion } from "framer-motion";
import {
  FaImage,
  FaVideo,
  FaEdit,
  FaSync,
  FaMagic,
  FaUpload,
  FaRunning,
  FaRobot,
} from "react-icons/fa";

const tools = [
  {
    icon: <FaImage size={22} />,
    title: "Image",
    new: true,
    desc: "Generate images with custom styles in Flux and Ideogram.",
  },
  {
    icon: <FaVideo size={22} />,
    title: "Video",
    new: false,
    desc: "Generate videos with Pika, Runway, Lumina, and more.",
  },
  {
    icon: <FaEdit size={22} />,
    title: "Edit",
    new: true,
    desc: "Add objects, change style, or expand photos and generations.",
  },
  {
    icon: <FaSync size={22} />,
    title: "Realtime",
    new: false,
    desc: "Realtime AI rendering with instant feedback loops.",
  },
  {
    icon: <FaMagic size={22} />,
    title: "Enhancer",
    new: true,
    desc: "Upscale and enhance images and videos up to 22K.",
  },
  {
    icon: <FaUpload size={22} />,
    title: "Train",
    new: false,
    desc: "Teach Krea to replicate your style, products, or characters.",
  },
  {
    icon: <FaRunning size={22} />,
    title: "Motion Transfer",
    new: true,
    desc: "Transfer motion to images and animate characters.",
  },
  {
    icon: <FaRobot size={22} />,
    title: "Video Lipsync",
    new: true,
    desc: "Lip sync any video to any audio.",
  },
];

export default function ToolsGrid() {
  return (
    <div className="p-6">

      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-semibold">Generate</h2>
        <select className="bg-transparent outline-none">
          <option>Show all</option>
          <option>Popular</option>
          <option>New</option>
        </select>
      </div>

    
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {tools.map((tool, index) => (
          <motion.div
            key={index}
            className="flex items-start space-x-4 p-3 rounded-xl bg-white shadow-sm"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: index * 0.1 }}
            whileHover={{ scale: 1.05, boxShadow: "0px 8px 20px rgba(0,0,0,0.1)" }}
          >

            <motion.button
              className="p-4 bg-gray-50 rounded-full flex items-center justify-center"
              whileHover={{ rotate: 10, scale: 1.1 }}
              transition={{ type: "spring", stiffness: 200 }}
            >
              {tool.icon}
            </motion.button>

    
            <div className="flex justify-between items-start w-full">
              <div>
                <div className="flex items-center space-x-2">
                  <h3 className="font-semibold">{tool.title}</h3>
                  {tool.new && (
                    <span className="bg-blue-600 text-white text-xs px-2 py-0.5 rounded-full">
                      New
                    </span>
                  )}
                </div>
                <p className="text-gray-600 text-sm mt-1">{tool.desc}</p>
              </div>

              <motion.button
                className="ml-4 px-4 py-1 text-sm border border-gray-300 text-gray-700 rounded-full"
                whileHover={{
                  backgroundColor: "#f3f4f6",
                  scale: 1.05,
                }}
                whileTap={{ scale: 0.95 }}
              >
                Open
              </motion.button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
