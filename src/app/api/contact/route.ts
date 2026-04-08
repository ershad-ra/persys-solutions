import { NextResponse } from "next/server";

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

    // --- ENVOI 1 : Notification pour TOI (Ershad) ---
    // (Inchangé, pour ton suivi interne)
    const adminMail = {
      sender: { name: "Persys System", email: "noreply@persys.fr" },
      to: [{ email: "contact@persys.fr", name: "Ershad Ramezani" }],
      replyTo: { email: email, name: `${firstName} ${lastName}` },
      subject: `[PROSPECT] Nouveau message : ${firstName} ${lastName}`,
      htmlContent: `
        <div style="font-family: sans-serif; color: #1e293b;">
          <h2>Nouveau message de ${firstName} ${lastName} (${company || "Indépendant"})</h2>
          <p><strong>Email client :</strong> ${email}</p>
          <div style="background: #f1f5f9; padding: 15px; border-left: 4px solid #0284c7;">
            ${message}
          </div>
        </div>
      `,
    };

    // --- ENVOI 2 : Accusé de réception avec RÉCAPITULATIF pour le CLIENT ---
    const clientMail = {
      sender: { name: "Ershad de Persys Solutions", email: "contact@persys.fr" },
      to: [{ email: email, name: `${firstName} ${lastName}` }],
      subject: `Confirmation de réception - Persys Solutions`,
      htmlContent: `
        <!DOCTYPE html>
        <html>
          <body style="font-family: 'Segoe UI', Tahoma, sans-serif; color: #334155; line-height: 1.6; max-width: 600px; margin: 0 auto; padding: 20px; background-color: #f8fafc;">
            <div style="border: 1px solid #e2e8f0; border-radius: 12px; padding: 40px; background-color: #ffffff; shadow: 0 4px 6px rgba(0,0,0,0.05);">
              <h1 style="color: #0284c7; font-size: 22px; margin-bottom: 20px;">Bonjour ${firstName},</h1>
              
              <p>Merci de nous avoir contactés ! J'ai bien reçu votre demande pour <strong>${company || "votre structure"}</strong>.</p>
              
              <p>Je reviendrai vers vous dans les <strong>24 à 48 heures ouvrées</strong> pour discuter de votre projet de vive voix.</p>
              
              <div style="margin-top: 30px; padding: 20px; background-color: #f1f5f9; border-radius: 8px;">
                <h3 style="margin-top: 0; color: #475569; font-size: 14px; text-transform: uppercase; letter-spacing: 0.05em;">Récapitulatif de votre besoin :</h3>
                <p style="font-style: italic; color: #1e293b; margin-bottom: 0; white-space: pre-wrap;">"${message}"</p>
              </div>

              <hr style="border: 0; border-top: 1px solid #f1f5f9; margin: 30px 0;">
              
              <p style="font-size: 14px; color: #64748b;">Besoin d'ajouter une précision ? Répondez simplement à cet e-mail.</p>
              
              <p style="margin-top: 20px; font-weight: bold;">Ershad Ramezani<br><span style="color: #0284c7; font-weight: normal;">Persys Solutions</span></p>
            </div>
          </body>
        </html>
      `,
    };

    // Exécution des deux envois
    await Promise.all([
      fetch("https://api.brevo.com/v3/smtp/email", {
        method: "POST",
        headers: { "Content-Type": "application/json", "api-key": API_KEY },
        body: JSON.stringify(adminMail),
      }),
      fetch("https://api.brevo.com/v3/smtp/email", {
        method: "POST",
        headers: { "Content-Type": "application/json", "api-key": API_KEY },
        body: JSON.stringify(clientMail),
      })
    ]);

    return NextResponse.json({ success: true }, { status: 200 });

  } catch (error) {
    console.error("Erreur serveur API Contact:", error);
    return NextResponse.json({ error: "Erreur interne" }, { status: 500 });
  }
}