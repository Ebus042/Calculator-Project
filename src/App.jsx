import { useState } from "react";
import "./App.css";
import HomePage from "./components/HomePage";
import Calculator from "./components/Calculator";

function App() {
  const [showCalculator, setShowCalculator] = useState(false);

  const handleButton = () => {
    setShowCalculator(true);
  };
  const returnButton = () => {
    setShowCalculator(false);
  };

  return (
    <>
      <div>
        {!showCalculator ? (
          <HomePage handleClick={handleButton} />
        ) : (
          <Calculator handleReturn={returnButton} />
        )}
      </div>
    </>
  );
}

export default App;
