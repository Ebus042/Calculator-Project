import { motion } from "framer-motion";
import { useState } from "react";

const HomePage = ({ handleClick }) => {
  const [loading, setLoading] = useState(false);

  function handleButtonClick() {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      handleClick();
    }, 1000);
  }
  return (
    <div className="w-52 font-poppins mx-auto my-20 overflow-hidden">
      <motion.div
        initial={{ x: -200, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 1, ease: "easeOut" }}
      >
        <h1 className="text-4xl text-gray-700 leading-loose">
          Welcome to NEA-DEV
        </h1>
      </motion.div>
      <motion.div
        initial={{ x: 200, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 1, ease: "easeOut" }}
        className="my-10"
      >
        <span className="text-2xl font-semibold text-gray-500">
          Smart Calculator
        </span>
      </motion.div>

      <motion.button
        initial={{ y: 200, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        disabled={loading}
        transition={{ duration: 1, ease: "easeOut" }}
        className={`py-2 px-4 rounded-md shadow-md text-white text-lg 
          ${loading ? "bg-red-800 cursor-not-allowed" : "animate-blink"}
        `}
        onClick={handleButtonClick}
      >
        {loading ? (
          <span className="flex items-center gap-2">
            <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
            Loading...
          </span>
        ) : (
          "Click Here to Use"
        )}
      </motion.button>
    </div>
  );
};

export default HomePage;
