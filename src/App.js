import React, { useState } from 'react';

function App() {
  const [claimed, setClaimed] = useState(false);

  const handleClaim = () => {
    setClaimed(true);
    alert("You claimed 10 test coins!");
  };

  return (
    <div style={{ textAlign: 'center', marginTop: '50px' }}>
      <h1>🚰 Faucet Demo</h1>
      <p>Claim free coins every 24 hours.</p>
      <button 
        onClick={handleClaim} 
        disabled={claimed}
        style={{ padding: '10px 20px', fontSize: '16px' }}
      >
        {claimed ? "Already Claimed" : "Claim 10 Coins"}
      </button>
    </div>
  );
}

export default App;
