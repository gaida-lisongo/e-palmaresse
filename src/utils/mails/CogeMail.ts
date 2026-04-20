import { Mail } from "./Mail";

export class CogeMail extends Mail {
  /** =========================
   * DEMANDE VALIDATION MINISTÈRE
   ========================== */
  async sendValidationRequest({ etablissement, user }: any) {
    try {
      return await this.send({
        to: process.env.NEXT_PUBLIC_ESURSI as string,
        subject: "Demande validation COGE",
        html: `
          <h2>Nouvelle demande COGE</h2>
          <p><b>Etablissement:</b> ${etablissement.designation}</p>
          <p><b>NNI:</b> ${etablissement.nni}</p>
          <p><b>Responsable:</b> ${user.identity.nom}</p>
          <p><b>Email:</b> ${user.identity.email}</p>
          <a href='http://localhost:3000/api/validate/${etablissement?._id}?user=${user?._id}'>Valider</a>
        `,
      });
    } catch (error: any) {
      console.error("MailCoge.sendValidationRequest:", error.message);
      throw new Error("Erreur envoi mail validation");
    }
  }

  /** =========================
   * CONFIRMATION COMPTE
   ========================== */
  async sendConfirmation({ email, etablissement }: any) {
    try {
      return await this.send({
        to: email,
        subject: "Compte COGE validé",
        html: `
          <h2>Compte validé</h2>
          <p>Votre établissement <b>${etablissement.designation}</b> est validé.</p>
          <p>Vous pouvez maintenant accéder à la plateforme.</p>
        `,
      });
    } catch (error: any) {
      console.error("MailCoge.sendConfirmation:", error.message);
      throw new Error("Erreur envoi confirmation");
    }
  }

  /** =========================
   * OTP LOGIN
   ========================== */
  async sendOTP(email: string, otp: string) {
    try {
      return await this.send({
        to: email,
        subject: "Code OTP ESURSI",
        html: `
          <h2>Connexion sécurisée</h2>
          <p>Votre code OTP :</p>
          <h1>${otp}</h1>
          <p>Valide pendant 5 minutes.</p>
        `,
      });
    } catch (error: any) {
      console.error("MailCoge.sendOTP:", error.message);
      throw new Error("Erreur envoi OTP");
    }
  }

  async sendAbBulkReport(input: {
    to: string;
    etablissement: string;
    activeYear: string;
    total: number;
    success: number;
    failed: number;
    rowsCsv: string;
  }) {
    try {
      const contentBytes = Buffer.from(input.rowsCsv, "utf-8").toString("base64");
      return await this.send({
        to: input.to,
        subject: `Rapport E-GUICHET AB - ${input.etablissement} (${input.activeYear})`,
        html: `
          <h2>Rapport de génération des commandes</h2>
          <p><b>Établissement:</b> ${input.etablissement}</p>
          <p><b>Année:</b> ${input.activeYear}</p>
          <p><b>Total traité:</b> ${input.total}</p>
          <p><b>Succès:</b> ${input.success}</p>
          <p><b>Échecs:</b> ${input.failed}</p>
          <p>Le détail est joint en CSV.</p>
        `,
        attachments: [
          {
            name: `rapport-ab-${input.activeYear}.csv`,
            contentBytes,
            contentType: "text/csv",
          },
        ],
      });
    } catch (error: any) {
      console.error("MailCoge.sendAbBulkReport:", error.message);
      throw new Error("Erreur envoi mail rapport AB");
    }
  }
}
