import React, { useState } from 'react';

function App() {
  const [inputText, setInputText] = useState('');

  const handleAnalyze = () => {
    alert(`Analisar: ${inputText}`);
  };

  const handleGenerate = () => {
    alert(`Gerar: ${inputText}`);
  };

  return (
    <div className="app-container">
      <div className="card">
        <h1>Ferramenta de URL / Prompt</h1>
        <label htmlFor="user-input">URL ou prompt</label>
        <textarea
          id="user-input"
          className="input-area"
          value={inputText}
          onChange={(event) => setInputText(event.target.value)}
          placeholder="Cole a URL ou digite seu prompt aqui..."
          rows={5}
        />
        <div className="button-row">
          <button type="button" className="primary-button" onClick={handleAnalyze}>
            Analisar
          </button>
          <button type="button" className="secondary-button" onClick={handleGenerate}>
            Gerar
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;
