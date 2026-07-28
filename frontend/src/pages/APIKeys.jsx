import { useState } from "react";
import API from "../services/api";

function APIKeys() {
  const [apiKey, setApiKey] = useState("");

  const generateKey = async () => {
    try {
      const response = await API.post("/api-keys/generate", {
        user_id: 1,
      });

      console.log("Response:", response.data);

      const key = response.data.api_key;

      console.log("Saving:", key);

      localStorage.setItem("apiKey", key);

      console.log(
        "Stored:",
        localStorage.getItem("apiKey")
      );

      setApiKey(key);

      alert("API Key saved successfully");
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div style={{ padding: 40, color: "white" }}>
      <h1>API Keys</h1>

      <button onClick={generateKey}>
        Generate API Key
      </button>

      <br />
      <br />

      <textarea
        rows={5}
        cols={80}
        value={apiKey}
        readOnly
      />
    </div>
  );
}

export default APIKeys;