import { useState } from "react";
import api from "../services/api";

function Calculator({ fetchHistory }) {
  const [num1, setNum1] = useState("");
  const [num2, setNum2] = useState("");
  const [operation, setOperation] = useState("+");

  const handleCalculate = async () => {
    if (num1 === "" || num2 === "") {
      return alert("Enter numbers");
    }

    try {
      await api.post("/calculations", {
        num1: Number(num1),
        num2: Number(num2),
        operation,
      });

      fetchHistory();

      setNum1("");
      setNum2("");
    } catch (error) {
      alert(error.response?.data?.message);
    }
  };

  return (
    <div className="border p-4 rounded mb-4">
      <h3 className="text-xl mb-3">
        Calculator
      </h3>

      <input
        type="number"
        placeholder="Number 1"
        value={num1}
        onChange={(e) => setNum1(e.target.value)}
        className="border p-2 w-full mb-2"
      />

      <input
        type="number"
        placeholder="Number 2"
        value={num2}
        onChange={(e) => setNum2(e.target.value)}
        className="border p-2 w-full mb-2"
      />

      <select
        value={operation}
        onChange={(e) =>
          setOperation(e.target.value)
        }
        className="border p-2 w-full mb-2"
      >
        <option value="+">+</option>
        <option value="-">-</option>
        <option value="*">*</option>
        <option value="/">/</option>
      </select>

      <button
        onClick={handleCalculate}
        className="bg-blue-500 text-white p-2 w-full"
      >
        Calculate
      </button>
    </div>
  );
}

export default Calculator;