import React, { useState, useEffect } from "react";
import axios from "axios";

const App = () => {
  const [prompt, SetPrompt] = useState("");
  const [colors, SetColors] = useState([]);
  const [loading, SetLoading] = useState(false);
  const [count, SetCount] = useState(5); // Number of colors (default 5)
  const [mood, SetMood] = useState("calm"); // Default mood
  const [savedPalettes, SetSavedPalettes] = useState([]);

  // Load saved palettes from localStorage on mount
  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("palettes")) || [];
    SetSavedPalettes(stored);
  }, []);

  const handleGenerate = async () => {
    SetLoading(true);
    SetColors([]);

    try {
      const response = await axios.post(
        "https://openrouter.ai/api/v1/chat/completions",
        {
          model: "openai/gpt-3.5-turbo",
          messages: [
            {
              role: "user",
              content: `Give me ${count} hex colors for ${prompt} mood: ${mood}`,
            },
          ],
        },
        {
          headers: {
            Authorization: `Bearer ${import.meta.env.VITE_OPENAI_API_KEY}`,
            "Content-Type": "application/json",
          },
        }
      );

      const resultText = response.data.choices[0].message.content;
      const hexMatches = resultText.match(/#[A-Fa-f0-9]{6}/g);

      if (hexMatches) {
        SetColors(hexMatches);
      }
    } catch (error) {
      console.error("Error:", error);
      SetColors(["#f87171", "#34D399", "#60A5FA"]); // fallback
    } finally {
      SetLoading(false);
    
    }
  };

  // Copy hex to clipboard
  const handleCopy = (color) => {
    navigator.clipboard.writeText(color);
    alert(`${color} copied to clipboard!`);
  };

  // Save current palette to localStorage
  const handleSavePalette = () => {
    if (colors.length === 0) return;
    const newPalette = { colors, prompt, mood, date: new Date().toLocaleString() };
    const updated = [...savedPalettes, newPalette];
    SetSavedPalettes(updated);
    localStorage.setItem("palettes", JSON.stringify(updated));
  };

  return (
    <div className="bg-[#1E1B4B] min-h-screen text-white flex flex-col items-center justify-center px-4 py-10">
      <h1 className="text-4xl font-bold mb-6 text-center">🎨 AI Palette Wizard</h1>

      {/* Inputs */}
      <div className="flex flex-col sm:flex-row gap-4 mb-6 w-full max-w-lg">
        <input
          type="text"
          className="flex-1 border p-3 rounded bg-[#2A265F] text-white "
          placeholder="Enter brand / theme (e.g. Sunset, Ocean)"
          value={prompt}
          onChange={(e) => SetPrompt(e.target.value)}
        />

        <select
          className="p-3 rounded bg-[#2A265F] text-white"
          value={mood}
          onChange={(e) => SetMood(e.target.value)}
        >
          <option value="calm">Calm</option>
          <option value="neon">Neon</option>
          <option value="vintage">Vintage</option>
          <option value="dark">Dark</option>
          <option value="pastel">Pastel</option>
        </select>

        <input
          type="number"
          min="3"
          max="7"
          value={count}
          onChange={(e) => SetCount(e.target.value)}
          className="w-20 border p-3 rounded bg-[#2A265F] text-white"
        />
      </div>

      {/* Generate Button */}
      <button
        className="bg-[#10B981] text-white px-6 py-2 rounded hover:bg-[#059669] disabled:opacity-50"
        disabled={loading}
        onClick={handleGenerate}
      >
        {loading ? "Generating..." : "Generate Palette"}
      </button>

      {/* Palette Display */}
      {colors.length > 0 && (
        <>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4 mt-10">
            {colors.map((color, idx) => (
              <div key={idx} className="flex flex-col items-center">
                <div
                  className="w-20 h-20 rounded shadow-lg"
                  style={{ backgroundColor: color }}
                ></div>
                <span className="mt-3">{color}</span>
                <button
                  className="mt-2 text-xs bg-[#4F46E5] px-2 py-1 rounded hover:bg-[#4338CA]"
                  onClick={() => handleCopy(color)}
                >
                  Copy Hex
                </button>
              </div>
            ))}
          </div>

          {/* Palette Preview */}
          <div className="mt-8 flex gap-6">
            <div className="p-6 rounded-xl shadow-lg" style={{ background: "#fff", color: "#000" }}>
              <h3 className="font-bold mb-2">Light Preview</h3>
              <div className="flex gap-2">
                {colors.map((c, i) => (
                  <div key={i} className="w-8 h-8 rounded" style={{ backgroundColor: c }}></div>
                ))}
              </div>
            </div>
            <div className="p-6 rounded-xl shadow-lg" style={{ background: "#000", color: "#fff" }}>
              <h3 className="font-bold mb-2">Dark Preview</h3>
              <div className="flex gap-2">
                {colors.map((c, i) => (
                  <div key={i} className="w-8 h-8 rounded" style={{ backgroundColor: c }}></div>
                ))}
              </div>
            </div>
          </div>

          {/* Save Palette */}
          <button
            className="mt-6 bg-[#F59E0B] text-white px-6 py-2 rounded hover:bg-[#D97706]"
            onClick={handleSavePalette}
          >
            Save Palette
          </button>
        </>
      )}

      {/* Saved Palettes */}
      {savedPalettes.length > 0 && (
        <div className="mt-12 w-full max-w-2xl">
          <h2 className="text-2xl font-bold mb-4">💾 Saved Palettes</h2>
          <div className="grid sm:grid-cols-2 gap-6">
            {savedPalettes.map((p, idx) => (
              <div key={idx} className="p-4 rounded-lg bg-[#2A265F] shadow-lg">
                <p className="text-sm mb-2">{p.prompt} ({p.mood})</p>
                <div className="flex gap-2 mb-2">
                  {p.colors.map((c, i) => (
                    <div key={i} className="w-8 h-8 rounded" style={{ backgroundColor: c }}></div>
                  ))}
                </div>
                <p className="text-xs text-gray-300">Saved on {p.date}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default App;
