import { motion } from "framer-motion";
import { Instagram } from "lucide-react";

export default function App() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center text-center p-6 bg-gradient-to-br from-pink-100 via-white to-purple-100">
      <motion.h1 
        className="text-4xl font-bold text-pink-600 mb-4"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        Nailvervestudio 💅
      </motion.h1>
      <p className="text-lg max-w-xl mb-6">
        Nail Extensions (Gel & Acrylic) · Permanent & Temporary · Customized Nail Art ·
        Press On Nails
      </p>
      <a href="https://www.instagram.com/nailvervestudio?igsh=MWgwY3N1NWppc2pnbw" 
         target="_blank" 
         rel="noopener noreferrer"
         className="flex items-center gap-2 bg-pink-500 text-white px-4 py-2 rounded-full shadow-lg hover:bg-pink-600 transition">
        <Instagram className="w-5 h-5"/> Follow us on Instagram
      </a>
      <p className="mt-6 text-gray-700">
        📧 kaur019palak@gmail.com | 📞 8360680175
      </p>
    </div>
  );
}
