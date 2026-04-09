import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { firstName, lastName, company, email, message, honeypot } = body;

    // 1. Sécurité Honeypot
    if (honeypot) return NextResponse.json({ success: true }, { status: 200 });

    // 2. Validation
    if (!firstName || !lastName || !email || !message) {
      return NextResponse.json({ error: "Champs manquants" }, { status: 400 });
    }

    const API_KEY = process.env.BREVO_API_KEY as string;

    // =================================================================
    // ENVOI 1 : Notification pour TOI (Ershad) via BREVO API
    // =================================================================
    const adminMail = {
      sender: { name: "Persys System", email: "noreply@persys.fr" },
      to: [{ email: "contact@persys.fr", name: "Ershad Ramezani" }],
      // Le replyTo classique
      replyTo: { email: email, name: `${firstName} ${lastName}` },
      subject: `[PROSPECT] Nouveau message : ${firstName} ${lastName}`,
      htmlContent: `
        <div style="font-family: sans-serif; color: #1e293b; max-width: 600px; margin: 0 auto;">
          <h2>Nouveau message de ${firstName} ${lastName} (${company || "Indépendant"})</h2>
          <p><strong>Email client :</strong> <a href="mailto:${email}">${email}</a></p>
          <div style="background: #f1f5f9; padding: 15px; border-left: 4px solid #0284c7; margin-bottom: 20px;">
            <p style="white-space: pre-wrap; margin: 0;">${message}</p>
          </div>
          <a href="mailto:${email}?subject=RE: Votre demande chez Persys Solutions" style="display: inline-block; padding: 10px 20px; background-color: #0284c7; color: white; text-decoration: none; border-radius: 5px; font-weight: bold;">
            Répondre à ${firstName}
          </a>
        </div>
      `,
    };

    // On exécute l'envoi Brevo en premier
    const brevoResponse = await fetch("https://api.brevo.com/v3/smtp/email", {
      method: "POST",
      headers: { "Content-Type": "application/json", "api-key": API_KEY },
      body: JSON.stringify(adminMail),
    });

    if (!brevoResponse.ok) {
      const err = await brevoResponse.json();
      console.error("Erreur Brevo Admin:", err);
    }

    // =================================================================
    // PARTIE 2 : ENVOI DE L'ACCUSÉ DE RÉCEPTION AU CLIENT (VIA OVH SMTP)
    // =================================================================
    
    // Configuration du transporteur Nodemailer avec OVH
    const transporter = nodemailer.createTransport({
      host: "ssl0.ovh.net", // Le serveur SMTP standard d'OVH
      port: 465,
      secure: true, // SSL
      auth: {
        user: process.env.OVH_EMAIL,
        pass: process.env.OVH_PASSWORD,
      },
    });

    const clientMailOptions = {
      from: `"Ershad Ramezani" <${process.env.OVH_EMAIL}>`,
      to: email, 
      subject: `Persys Solutions - Message bien reçu`,
      
      // 1. VERSION TEXTE PUR
      text: `Bonjour,\n\nMerci pour votre message, je l'ai bien reçu.\n\nJe reviens vers vous rapidement.\n\nCordialement,\n\nErshad Ramezani\nPersys Solutions`,
      
      // 2. VERSION HTML (Ultra-basique)
      html: `
        <p>Bonjour,</p>
        <p>Merci pour votre message, je l'ai bien reçu.</p>
        <p>Je reviens vers vous rapidement.</p>
        <p>Cordialement,</p>
        <p>Ershad Ramezani<br>Persys Solutions</p>
      `,
      
      // 3. HEADERS SPÉCIFIQUES ANTI-SPAM
      headers: {
        'Precedence': 'personal',
        'X-Priority': '3',
        'X-Auto-Response-Suppress': 'OOF, AutoReply',
      }
    };

    await transporter.sendMail(clientMailOptions);

    return NextResponse.json({ success: true }, { status: 200 });

  } catch (error) {
    console.error("Erreur globale API Contact:", error);
    return NextResponse.json({ error: "Erreur interne" }, { status: 500 });
  }
}