"use client";

import { useState } from "react";

export default function Page() {
  const [product, setProduct] = useState("");
  const [result, setResult] = useState("");

  const generateCampaign = () => {
    if (!product.trim()) {
      setResult("Please describe the product first.");
      return;
    }

    setResult(`
🔥 CAMPAIGN GENERATED

📸 Instagram Caption:
New drop alert 🚨 ${product} just landed.

🎵 TikTok Idea:
Show transformation wearing ${product}.

🏷️ Hashtags:
#streetwear #fashion #ootd #trend

🎯 Audience:
18-30 streetwear & fashion lovers

🧠 Tone:
Bold, modern, exclusive.
    `);
  };

  return (
    <main
      style={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        padding: "24px",
      }}
    >
      <div style={{ width: "100%", maxWidth: "600px" }}>
        <h1 style={{ fontSize: "40px", fontWeight: "bold" }}>
          Scuffers AI Builder
        </h1>

        <p style={{ opacity: 0.7, marginBottom: "20px" }}>
          Generate fashion marketing campaigns instantly.
        </p>

        <textarea
          value={product}
          onChange={(e) => setProduct(e.target.value)}
          placeholder="Describe the product..."
          style={{
            width: "100%",
            height: "140px",
            padding: "12px",
            fontSize: "16px",
            color: "black",
            borderRadius: "10px",
            marginBottom: "12px",
            backgroundColor: "white",
            border: "2px solid #ccc",
            pointerEvents: "auto",
          }}
        />

        <button
          onClick={generateCampaign}
          style={{
            background: "white",
            color: "black",
            padding: "12px 20px",
            borderRadius: "10px",
            fontWeight: "bold",
            cursor: "pointer",
          }}
        >
          Generate Campaign
        </button>

        {result && (
          <pre
            style={{
              marginTop: "20px",
              background: "#111",
              padding: "16px",
              borderRadius: "10px",
              whiteSpace: "pre-wrap",
            }}
          >
            {result}
          </pre>
        )}
      </div>
    </main>
  );
}