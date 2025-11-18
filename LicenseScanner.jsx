import { useEffect, useRef, useState } from "react";
import { BrowserMultiFormatReader } from "@zxing/browser";
import { parseAAMVA } from "../utils/parseAAMVA";

export default function LicenseScanner() {
  const videoRef = useRef(null);
  const [parsedData, setParsedData] = useState(null);

  useEffect(() => {
    const codeReader = new BrowserMultiFormatReader();
    codeReader.decodeFromVideoDevice(null, videoRef.current, (result, err) => {
      if (result) {
        const raw = result.getText();
        const parsed = parseAAMVA(raw);
        setParsedData(parsed);
      }
    });

    return () => codeReader.reset();
  }, []);

  const exportJSON = () => {
    const blob = new Blob([JSON.stringify(parsedData, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "license-data.json";
    a.click();
  };

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <h2 className="text-2xl font-bold mb-4">Driver License Scanner</h2>
      <video ref={videoRef} className="w-full rounded shadow" />
      {parsedData && (
        <div className="mt-6 bg-gray-100 p-4 rounded shadow">
          <h3 className="text-lg font-semibold mb-2">Extracted Data</h3>
          <pre className="text-sm">{JSON.stringify(parsedData, null, 2)}</pre>
          <button
            onClick={exportJSON}
            className="mt-4 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
          >
            Export as JSON
          </button>
        </div>
      )}
    </div>
  );
}