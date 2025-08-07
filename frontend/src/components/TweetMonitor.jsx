// src/components/TweetMonitor.js
import { useState } from "react";

export default function TweetMonitor() {
  const [url, setUrl] = useState("");
  const [data, setData] = useState(null);

  const fetchTweetStats = async () => {
    const res = await fetch(
      `/api/monitor-tweet?url=${encodeURIComponent(url)}`
    );
    const json = await res.json();
    setData(json.record);
  };

  return (
    <div>
      <h2>Tweet Monitor</h2>
      <input
        type="text"
        value={url}
        onChange={(e) => setUrl(e.target.value)}
        placeholder="Paste tweet URL"
        style={{ width: "300px", padding: "8px" }}
      />
      <button onClick={fetchTweetStats}>Monitor</button>

      {data && <pre>{JSON.stringify(data, null, 2)}</pre>}
    </div>
  );
}
