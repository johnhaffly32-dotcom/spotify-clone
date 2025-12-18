import React, { useState } from "react";
import { Play, Plus, Music } from "lucide-react";

// Spotify‑style UI (legal)
// • Dark theme
// • Sidebar navigation
// • YouTube link pasting & playback via embed (NO downloading)

export default function SpotifyStyleMusicApp() {
  const [links, setLinks] = useState([]);
  const [input, setInput] = useState("");
  const [current, setCurrent] = useState(null);

  const addLink = () => {
    if (!input.includes("youtube")) return;
    setLinks([...links, input]);
    setInput("");
  };

  return (
    <div className="flex h-screen bg-black text-white font-sans">
      {/* Sidebar */}
      <aside className="w-60 bg-zinc-900 p-5 flex flex-col gap-6">
        <h1 className="text-xl font-bold">Spotify</h1>
        <nav className="flex flex-col gap-3 text-zinc-400">
          <span className="text-white">Home</span>
          <span>Search</span>
          <span>Your Library</span>
        </nav>
        <div className="mt-auto text-sm text-zinc-500">Premium</div>
      </aside>

      {/* Main */}
      <main className="flex-1 flex flex-col">
        {/* Top Bar */}
        <header className="p-4 bg-zinc-950 flex items-center gap-2">
          <input
            className="flex-1 p-2 rounded bg-zinc-800 text-white"
            placeholder="Paste YouTube link"
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
          <button
            className="bg-green-500 text-black px-4 py-2 rounded-full flex items-center gap-1"
            onClick={addLink}
          >
            <Plus size={16} /> Add
          </button>
        </header>

        {/* Content */}
        <div className="p-6 grid grid-cols-5 gap-6 overflow-y-auto">
          {links.map((link, i) => (
            <div
              key={i}
              onClick={() => setCurrent(link)}
              className="bg-zinc-900 p-4 rounded-xl hover:bg-zinc-800 cursor-pointer"
            >
              <div className="h-32 bg-zinc-700 rounded mb-3 flex items-center justify-center">
                <Music />
              </div>
              <p className="font-semibold">YouTube Track</p>
              <p className="text-sm text-zinc-400">Imported</p>
            </div>
          ))}
        </div>

        {/* Player */}
        {current && (
          <footer className="h-24 bg-zinc-950 border-t border-zinc-800 p-2">
            <iframe
              className="w-full h-full rounded"
              src={`https://www.youtube.com/embed/${extractYouTubeId(current)}`}
              allow="autoplay; encrypted-media"
            />
          </footer>
        )}
      </main>
    </div>
  );
}

function extractYouTubeId(url) {
  const match = url.match(/v=([^&]+)/);
  return match ? match[1] : "";
}
