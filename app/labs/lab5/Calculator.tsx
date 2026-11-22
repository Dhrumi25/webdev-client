"use client";
import { useState } from "react";

export default function Calculator() {
  const [a, setA] = useState("3");
  const [b, setB] = useState("5");
  const [operation, setOperation] = useState("add");
  const [result, setResult] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);

  const calculate = async () => {
    try {
      const response = await fetch(
        `/api/lab5/calculator?a=${a}&b=${b}&operation=${operation}`,
      );
      const data = await response.json();
      if (!response.ok) {
        setError(data.error);
        setResult(null);
        return;
      }
      setResult(data.result);
      setError(null);
    } catch {
      setError("Request failed");
    }
  };

  const symbol =
    operation === "add"
      ? "+"
      : operation === "subtract"
        ? "-"
        : operation === "multiply"
          ? "×"
          : "÷";

  return (
    <div id="wd-calculator">
      <h3>Calculator (Next.js Web API)</h3>
      <label>
        A:{" "}
        <input
          id="wd-calculator-a"
          className="me-2 rounded border border-neutral-300 px-2 py-1"
          value={a}
          onChange={(e) => setA(e.target.value)}
        />
      </label>
      <label>
        B:{" "}
        <input
          id="wd-calculator-b"
          className="me-2 rounded border border-neutral-300 px-2 py-1"
          value={b}
          onChange={(e) => setB(e.target.value)}
        />
      </label>
      <label>
        Operation:{" "}
        <select
          id="wd-calculator-operation"
          className="me-2 rounded border border-neutral-300 px-2 py-1"
          value={operation}
          onChange={(e) => setOperation(e.target.value)}
        >
          <option value="add">Add</option>
          <option value="subtract">Subtract</option>
          <option value="multiply">Multiply</option>
          <option value="divide">Divide</option>
        </select>
      </label>
      <button
        type="button"
        id="wd-calculator-calculate"
        className="rounded bg-blue-600 px-3 py-1.5 text-sm font-medium text-white"
        onClick={calculate}
      >
        Calculate
      </button>
      <p>
        {error ? (
          <span id="wd-calculator-error" className="text-red-600">{error}</span>
        ) : result !== null ? (
          <span id="wd-calculator-result">
            {a} {symbol} {b} = {result}
          </span>
        ) : null}
      </p>
    </div>
  );
}