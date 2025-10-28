import { useState } from "react";
import { Copy, Check } from "lucide-react";

function App() {
  const [length, setLength] = useState(12);
  const [includeUpper, setIncludeUpper] = useState(true);
  const [includeLower, setIncludeLower] = useState(true);
  const [includeNumbers, setIncludeNumbers] = useState(true);
  const [includeSymbols, setIncludeSymbols] = useState(false);
  const [password, setPassword] = useState("");
  const [copied, setCopied] = useState(false);

  const generatePassword = () => {
    let chars = "";
    if (includeUpper) chars += "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    if (includeLower) chars += "abcdefghijklmnopqrstuvwxyz";
    if (includeNumbers) chars += "0123456789";
    if (includeSymbols) chars += "!@#$%^&*()_+[]{}<>?/|";

    if (!chars) {
      setPassword("Select at least one option!");
      return;
    }

    let generated = "";
    for (let i = 0; i < length; i++) {
      generated += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    setPassword(generated);
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(password);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-900 text-white px-4">
      <div className="bg-gray-800 p-6 rounded-2xl shadow-xl w-full max-w-md">
        <h1 className="text-2xl font-bold text-center mb-6">🔐 Password Generator</h1>

        {/* Password Display */}
        <div className="flex items-center bg-gray-700 rounded-xl px-3 py-2 mb-4 justify-between">
          <span className="text-lg font-mono break-all">{password || "Your password will appear here"}</span>
          <button onClick={copyToClipboard} disabled={!password} className="ml-2 p-2 rounded-lg hover:bg-gray-600">
            {copied ? <Check className="text-green-400" /> : <Copy />}
          </button>
        </div>

        {/* Length */}
        <div className="mb-4">
          <label className="block text-sm mb-1">Password Length: {length}</label>
          <input
            type="range"
            min="4"
            max="30"
            value={length}
            onChange={(e) => setLength(e.target.value)}
            className="w-full accent-blue-500"
          />
        </div>

        {/* Options */}
        <div className="grid grid-cols-2 gap-3 mb-6">
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={includeUpper}
              onChange={() => setIncludeUpper(!includeUpper)}
            />
            Uppercase
          </label>

          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={includeLower}
              onChange={() => setIncludeLower(!includeLower)}
            />
            Lowercase
          </label>

          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={includeNumbers}
              onChange={() => setIncludeNumbers(!includeNumbers)}
            />
            Numbers
          </label>

          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={includeSymbols}
              onChange={() => setIncludeSymbols(!includeSymbols)}
            />
            Symbols
          </label>
        </div>

        {/* Generate Button */}
        <button
          onClick={generatePassword}
          className="w-full py-2 rounded-xl bg-blue-600 hover:bg-blue-700 transition font-semibold"
        >
          Generate Password
        </button>
      </div>
    </div>
  );
}

export default App;
