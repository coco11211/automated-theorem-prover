import React, { useState } from 'react';
import './App.css';
import { ProofResult } from '../core/types';

const { ipcRenderer } = window.require('electron');

interface SavedState {
  premises: string[];
  conclusion: string;
  mode: 'prove' | 'tautology' | 'satisfiability';
}

const App: React.FC = () => {
  const [premises, setPremises] = useState<string[]>(['']);
  const [conclusion, setConclusion] = useState<string>('');
  const [mode, setMode] = useState<'prove' | 'tautology' | 'satisfiability'>('prove');
  const [result, setResult] = useState<ProofResult | null>(null);
  const [satResult, setSatResult] = useState<{ satisfiable: boolean; message: string } | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const addPremise = () => {
    setPremises([...premises, '']);
  };

  const removePremise = (index: number) => {
    if (premises.length > 1) {
      setPremises(premises.filter((_, i) => i !== index));
    }
  };

  const updatePremise = (index: number, value: string) => {
    const newPremises = [...premises];
    newPremises[index] = value;
    setPremises(newPremises);
  };

  const handleProve = async () => {
    setIsLoading(true);
    setResult(null);
    setSatResult(null);

    try {
      const filteredPremises = premises.filter(p => p.trim() !== '');

      if (mode === 'prove') {
        if (filteredPremises.length === 0 || conclusion.trim() === '') {
          alert('Please enter at least one premise and a conclusion');
          setIsLoading(false);
          return;
        }

        const proofResult: ProofResult = await ipcRenderer.invoke('prove-theorem', filteredPremises, conclusion);
        setResult(proofResult);
      } else if (mode === 'tautology') {
        if (conclusion.trim() === '') {
          alert('Please enter a formula to check');
          setIsLoading(false);
          return;
        }

        const tautologyResult: ProofResult = await ipcRenderer.invoke('check-tautology', conclusion);
        setResult(tautologyResult);
      } else if (mode === 'satisfiability') {
        if (conclusion.trim() === '') {
          alert('Please enter a formula to check');
          setIsLoading(false);
          return;
        }

        const satisfiabilityResult = await ipcRenderer.invoke('check-satisfiability', conclusion);
        setSatResult(satisfiabilityResult);
      }
    } catch (error) {
      alert(`Error: ${error}`);
    }

    setIsLoading(false);
  };

  const handleSave = async () => {
    const state: SavedState = {
      premises: premises.filter(p => p.trim() !== ''),
      conclusion,
      mode
    };

    const saveResult = await ipcRenderer.invoke('save-file', JSON.stringify(state, null, 2));

    if (saveResult.success) {
      alert('File saved successfully!');
    } else if (saveResult.error) {
      alert(`Error saving file: ${saveResult.error}`);
    }
  };

  const handleOpen = async () => {
    const openResult = await ipcRenderer.invoke('open-file');

    if (openResult.success) {
      try {
        const state: SavedState = JSON.parse(openResult.content);
        setPremises(state.premises.length > 0 ? state.premises : ['']);
        setConclusion(state.conclusion || '');
        setMode(state.mode || 'prove');
        setResult(null);
        setSatResult(null);
      } catch (error) {
        alert('Error parsing file: Invalid format');
      }
    } else if (openResult.error) {
      alert(`Error opening file: ${openResult.error}`);
    }
  };

  const handleClear = () => {
    setPremises(['']);
    setConclusion('');
    setResult(null);
    setSatResult(null);
  };

  return (
    <div className="app">
      <header className="header">
        <div className="header-content">
          <h1>⚡ Automated Theorem Prover</h1>
          <p className="subtitle">Resolution-based propositional logic prover for Windows 11</p>
        </div>
      </header>

      <div className="main-content">
        <div className="input-section">
          <div className="mode-selector">
            <button
              className={`mode-button ${mode === 'prove' ? 'active' : ''}`}
              onClick={() => setMode('prove')}
            >
              Prove Theorem
            </button>
            <button
              className={`mode-button ${mode === 'tautology' ? 'active' : ''}`}
              onClick={() => setMode('tautology')}
            >
              Check Tautology
            </button>
            <button
              className={`mode-button ${mode === 'satisfiability' ? 'active' : ''}`}
              onClick={() => setMode('satisfiability')}
            >
              Check Satisfiability
            </button>
          </div>

          <div className="toolbar">
            <button className="toolbar-button" onClick={handleOpen}>📂 Open</button>
            <button className="toolbar-button" onClick={handleSave}>💾 Save</button>
            <button className="toolbar-button" onClick={handleClear}>🗑️ Clear</button>
          </div>

          {mode === 'prove' && (
            <div className="premises-section">
              <div className="section-header">
                <h2>Premises</h2>
                <button className="add-button" onClick={addPremise}>+ Add Premise</button>
              </div>

              {premises.map((premise, index) => (
                <div key={index} className="premise-input-group">
                  <span className="premise-label">P{index + 1}:</span>
                  <input
                    type="text"
                    className="premise-input"
                    value={premise}
                    onChange={(e) => updatePremise(index, e.target.value)}
                    placeholder="e.g., A & B, A => B, !A | B"
                  />
                  {premises.length > 1 && (
                    <button
                      className="remove-button"
                      onClick={() => removePremise(index)}
                    >
                      ×
                    </button>
                  )}
                </div>
              ))}
            </div>
          )}

          <div className="conclusion-section">
            <h2>
              {mode === 'prove' ? 'Conclusion' : mode === 'tautology' ? 'Formula to Check' : 'Formula'}
            </h2>
            <input
              type="text"
              className="conclusion-input"
              value={conclusion}
              onChange={(e) => setConclusion(e.target.value)}
              placeholder={
                mode === 'prove'
                  ? 'e.g., C'
                  : mode === 'tautology'
                  ? 'e.g., A | !A'
                  : 'e.g., A & B & C'
              }
            />
          </div>

          <div className="syntax-help">
            <strong>Syntax:</strong> Use & (AND), | (OR), ! or ~ (NOT), =&gt; (IMPLIES), &lt;=&gt; (IFF), () for grouping
          </div>

          <button
            className="prove-button"
            onClick={handleProve}
            disabled={isLoading}
          >
            {isLoading ? 'Processing...' : mode === 'prove' ? '▶ Prove' : '▶ Check'}
          </button>
        </div>

        <div className="result-section">
          <h2>Result</h2>

          {!result && !satResult && (
            <div className="empty-state">
              <p>Enter your formulas and click "{mode === 'prove' ? 'Prove' : 'Check'}" to see results</p>
            </div>
          )}

          {result && (
            <div className={`result-card ${result.isProvable ? 'success' : 'failure'}`}>
              <div className="result-header">
                <span className="result-icon">{result.isProvable ? '✓' : '✗'}</span>
                <span className="result-message">{result.message}</span>
              </div>

              <div className="result-meta">
                <span>Time: {result.timeMs}ms</span>
                {result.proof && <span>Steps: {result.proof.length}</span>}
              </div>

              {result.proof && result.proof.length > 0 && (
                <div className="proof-steps">
                  <h3>Proof Steps:</h3>
                  <div className="proof-list">
                    {result.proof.map((step) => (
                      <div key={step.step} className="proof-step">
                        <span className="step-number">{step.step}.</span>
                        <div className="step-content">
                          <div className="step-description">{step.description}</div>
                          <div className="step-rule">
                            {step.rule}
                            {step.parents && step.parents.length > 0 && (
                              <span className="step-parents">
                                {' '}(from steps {step.parents.map(p => {
                                  const parentStep = result.proof!.find(s => s.clause.id === p);
                                  return parentStep ? parentStep.step : p;
                                }).join(', ')})
                              </span>
                            )}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {satResult && (
            <div className={`result-card ${satResult.satisfiable ? 'success' : 'failure'}`}>
              <div className="result-header">
                <span className="result-icon">{satResult.satisfiable ? '✓' : '✗'}</span>
                <span className="result-message">{satResult.message}</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default App;
