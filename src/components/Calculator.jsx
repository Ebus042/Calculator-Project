import { useState } from "react";
import { motion } from "framer-motion";

const Calculator = ({ handleReturn }) => {
  const classes =
    "font-poppins font-bold text-4xl break-all bg-gradient-to-tr from-blue-400 via-blue-900 to-purple-300 bg-clip-text text-transparent";

  const buttonClasses =
    "bg-gradient-to-l from-red-500 via-pink-400 to-yellow-700 font-poppins text-white px-2 rounded-md shadow-md text-whitehover:bg-gradient-to-l hover:from-red-950 hover:to-pink-800 hover:opacity-80 transition-all duration-500 ease-in-out py-1";

  const [value, setValue] = useState("");
  const buttons = [
    "7",
    "8",
    "9",
    "/",
    "4",
    "5",
    "6",
    "*",
    "1",
    "2",
    "3",
    "-",
    "0",
    "00",
    ".",
    "+",
    "Del",
    "C",
    "=",
  ];

  function handleClick(btn) {
    if (btn === "=") {
      try {
        const result = eval(value);
        setValue(parseFloat(result.toFixed(5)).toString());
      } catch {
        setValue("");
      }
    } else if (btn === "Del") {
      setValue(value.slice(0, -1));
    } else if (btn === "C") {
      setValue("");
    } else if (
      (btn === "0" || btn === "00") &&
      (value === "" || value === "0")
    ) {
      return; // do nothing
    } else if (btn === "." && (value === "" || value.endsWith("."))) {
      return; // prevent starting with '.' or double dots
    } else {
      setValue(value + btn);
    }
  }

  return (
    <div>
      <motion.button
        initial={{ y: -200, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1, ease: "easeOut" }}
        className={buttonClasses}
        onClick={() => handleReturn()}
      >
        Back to Homepage
      </motion.button>

      <div className="flex justify-center items-center flex-col">
        <div className="my-8">
          <h2 className={classes}>NEA-DEV</h2>
          <span className={classes}>Calculator</span>
        </div>
        <motion.div
          initial={{ y: 200, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="bg-gradient-to-t from-pink-300 via-red-400 to-pink-500 p-8 rounded-lg shadow-lg"
        >
          <div className="w-80 bg-slate-300 p-4 mb-4 rounded overflow-x-auto whitespace-nowrap shadow text-2xl text-right">
            {value || "0"}
          </div>

          <div className="grid grid-cols-4 gap-4">
            {buttons.map((btn, i) => (
              <button
                onClick={() => handleClick(btn)}
                className={`p-4 rounded text-2xl font-bold
              ${
                ["/", "*", "-", "+", "="].includes(btn)
                  ? "bg-blue-500 text-white hover:bg-blue-600"
                  : "bg-gray-200 hover:bg-gray-300"
              } ${
                  ["Del", "C"].includes(btn)
                    ? "bg-red-500 text-white p-4 hover:bg-red-700"
                    : ""
                }
              } ${["="].includes(btn) ? "col-span-2 p-2" : ""}
            `}
                key={i}
              >
                {btn}
              </button>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Calculator;
