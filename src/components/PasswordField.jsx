import { useState } from "react";

export default function PasswordField({ label = "Senha", ...inputProps }) {
  const [visible, setVisible] = useState(false);
  const actionLabel = visible ? "Ocultar senha" : "Mostrar senha";

  return (
    <label className="field">
      <span>{label}</span>
      <span className="password-input-wrap">
        <input {...inputProps} type={visible ? "text" : "password"} />
        <button
          className="password-visibility-toggle"
          type="button"
          aria-label={actionLabel}
          aria-pressed={visible}
          title={actionLabel}
          onMouseDown={(event) => event.preventDefault()}
          onClick={() => setVisible((current) => !current)}
        >
          {visible ? (
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 3l18 18M10.6 10.7a2 2 0 002.7 2.7M9.9 5.2A10.8 10.8 0 0112 5c5.3 0 8.8 5.1 9.5 6.2a1.5 1.5 0 010 1.6 14.5 14.5 0 01-3.1 3.5M6.2 6.2a15 15 0 00-3.7 5 1.5 1.5 0 000 1.6C3.2 13.9 6.7 19 12 19a10 10 0 004.1-.9" /></svg>
          ) : (
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12Z" /><circle cx="12" cy="12" r="2.5" /></svg>
          )}
        </button>
      </span>
    </label>
  );
}
