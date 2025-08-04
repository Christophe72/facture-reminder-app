import nodemailer from "nodemailer";
import { getFacturesEnRetard } from "../lib/db";

// Type pour facture avec relations (tel que retourné par getFacturesEnRetard)
type FactureAvecRelations = Awaited<ReturnType<typeof getFacturesEnRetard>>[0];

// Configuration du transporteur email
const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: parseInt(process.env.SMTP_PORT || "587"),
  secure: process.env.SMTP_SECURE === "true",
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASSWORD,
  },
});

export async function sendReminderEmail(
  facture: FactureAvecRelations,
  typeRappel: "PREMIER" | "DEUXIEME" | "FINAL"
): Promise<boolean> {
  try {
    const subject = getEmailSubject(typeRappel, facture.numero);
    const html = getEmailTemplate(facture, typeRappel);

    const mailOptions = {
      from: process.env.FROM_EMAIL || "noreply@votre-entreprise.com",
      to: facture.client.email,
      subject,
      html,
    };

    await transporter.sendMail(mailOptions);
    console.log(
      `Email de rappel ${typeRappel} envoyé à ${facture.client.email}`
    );
    return true;
  } catch (error) {
    console.error("Erreur lors de l'envoi de l'email:", error);
    return false;
  }
}

function getEmailSubject(typeRappel: string, numeroFacture: string): string {
  switch (typeRappel) {
    case "PREMIER":
      return `Rappel : Facture ${numeroFacture} en attente de paiement`;
    case "DEUXIEME":
      return `2ème rappel : Facture ${numeroFacture} en retard`;
    case "FINAL":
      return `URGENT : Rappel final pour la facture ${numeroFacture}`;
    default:
      return `Rappel de paiement - Facture ${numeroFacture}`;
  }
}

function getEmailTemplate(
  facture: FactureAvecRelations,
  typeRappel: string
): string {
  const joursRetard = Math.floor(
    (new Date().getTime() - facture.dateEcheance.getTime()) /
      (1000 * 60 * 60 * 24)
  );

  const urgenceClass = typeRappel === "FINAL" ? "urgent" : "";

  return `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <style>
        body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
        .container { max-width: 600px; margin: 0 auto; padding: 20px; }
        .header { background-color: #f8f9fa; padding: 20px; border-radius: 5px; margin-bottom: 20px; }
        .urgent { border-left: 5px solid #dc3545; }
        .facture-details { background-color: #e9ecef; padding: 15px; border-radius: 5px; margin: 20px 0; }
        .footer { margin-top: 30px; padding-top: 20px; border-top: 1px solid #dee2e6; font-size: 0.9em; color: #6c757d; }
        .amount { font-size: 1.2em; font-weight: bold; color: #dc3545; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header ${urgenceClass}">
          <h2>${getEmailTitle(typeRappel)}</h2>
        </div>
        
        <p>Bonjour ${facture.client.nom},</p>
        
        <p>${getEmailMessage(typeRappel, joursRetard)}</p>
        
        <div class="facture-details">
          <h3>Détails de la facture</h3>
          <p><strong>Numéro :</strong> ${facture.numero}</p>
          <p><strong>Date d'émission :</strong> ${facture.dateEmission.toLocaleDateString(
            "fr-FR"
          )}</p>
          <p><strong>Date d'échéance :</strong> ${facture.dateEcheance.toLocaleDateString(
            "fr-FR"
          )}</p>
          <p><strong>Montant :</strong> <span class="amount">${facture.montant.toFixed(
            2
          )} €</span></p>
          ${
            joursRetard > 0
              ? `<p><strong>Retard :</strong> ${joursRetard} jour(s)</p>`
              : ""
          }
        </div>
        
        <p>${getEmailAction(typeRappel)}</p>
        
        <p>Pour toute question concernant cette facture, n'hésitez pas à nous contacter.</p>
        
        <div class="footer">
          <p>Cordialement,<br>
          L'équipe de gestion</p>
          <p><em>Cet email a été envoyé automatiquement. Merci de ne pas répondre directement à ce message.</em></p>
        </div>
      </div>
    </body>
    </html>
  `;
}

function getEmailTitle(typeRappel: string): string {
  switch (typeRappel) {
    case "PREMIER":
      return "Rappel de paiement";
    case "DEUXIEME":
      return "2ème rappel de paiement";
    case "FINAL":
      return "RAPPEL FINAL - Action urgente requise";
    default:
      return "Rappel de paiement";
  }
}

function getEmailMessage(typeRappel: string, joursRetard: number): string {
  switch (typeRappel) {
    case "PREMIER":
      return `Nous vous informons que la facture ci-dessous est en attente de paiement depuis ${joursRetard} jour(s).`;
    case "DEUXIEME":
      return `Nous n'avons toujours pas reçu le paiement de la facture ci-dessous, qui est maintenant en retard de ${joursRetard} jour(s).`;
    case "FINAL":
      return `<strong>URGENT :</strong> Cette facture est en retard de ${joursRetard} jour(s). Un paiement immédiat est requis pour éviter d'éventuelles mesures supplémentaires.`;
    default:
      return `Nous vous rappelons que cette facture nécessite votre attention.`;
  }
}

function getEmailAction(typeRappel: string): string {
  switch (typeRappel) {
    case "PREMIER":
      return "Nous vous remercions de bien vouloir procéder au règlement dans les plus brefs délais.";
    case "DEUXIEME":
      return "Merci de régulariser cette situation rapidement en procédant au paiement.";
    case "FINAL":
      return "<strong>Veuillez procéder au paiement immédiatement.</strong> En l'absence de règlement sous 48h, nous pourrions être contraints de prendre des mesures supplémentaires.";
    default:
      return "Merci de procéder au paiement dès que possible.";
  }
}

export async function testEmailConnection(): Promise<boolean> {
  try {
    await transporter.verify();
    console.log("Connexion email OK");
    return true;
  } catch (error) {
    console.error("Erreur de connexion email:", error);
    return false;
  }
}
