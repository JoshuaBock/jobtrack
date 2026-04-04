import './App.css'

function App() {
  return (
      <main className="app-shell">
        <section className="hero-section">
          <p className="eyebrow">React + Vite + TypeScript</p>
          <h1>JobTrack React Sandbox</h1>
          <p className="intro">
            This is the baseline sandbox for learning React and gradually turning it
            into a design-system playground for the Personal Figma project.
          </p>
        </section>

        <section className="content-section">
          <article className="info-card">
            <h2>Current Goal</h2>
            <p>
              Keep this project intentionally small, understandable, and easy to
              extend as new components are added.
            </p>
          </article>

          <article className="info-card">
            <h2>Why This Exists</h2>
            <p>
              This app gives us a safe place to learn React fundamentals before we
              connect design tokens, reusable components, and future Figma-driven
              workflows.
            </p>
          </article>

          <article className="info-card">
            <h2>Next Steps</h2>
            <ul>
              <li>Create a cleaner layout structure</li>
              <li>Add foundational design tokens</li>
              <li>Build simple reusable components</li>
              <li>Prepare for later Figma integration</li>
            </ul>
          </article>
        </section>
      </main>
  )
}

export default App