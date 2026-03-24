"use client";

import { useState } from "react";

export default function Home() {
  const [result, setResult] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const testConnection = async () => {
    setLoading(true);
    const res = await fetch("/api/db-test");
    const data = await res.json();
    setResult(data);
    setLoading(false);
  };

  return (
    <main className="p-10">
      <h1 className="text-2xl font-bold mb-4">PostgreSQL Connection Test</h1>
      <button
        onClick={testConnection}
        className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
      >
        {loading ? "Testing..." : "Test Connection"}
      </button>

      {result && (
        <pre className="mt-6 bg-gray-100 p-4 rounded text-sm">
          {JSON.stringify(result, null, 2)}
        </pre>
      )}
    </main>
  );
}