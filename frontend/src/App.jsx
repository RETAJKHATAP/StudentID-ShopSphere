import { useEffect, useState } from 'react';

// رابط الـ backend - بييجي من environment variable وقت الـ build على Vercel
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

function App() {
  const [health, setHealth] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch(`${API_URL}/health`)
      .then((res) => res.json())
      .then(setHealth)
      .catch((err) => setError(err.message));
  }, []);

  return (
    <div style={{ fontFamily: 'sans-serif', padding: '2rem', maxWidth: 600, margin: '0 auto' }}>
      <h1>ShopSphere</h1>
      <p>Frontend شغال ✅</p>

      <h2>حالة الـ Backend</h2>
      {error && <p style={{ color: 'red' }}>خطأ في الاتصال بالـ backend: {error}</p>}
      {!error && !health && <p>جاري التحقق...</p>}
      {health && (
        <pre style={{ background: '#f4f4f4', padding: '1rem', borderRadius: 8 }}>
          {JSON.stringify(health, null, 2)}
        </pre>
      )}
    </div>
  );
}

export default App;
