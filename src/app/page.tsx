"use client";
import { useState } from "react";

export default function TranslationEditorPage() {
  const [originalText, setOriginalText] = useState("");
  const [targetLanguage, setTargetLanguage] = useState("Spanish");
  const [context, setContext] = useState("");
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);

  const handleGenerate = async () => {
    if (!originalText.trim()) return;
    setLoading(true);
    const res = await fetch("/api/generate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ originalText, targetLanguage, context }),
    });
    const data = await res.json();
    setOutput(data.result || data.error);
    setLoading(false);
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-800 via-slate-950 to-black text-white p-4 md:p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-slate-300 mb-2">AI Translation Editor</h1>
        <p className="text-slate-400 mb-8">Accurate translations with cultural nuance and refinement</p>
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          <div className="bg-slate-900/60 border border-slate-500/20 rounded-2xl p-6 space-y-4">
            <div>
              <label className="block text-sm text-slate-300 mb-1">Original Text *</label>
              <textarea value={originalText} onChange={e => setOriginalText(e.target.value)} rows={6}
                placeholder="Enter text to translate..."
                className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-2 text-white placeholder-slate-500 focus:outline-none focus:border-slate-500 resize-none" />
            </div>
            <div>
              <label className="block text-sm text-slate-300 mb-1">Target Language</label>
              <select value={targetLanguage} onChange={e => setTargetLanguage(e.target.value)}
                className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-slate-500">
                {["Spanish","French","German","Italian","Portuguese","Japanese","Chinese","Korean","Arabic","Russian","Hindi","Dutch","Swedish","Polish","Turkish"].map(l => <option key={l}>{l}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm text-slate-300 mb-1">Context</label>
              <input value={context} onChange={e => setContext(e.target.value)} placeholder="Business, literary, casual..."
                className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-2 text-white placeholder-slate-500 focus:outline-none focus:border-slate-500" />
            </div>
            <button onClick={handleGenerate} disabled={loading}
              className="w-full bg-slate-600 hover:bg-slate-500 disabled:bg-slate-800 text-white font-semibold py-3 rounded-xl transition-colors">
              {loading ? "Translating..." : "Translate & Edit"}
            </button>
          </div>
          <div className="bg-slate-900/60 border border-slate-500/20 rounded-2xl p-6">
            <h2 className="text-lg font-semibold text-slate-300 mb-4">Translation</h2>
            {output ? (
              <pre className="text-slate-200 text-sm whitespace-pre-wrap font-sans leading-relaxed max-h-[600px] overflow-y-auto">{output}</pre>
            ) : (
              <div className="text-slate-500 flex items-center justify-center h-64">Translation will appear here...</div>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
