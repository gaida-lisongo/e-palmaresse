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
}
