// @ts-ignore: Deno and Node.js global conflicts
import { createTransport } from "npm:nodemailer";

// Define the expected structure of the incoming request body
interface EmailRequest {
  to: string;
  subject: string;
  html: string;
}

const CORS_HEADERS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization",
};

// Deno.serve is the modern, built-in entry point for Supabase Edge Functions.
declare const Deno: any; Deno.serve(async (req: Request) => {
  console.log("Function invoked");
  // Handle CORS
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: CORS_HEADERS });
  }
  if (req.method !== "POST") {
    return new Response(JSON.stringify({ error: "Method not allowed" }), {
      status: 405,
      headers: { "Content-Type": "application/json" },
    })
  }

  try {
    const { to, subject, html }: EmailRequest = await req.json();

    // Validate inputs
    if (!to || !subject || !html) {
      return new Response(
        JSON.stringify({ error: "Missing required fields: to, subject, html" }),
        {
          status: 400,
          headers: { "Content-Type": "application/json", ...CORS_HEADERS },
        }
      );
    }

    // Get SendGrid credentials from environment variables
    const sendgridApiKey = Deno.env.get("SENDGRID_API_KEY");
    const fromEmail = Deno.env.get("SENDGRID_FROM_EMAIL") || "akshayprabhu19012005@gmail.com";
    const fromName = Deno.env.get("SENDGRID_FROM_NAME") || "AquaAdapt";

    if (!sendgridApiKey) {
      console.error("Missing SENDGRID_API_KEY configuration");
      return new Response(
        JSON.stringify({ error: "Email service not configured (SENDGRID_API_KEY missing)" }),
        {
          status: 500,
          headers: { "Content-Type": "application/json", ...CORS_HEADERS }
        }
      );
    }

    // Send email via SendGrid API
    const response = await fetch("https://api.sendgrid.com/v3/mail/send", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${sendgridApiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        personalizations: [
          {
            to: [{ email: to }],
            subject: subject,
          },
        ],
        from: {
          email: fromEmail,
          name: fromName,
        },
        content: [
          {
            type: "text/html",
            value: html,
          },
        ],
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error("SendGrid API error:", errorText);
      throw new Error(`SendGrid API failed: ${errorText}`);
    }
    console.log(`Email sent successfully via SendGrid to ${to}`);

    return new Response(
      JSON.stringify({
        success: true,
        message: "Email sent successfully",
      }),
      {
        status: 200,
        headers: {
          "Content-Type": "application/json", ...CORS_HEADERS
        },
      }
    );
  } catch (error) {
    console.error("Email sending error:", error);

    return new Response(
      JSON.stringify({
        success: false,
        error: error instanceof Error ? error.message : "Unknown error",
      }),
      {
        status: 500,
        headers: {
          "Content-Type": "application/json", ...CORS_HEADERS
        },
      }
    );
  }
}, {
  onListen({ port, hostname }) {
    console.log(`Server started at http://${hostname}:${port}`);
  },
});
