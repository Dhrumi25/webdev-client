"use client";
import { useState } from "react";
import * as client from "./client";

export default function Connection() {
  const [status, setStatus] = useState<{ connected?: boolean; state?: string; database?: string } | null>(null);

  const readStatus = async () => {
    setStatus(await client.fetchConnectionStatus());
  };

  return (
    <div id="wd-lab6-connection">
      <h3>MongoDB connection</h3>
      <p>
        Students set <code>DATABASE_CONNECTION_STRING</code> on Express. This
        demo checks the server's database connection status.
      </p>
      <button
        type="button"
        id="wd-read-connection-status"
        className="rounded bg-blue-600 px-3 py-1.5 text-sm font-medium text-white"
        onClick={readStatus}
      >
        Read connection status
      </button>
      {status && (
        <p id="wd-connection-status">
          {status.connected ? "Connected" : "Not connected"} to{" "}
          {status.database} ({status.state})
        </p>
      )}
    </div>
  );
}