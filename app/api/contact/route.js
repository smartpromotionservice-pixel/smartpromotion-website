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

    // Get the webhook URL from environment variables
    const webhookUrl = process.env.GOOGLE_SHEETS_WEBHOOK_URL;
    
    if (!webhookUrl) {
      console.error('GOOGLE_SHEETS_WEBHOOK_URL is not configured');
      return new Response(
        JSON.stringify({ error: 'Błąd konfiguracji serwera' }),
        { status: 500, headers: { 'Content-Type': 'application/json' } }
      );
    }

    // Send data to Google Sheets via webhook
    const webhookResponse = await fetch(webhookUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        name,
        email,
        company: company || '',
        message,
      }),
    });

    if (!webhookResponse.ok) {
      console.error('Failed to send to Google Sheets:', webhookResponse.statusText);
      return new Response(
        JSON.stringify({ error: 'Błąd wysłania wiadomości' }),
        { status: 500, headers: { 'Content-Type': 'application/json' } }
      );
    }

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
