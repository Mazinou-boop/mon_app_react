import { useState } from 'react'
import './App.css'

function App() {
  const [showPassword, setShowPassword] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(event) {
    event.preventDefault()
    setSubmitted(true)
  }

  return (
    <main className="signup-page">
      <section className="welcome-panel" aria-label="Bienvenue">
        <a className="brand" href="/" aria-label="Accueil">
          <span className="brand-mark" aria-hidden="true">m</span>
          <span>mon espace</span>
        </a>

        <div className="welcome-content">
          <span className="eyebrow">VOTRE ESPACE, ENFIN</span>
          <h1>Tout commence<br />par une inscription.</h1>
          <p>Créez votre compte et retrouvez tout ce dont vous avez besoin au même endroit.</p>
        </div>

        <div className="welcome-footer">
          <span className="sparkle" aria-hidden="true">✳</span>
          <span>Simple, sécurisé, à votre rythme.</span>
        </div>
        <span className="panel-orb panel-orb-large" aria-hidden="true" />
        <span className="panel-orb panel-orb-small" aria-hidden="true" />
      </section>

      <section className="form-panel" aria-labelledby="signup-title">
        <div className="form-wrap">
          <div className="mobile-brand">
            <span className="brand-mark" aria-hidden="true">m</span>
            <span>mon espace</span>
          </div>

          <div className="form-heading">
            <span className="eyebrow">BIENVENUE PARMI NOUS</span>
            <h2 id="signup-title">Créer un compte</h2>
            <p>Quelques secondes suffisent pour commencer.</p>
          </div>

          <form onSubmit={handleSubmit} onChange={() => setSubmitted(false)}>
            <label htmlFor="email">Adresse e-mail</label>
            <input
              autoComplete="email"
              id="email"
              name="email"
              placeholder="vous@exemple.com"
              required
              type="email"
            />

            <div className="password-label">
              <label htmlFor="password">Mot de passe</label>
              <span>8 caractères minimum</span>
            </div>
            <div className="password-field">
              <input
                autoComplete="new-password"
                id="password"
                minLength={8}
                name="password"
                placeholder="Choisissez un mot de passe"
                required
                type={showPassword ? 'text' : 'password'}
              />
              <button
                aria-label={showPassword ? 'Masquer le mot de passe' : 'Afficher le mot de passe'}
                className="visibility-toggle"
                onClick={() => setShowPassword((visible) => !visible)}
                type="button"
              >
                {showPassword ? (
                  <svg aria-hidden="true" viewBox="0 0 24 24">
                    <path d="M3 3l18 18M10.6 10.6a2 2 0 002.8 2.8" />
                    <path d="M9.9 5.2A10.9 10.9 0 0112 5c5.5 0 9 7 9 7a15.7 15.7 0 01-3.1 3.8M6.2 6.2C3.9 7.8 3 12 3 12s3.5 7 9 7a10 10 0 004-.8" />
                  </svg>
                ) : (
                  <svg aria-hidden="true" viewBox="0 0 24 24">
                    <path d="M3 12s3.5-7 9-7 9 7 9 7-3.5 7-9 7-9-7-9-7z" />
                    <circle cx="12" cy="12" r="3" />
                  </svg>
                )}
              </button>
            </div>

            <button className="submit-button" type="submit">
              Créer mon compte <span aria-hidden="true">→</span>
            </button>
            {submitted && (
              <p className="form-feedback" role="status">
                Formulaire validé. La création du compte nécessite un service d’authentification.
              </p>
            )}
          </form>

          <p className="terms">
            En créant un compte, vous acceptez nos <a href="#conditions">conditions d’utilisation</a>
            {' '}et notre <a href="#confidentialite">politique de confidentialité</a>.
          </p>
        </div>
        <span className="form-note">Un espace pensé pour vous <span aria-hidden="true">✳</span></span>
      </section>
    </main>
  )
}

export default App
