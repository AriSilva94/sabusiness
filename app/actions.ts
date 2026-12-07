"use server";

export type FormState = { status: "idle" | "success" | "error"; message?: string };

const MAX_FILE_BYTES = 20 * 1024 * 1024;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function field(formData: FormData, name: string, max = 200) {
  const value = formData.get(name);
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

async function sendEmail(payload: {
  subject: string;
  text: string;
  replyTo: string;
  attachments?: { filename: string; content: string }[];
}) {
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL;
  if (!apiKey || !to || !from) throw new Error("Resend env vars missing");

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from,
      to: [to],
      reply_to: payload.replyTo,
      subject: payload.subject,
      text: payload.text,
      attachments: payload.attachments,
    }),
  });
  if (!res.ok) throw new Error(`Resend responded ${res.status}: ${await res.text()}`);
}

const invalid = (message: string): FormState => ({ status: "error", message });
const failed: FormState = {
  status: "error",
  message: "Não foi possível enviar agora. Tente novamente ou fale conosco pelo WhatsApp.",
};

export async function sendContact(_: FormState, formData: FormData): Promise<FormState> {
  const name = field(formData, "name");
  const phone = field(formData, "phone", 40);
  const company = field(formData, "company");
  const email = field(formData, "email");
  const message = field(formData, "message", 5000);

  if (!name || !phone || !company || !email || !message) return invalid("Preencha todos os campos obrigatórios.");
  if (!EMAIL_RE.test(email)) return invalid("Informe um e-mail válido.");

  try {
    await sendEmail({
      subject: `Contato pelo site – ${name}`,
      replyTo: email,
      text: `Nome: ${name}\nTelefone: ${phone}\nEmpresa: ${company}\nE-mail: ${email}\n\n${message}`,
    });
  } catch (error) {
    console.error(error);
    return failed;
  }
  return { status: "success", message: "Mensagem enviada com sucesso. Em breve entraremos em contato." };
}

export async function sendTalent(_: FormState, formData: FormData): Promise<FormState> {
  const name = field(formData, "name");
  const email = field(formData, "email");
  const city = field(formData, "city");
  const file = formData.get("file");

  if (!name || !email || !city || !(file instanceof File) || file.size === 0)
    return invalid("Preencha todos os campos obrigatórios.");
  if (!EMAIL_RE.test(email)) return invalid("Informe um e-mail válido.");
  if (file.size > MAX_FILE_BYTES) return invalid("O arquivo excede o tamanho máximo de 20 MB.");

  try {
    await sendEmail({
      subject: `Currículo pelo site – ${name}`,
      replyTo: email,
      text: `Nome: ${name}\nE-mail: ${email}\nCidade: ${city}`,
      attachments: [
        { filename: file.name.slice(0, 120), content: Buffer.from(await file.arrayBuffer()).toString("base64") },
      ],
    });
  } catch (error) {
    console.error(error);
    return failed;
  }
  return { status: "success", message: "Currículo enviado com sucesso. Obrigado pelo interesse!" };
}
