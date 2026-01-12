import './App.css'

function App() {
  const steps = [
    { number: 1, text: "Turn on the Arduino" },
    { number: 2, text: "Go to Wi-Fi setting on your device and find \"WARTHOG\"" },
    { number: 3, text: "Password is warthog123" },
    { number: 4, text: "When you connect \"WARTHOG\", Go to App and Open it" },
    { number: 5, text: "In the Home screen find \"Arduino for WI-FI\" then click \"Find Robot\"" },
    { number: 6, text: "If you can connect, You will see green check mark" },
    { number: 7, text: "Then go to Start in Home screen" },
    { number: 8, text: "If you click Start Button, You will see Data logging screen. Then find and click Start button upper right." },
    { number: 9, text: "If you want stop data logging, Click Stop button upper right." }
  ];

  return (
    <div className="app">
      <header className="header">
        <h1 className="title">WARTHOG</h1>
        <p className="subtitle">Setup Guide</p>
      </header>

      <main className="main">
        <div className="steps-container">
          {steps.map((step) => (
            <div key={step.number} className="step">
              <div className="step-number">{step.number}</div>
              <div className="step-text">{step.text}</div>
            </div>
          ))}
        </div>
      </main>

      <footer className="footer">
        <p>© 2026 WARTHOG App</p>
      </footer>
    </div>
  )
}

export default App
