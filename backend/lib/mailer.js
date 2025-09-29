const nodemailer = require("nodemailer");
const mailerConfig = require("../config/mailer.js");
class Mailer {
  constructor() {
    this.trasporter = nodemailer.createTransport(mailerConfig);
  }

  async enviarEmail({
    to,
    text,
    html,
    from = "Sistema de gestão de propinas",
    subject = "Cadastramento de usuários",
  }) {
    const info = await this.trasporter.sendMail({
      to,
      from,
      subject,
      text,
      html,
    });

    //console.log(info);
  }
}

module.exports = new Mailer();
