import { useState, useCallback } from "react";

const AdvancedCounter = () => {
  const [count, setCount] = useState(0);
  const [step, setStep] = useState(1);
  const [history, setHistory] = useState([0]);

  // Fungsi untuk menambah nilai counter
  const increment = useCallback(() => {
    setCount(prevCount => {
      const newCount = prevCount + step;
      setHistory(prevHistory => [...prevHistory, newCount]);
      return newCount;
    });
  }, [step]);

  // Fungsi untuk mengurangi nilai counter
  const decrement = useCallback(() => {
    setCount(prevCount => {
      const newCount = prevCount - step;
      setHistory(prevHistory => [...prevHistory, newCount]);
      return newCount;
    });
  }, [step]);

  // Fungsi untuk mereset counter
  const reset = useCallback(() => {
    setCount(0);
    setHistory([0]);
  }, []);

  // Fungsi untuk kembali ke nilai sebelumnya
  const undo = useCallback(() => {
    if (history.length > 1) {
      const newHistory = history.slice(0, -1);
      setHistory(newHistory);
      setCount(newHistory[newHistory.length - 1]);
    }
  }, [history]);

  return (
    <div className="flex flex-col items-center space-y-4 p-6 border-2 border-gray-300 rounded-lg max-w-md mx-auto">
      <h2 className="text-2xl font-bold">Advanced Counter</h2>
      
      <div className="text-3xl font-bold my-4">{count}</div>
      
      <div className="flex items-center space-x-4">
        <label className="font-medium">Step:</label>
        <input
          type="number"
          min="1"
          value={step}
          onChange={(e) => setStep(Number(e.target.value))}
          className="border-2 border-gray-300 rounded px-2 py-1 w-16"
        />
      </div>
      
      <div className="flex space-x-2">
        <button
          className="px-4 py-2 bg-red-500 text-white rounded-md font-medium hover:bg-red-600 transition-colors"
          onClick={decrement}
        >
          Decrement
        </button>
        <button
          className="px-4 py-2 bg-blue-500 text-white rounded-md font-medium hover:bg-blue-600 transition-colors"
          onClick={increment}
        >
          Increment
        </button>
        <button
          className="px-4 py-2 bg-gray-500 text-white rounded-md font-medium hover:bg-gray-600 transition-colors"
          onClick={reset}
        >
          Reset
        </button>
      </div>
      
      <button
        className={`px-4 py-2 rounded-md font-medium transition-colors ${
          history.length > 1 
            ? "bg-purple-500 text-white hover:bg-purple-600" 
            : "bg-gray-300 text-gray-500 cursor-not-allowed"
        }`}
        onClick={undo}
        disabled={history.length <= 1}
      >
        Undo
      </button>
      
      <div className="mt-4">
        <h3 className="font-bold mb-2">History:</h3>
        <div className="flex flex-wrap gap-2 justify-center max-h-24 overflow-y-auto">
          {history.map((value, index) => (
            <span 
              key={index} 
              className={`px-2 py-1 rounded text-sm ${
                value === count 
                  ? "bg-yellow-400 text-black" 
                  : "bg-gray-200 text-gray-700"
              }`}
            >
              {value}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AdvancedCounter;