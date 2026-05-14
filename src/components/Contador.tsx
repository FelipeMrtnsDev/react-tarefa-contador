import { useState } from 'react';

export default function Contador() {
  const [valor, setValor] = useState(0);

  return (
    <div style={{ textAlign: 'center', padding: '20px' }}>
      <h2>Contador</h2>
      <p style={{ fontSize: '24px' }}>{valor}</p>
      <button onClick={() => setValor(valor - 1)}>-</button>
      <button style={{ marginLeft: '10px' }} onClick={() => setValor(valor + 1)}>+</button>
    </div>
  );
}