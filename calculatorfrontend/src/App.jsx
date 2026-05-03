import { useState } from "react";
import axios from "axios";

function App() {
  const [input, setInput] = useState("");
  const [result, setResult] = useState("");

  const calculate = async (operation) => {
    try {
      let payload;

      // 👉 For operations needing 2 numbers
      if (operation === "add" || operation === "min" || operation === "mul" || operation === "div" || operation === "pow") {
        const parts = input.split(" ");
        const a = Number(parts[0]);
        const b = Number(parts[1]);

        payload = { operation: operation, a: a, b: b };
      } 
      // 👉 For single number operations
      else {
        payload = { operation: operation, value: Number(input) };
      }

      const response = await axios.post("http://localhost:8080/api/calc", payload);
      setResult(response.data);

    } catch (error) {
      setResult("Error");
    }
  };

  return (
    <div className="flex justify-center items-center h-screen bg-gray-900">
      <div className="bg-gray-800 p-6 rounded w-80">

        {/* Display */}
        <div className="bg-black text-white p-4 mb-4 text-right">
          <p>{input}</p>
          <h2>{result}</h2>
        </div>

        {/* Input */}
        <input
          type="text"
          placeholder="Enter (5 10 or 30)"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          className="w-full p-2 mb-4 bg-gray-700 text-white"
        />

        {/* Buttons */}
        <div className="grid grid-cols-4 gap-2 text-white">

          <button className="border border-white p-3" onClick={() => calculate("add")}>+</button>
          <button className="border border-white p-3" onClick={() => calculate("min")}>-</button>
          <button className="border border-white p-3" onClick={() => calculate("mul")}>*</button>
          <button className="border border-white p-3" onClick={() => calculate("div")}>/</button>

          <button className="border border-white p-3" onClick={() => calculate("sin")}>sin</button>
          <button className="border border-white p-3" onClick={() => calculate("cos")}>cos</button>
          <button className="border border-white p-3" onClick={() => calculate("tan")}>tan</button>
          <button className="border border-white p-3" onClick={() => calculate("sqrt")}>√</button>

          <button className="border border-white p-3" onClick={() => calculate("pow")}>xʸ</button>
          <button className="border border-white p-3" onClick={() => setInput("")}>C</button>

        </div>

      </div>
    </div>
  );
}

export default App;