export async function POST(request) {
  try {
    const { name, email, company, message } = await request.json();

    // Validate required fields
    if (!name?.trim() || !email?.trim() || !message?.trim()) {
      return new Response(
        JSON.stringify({ error: 'Brakuje wymaganych pól' }),
        { status: 400, headers: { 'Content-Type': 'application/json' } }
      );
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return new Response(
        JSON.stringify({ error: 'Nieprawidłowy adres email' }),
        { status: 400, headers: { 'Content-Type': 'application/json' } }
      );
    }

    // Use Resend API if available
    if (process.env.RESEND_API_KEY) {
      const { Resend } = await import('resend');
      const resend = new Resend(process.env.RESEND_API_KEY);

      await resend.emails.send({
        from: process.env.RESEND_FROM || 'noreply@smartpromotion.pl',
        to: 'screence@yahoo.com',
        replyTo: email,
        subject: `Nowe zapytanie z iBrelok - ${name}`,
        html: `
          <h2>Nowe zapytanie kontaktowe</h2>
          <p><strong>Imię i nazwisko:</strong> ${name}</p>
          <p><strong>Email:</strong> ${email}</p>
          <p><strong>Firma:</strong> ${company || 'Nie podano'}</p>
          <p><strong>Wiadomość:</strong></p>
          <p>${message.replace(/\n/g, '<br>')}</p>
        `,
      });

      return new Response(
        JSON.stringify({ success: true, message: 'Wiadomość wysłana pomyślnie' }),
        { status: 200, headers: { 'Content-Type': 'application/json' } }
      );
    }

    // Fallback: Use SMTP (nodemailer)
    const nodemailer = await import('nodemailer');
    const transporter = nodemailer.default.createTransport({
      host: process.env.SMTP_HOST,
      port: parseInt(process.env.SMTP_PORT || '587'),
      secure: process.env.SMTP_SECURE === 'true',
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASSWORD,
      },
    });

    await transporter.sendMail({
      from: process.env.SMTP_FROM,
      to: 'screence@yahoo.com',
      replyTo: email,
      subject: `Nowe zapytanie z iBrelok - ${name}`,
      html: `
        <h2>Nowe zapytanie kontaktowe</h2>
        <p><strong>Imię i nazwisko:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Firma:</strong> ${company || 'Nie podano'}</p>
        <p><strong>Wiadomość:</strong></p>
        <p>${message.replace(/\n/g, '<br>')}</p>
      `,
    });

    return new Response(
      JSON.stringify({ success: true, message: 'Wiadomość wysłana pomyślnie' }),
      { status: 200, headers: { 'Content-Type': 'application/json' } }
    );
  } catch (error) {
    console.error('Contact form error:', error);
    return new Response(
      JSON.stringify({ error: 'Błąd wysłania wiadomości' }),
      { status: 500, headers: { 'Content-Type': 'application/json' } }
    );
  }
}
