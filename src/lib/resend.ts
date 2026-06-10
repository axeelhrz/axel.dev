import { Resend } from "resend";
import type { ContactFormInput } from "./validators";
import { getBudgetOptions } from "@/i18n/builders";

function getResendClient() {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    return null;
  }
  return new Resend(apiKey);
}

export async function sendContactEmail(data: ContactFormInput) {
  const resend = getResendClient();
  if (!resend) {
    throw new Error("RESEND_API_KEY no configurada");
  }

  const toEmail = process.env.CONTACT_TO_EMAIL ?? "axeelhrz@gmail.com";
  const budgetLabel =
    getBudgetOptions("es").find((b) => b.value === data.budget)?.label ??
    data.budget;

  return resend.emails.send({
    from: "AXEL.DEV <onboarding@resend.dev>",
    to: toEmail,
    replyTo: data.email,
    subject: `Nuevo presupuesto — ${data.company} (${data.name})`,
    html: `
      <h2>Nueva solicitud de presupuesto</h2>
      <p><strong>Nombre:</strong> ${data.name}</p>
      <p><strong>Empresa:</strong> ${data.company}</p>
      <p><strong>Correo:</strong> ${data.email}</p>
      <p><strong>Presupuesto:</strong> ${budgetLabel}</p>
      <p><strong>Mensaje:</strong></p>
      <p>${data.message.replace(/\n/g, "<br>")}</p>
    `,
  });
}
