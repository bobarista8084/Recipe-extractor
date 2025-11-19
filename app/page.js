
'use client';
import { useState } from 'react';

export default function Home() {
  const [url, setUrl] = useState('');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const extract = async () => {
    setLoading(true);
    setResult(null);
    const res = await fetch('/api/extract?url=' + encodeURIComponent(url));
    const data = await res.json();
    setResult(data);
    setLoading(false);
  };

  return (
    <div style={{ padding: 40, fontFamily: 'sans-serif' }}>
      <h1>Recipe Extractor</h1>
      <input 
        placeholder="Paste Instagram or TikTok link"
        value={url}
        onChange={e=>setUrl(e.target.value)}
        style={{ width: '100%', padding: 10, fontSize: 18 }}
      />
      <button onClick={extract} style={{ marginTop: 20, padding: 10, fontSize: 18 }}>
        Extract Recipe
      </button>

      {loading && <p>Loading…</p>}

      {result && (
        <div style={{ marginTop: 30 }}>
          <h2>{result.title || 'No title found'}</h2>
          <pre>{JSON.stringify(result, null, 2)}</pre>
        </div>
      )}
    </div>
  );
}
