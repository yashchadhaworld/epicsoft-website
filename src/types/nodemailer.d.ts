// Minimal types for the part of nodemailer this project uses (avoids a separate @types package).
declare module "nodemailer" {
  interface SendMailOptions {
    from?: string;
    to?: string;
    subject?: string;
    text?: string;
    html?: string;
    replyTo?: string;
  }
  interface Transporter {
    sendMail(options: SendMailOptions): Promise<unknown>;
  }
  interface TransportOptions {
    host?: string;
    port?: number;
    secure?: boolean;
    auth?: { user: string; pass: string };
  }
  const nodemailer: { createTransport(options: TransportOptions): Transporter };
  export default nodemailer;
}
