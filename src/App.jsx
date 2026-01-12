import './App.css'

function App() {
  return (
    <div className="app">
      <header className="header">
        <div className="quick-start-badge">QUICK START GUIDE</div>
        <h1 className="title">WARTHOG</h1>
        <p className="subtitle">Wi-Fi Configuration</p>
      </header>

      <main className="main">
        {/* Power & Connect Section */}
        <section className="section">
          <div className="section-header">
            <div className="section-icon power">⚡</div>
            <h2 className="section-title">Power & Connect</h2>
          </div>

          <div className="step-card">
            <div className="step-number">01</div>
            <div className="step-content">
              <h3 className="step-title">Initialize Hardware</h3>
              <p className="step-description">Turn on the Arduino device. Ensure power LED is active.</p>
            </div>
          </div>

          <div className="step-card">
            <div className="step-number">02</div>
            <div className="step-content">
              <h3 className="step-title">Locate Network</h3>
              <p className="step-description">Open Wi-Fi settings on your mobile device.</p>
              <div className="wifi-box">
                <span className="wifi-icon">📶</span>
                <span className="wifi-name">WARTHOG</span>
              </div>
            </div>
          </div>

          <div className="step-card">
            <div className="step-number">03</div>
            <div className="step-content">
              <h3 className="step-title">Authenticate</h3>
              <div className="password-section">
                <span className="password-label">PASSWORD:</span>
                <div className="password-box">warthog123</div>
              </div>
            </div>
          </div>
        </section>

        {/* App Setup Section */}
        <section className="section">
          <div className="section-header">
            <div className="section-icon app">📱</div>
            <h2 className="section-title">App Setup</h2>
          </div>

          <div className="step-card">
            <div className="step-number">04</div>
            <div className="step-content">
              <h3 className="step-title">Launch App</h3>
              <p className="step-description">Once connected to 'WARTHOG', open the application.</p>
            </div>
          </div>

          <div className="step-card">
            <div className="step-number">05</div>
            <div className="step-content">
              <h3 className="step-title">Connect Robot</h3>
              <p className="step-description">Select "Arduino for Wi-Fi".</p>
              <button className="action-button primary">Tap 'Find Robot'</button>
            </div>
          </div>

          <div className="step-card">
            <div className="step-number">06</div>
            <div className="step-content">
              <h3 className="step-title">Verification</h3>
              <p className="step-description">Look for the connection success indicator.</p>
              <div className="success-indicator">
                <span className="checkmark">✓</span>
              </div>
            </div>
          </div>
        </section>

        {/* Data Logging Section */}
        <section className="section">
          <div className="section-header">
            <div className="section-icon data">📊</div>
            <h2 className="section-title">Data Logging</h2>
          </div>

          <div className="step-card">
            <div className="step-number">07</div>
            <div className="step-content">
              <h3 className="step-title">Navigate to Start</h3>
              <p className="step-description">Return to Home Screen and tap the "Start" section.</p>
            </div>
          </div>

          <div className="step-card highlight-green">
            <div className="step-number">08</div>
            <div className="step-content">
              <h3 className="step-title">Begin Logging</h3>
              <p className="step-description">On the Data Screen, tap the upper-right button.</p>
              <button className="action-button success">START</button>
            </div>
          </div>

          <div className="step-card highlight-red">
            <div className="step-number">09</div>
            <div className="step-content">
              <h3 className="step-title">End Session</h3>
              <p className="step-description">To finish, tap the upper-right button again.</p>
              <button className="action-button danger">STOP</button>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="system-ready">
          <span className="wifi-icon-footer">📶</span>
          <p>SYSTEM READY</p>
        </div>
      </footer>
    </div>
  )
}

export default App
