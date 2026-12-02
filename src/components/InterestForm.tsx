"use client";

import { FormEvent, useState } from "react";

type Status = "idle" | "invalid" | "kept-local";

export function InterestForm() {
  const [status, setStatus] = useState<Status>("idle");

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const email = String(data.get("email") ?? "");
    const consent = data.get("consent");
    const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    if (!validEmail || consent !== "yes") {
      setStatus("invalid");
      return;
    }
    event.currentTarget.reset();
    setStatus("kept-local");
  }

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <Field id="nome" name="name" label="Nome" autoComplete="name" />
        <Field id="email" name="email" label="E-mail" type="email" autoComplete="email" required />
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block text-sm text-parchment/80" htmlFor="plataforma">
          Plataforma
          <select id="plataforma" name="platform" className="field mt-2" defaultValue="macos">
            <option value="macos">macOS</option>
            <option value="windows">Windows</option>
            <option value="linux">Linux</option>
            <option value="unknown">Ainda não sei</option>
          </select>
        </label>
        <label className="block text-sm text-parchment/80" htmlFor="interesse">
          Interesse
          <select id="interesse" name="interest" className="field mt-2" defaultValue="testar">
            <option value="testar">Testar builds</option>
            <option value="acompanhar">Acompanhar o desenvolvimento</option>
            <option value="sugestao">Enviar uma sugestão</option>
          </select>
        </label>
      </div>
      <label className="block text-sm text-parchment/80" htmlFor="mensagem">
        Feedback ou sugestão
        <textarea id="mensagem" name="message" rows={5} className="field mt-2 resize-y" />
      </label>
      <label className="flex items-start gap-3 text-sm leading-relaxed text-parchment/75">
        <input
          type="checkbox"
          name="consent"
          value="yes"
          className="mt-1 size-4 accent-[#C5A66A]"
          required
        />
        <span>
          Li o aviso de privacidade. Entendo que esta versão não envia estes dados a um servidor e não cria
          uma conta.
        </span>
      </label>
      <button type="submit" className="btn btn-solid">
        Enviar interesse
      </button>
      <p role="status" className="min-h-6 text-sm leading-relaxed text-parchment/80">
        {status === "invalid"
          ? "Informe um e-mail válido e confirme o aviso de privacidade."
          : null}
        {status === "kept-local"
          ? "Nada foi enviado. Esta versão não guarda a mensagem em servidor nem em banco de dados. O formulário foi limpo no seu navegador."
          : null}
      </p>
    </form>
  );
}

function Field({
  id,
  name,
  label,
  type = "text",
  autoComplete,
  required = false,
}: {
  id: string;
  name: string;
  label: string;
  type?: string;
  autoComplete?: string;
  required?: boolean;
}) {
  return (
    <label className="block text-sm text-parchment/80" htmlFor={id}>
      {label}
      <input
        id={id}
        name={name}
        type={type}
        autoComplete={autoComplete}
        required={required}
        className="field mt-2"
      />
    </label>
  );
}
