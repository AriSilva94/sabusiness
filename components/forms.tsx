"use client";

import { useActionState, useId } from "react";
import { type FormState, sendContact, sendTalent } from "@/app/actions";

type Tone = "light" | "dark";

const toneStyles = {
  light: {
    label: "text-ink after:text-[red]",
    field: "border-[#69727d] bg-white",
    button: "bg-primary text-white hover:bg-ink",
    status: "text-ink",
  },
  dark: {
    label: "text-white after:text-ink",
    field: "border-white bg-transparent text-white",
    button: "bg-white text-ink hover:bg-ink hover:text-white",
    status: "text-white",
  },
};

const initialState: FormState = { status: "idle" };

function Field({
  label,
  name,
  tone,
  half = false,
  type = "text",
  placeholder,
}: {
  label: string;
  name: string;
  tone: Tone;
  half?: boolean;
  type?: "text" | "email" | "tel" | "file" | "textarea";
  placeholder?: string;
}) {
  const id = useId();
  const fieldClass = `block w-full min-h-10 rounded-md border px-3.5 py-[5px] text-[15px] leading-[1.4] focus:outline-2 focus:outline-primary ${toneStyles[tone].field}`;
  return (
    <div className={`mb-4 flex flex-col px-2 ${half ? "w-1/2 max-mobile:w-full" : "w-full"}`}>
      <label
        htmlFor={id}
        className={`text-[15px] leading-6 after:ps-[0.2em] after:content-['*'] ${toneStyles[tone].label}`}
      >
        {label}
      </label>
      {type === "textarea" ? (
        <textarea id={id} name={name} rows={4} required placeholder={placeholder} className={fieldClass} />
      ) : type === "file" ? (
        <input
          id={id}
          name={name}
          type="file"
          required
          className="text-[15px] file:mr-1 file:cursor-pointer file:rounded-lg file:border file:border-body file:bg-[#9fa1a5] file:p-2 file:transition-colors hover:file:border-[#6d6f74] hover:file:bg-[#7e8085]"
        />
      ) : (
        <input id={id} name={name} type={type} required placeholder={placeholder} className={`min-h-10 ${fieldClass}`} />
      )}
    </div>
  );
}

function Submit({ tone, pending, wide }: { tone: Tone; pending: boolean; wide?: boolean }) {
  return (
    <div className={`mb-4 px-2 ${wide ? "w-[30%] max-tablet:w-2/5" : "w-[30%]"} max-mobilex:w-full`}>
      <button
        type="submit"
        disabled={pending}
        className={`btn min-h-10 w-full cursor-pointer px-6 py-3 text-[15px] tracking-[1px] disabled:opacity-60 ${toneStyles[tone].button}`}
      >
        {pending ? "Enviando..." : "Enviar"}
      </button>
    </div>
  );
}

function Status({ state, tone }: { state: FormState; tone: Tone }) {
  return (
    <p role="status" className={`w-full px-2 text-[15px] ${toneStyles[tone].status}`}>
      {state.message}
    </p>
  );
}

export function ContactForm({ tone }: { tone: Tone }) {
  const [state, action, pending] = useActionState(sendContact, initialState);
  return (
    <form action={action} className="-mx-2 -mb-4 flex flex-wrap">
      <Field tone={tone} half name="name" label="Nome Completo" />
      <Field tone={tone} half name="phone" type="tel" label="Telefone" />
      <Field tone={tone} half name="company" label="Empresa/Organização" />
      <Field tone={tone} half name="email" type="email" label="E-mail de Contato" />
      <Field
        tone={tone}
        name="message"
        type="textarea"
        label="Messagem"
        placeholder={tone === "light" ? "Escreva aqui..." : undefined}
      />
      <Submit tone={tone} pending={pending} wide={tone === "dark"} />
      {state.message && <Status state={state} tone={tone} />}
    </form>
  );
}

export function TalentForm() {
  const [state, action, pending] = useActionState(sendTalent, initialState);
  return (
    <form action={action} className="-mx-2 -mb-4 flex flex-wrap">
      <Field tone="light" half name="name" label="Nome Completo" />
      <Field tone="light" half name="email" type="email" label="E-mail de Contato" />
      <Field tone="light" half name="city" label="Cidade" />
      <Field tone="light" half name="file" type="file" label="Arquivo" />
      <Submit tone="light" pending={pending} />
      {state.message && <Status state={state} tone="light" />}
    </form>
  );
}
