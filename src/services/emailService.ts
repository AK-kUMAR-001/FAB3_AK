/**
 * Email Service
 * Sends notification emails to user and owner
 */

import {
  orderConfirmationUserTemplate,
  orderConfirmationOwnerTemplate,
  bookingConfirmationUserTemplate,
  bookingConfirmationOwnerTemplate,
} from "./emailTemplates";

interface EmailParams {
  userEmail: string;
  userName: string;
  ownerEmail: string;
  orderData: {
    orderId: string;
    amount: number;
    paymentMethod: string;
    transactionId: string;
    bookingDate?: string;
    bookingTime?: string;
    address?: string;
    phone?: string;
    filterType?: string;
    timestamp?: string;
  };
  type: "order" | "booking";
}

/**
 * Send confirmation emails via Local Relay (Bypasses CORS/Supabase/Docker)
 */
export const sendConfirmationEmail = async (params: EmailParams) => {
  try {
    // User email
    const userEmailTemplate = params.type === "order"
      ? orderConfirmationUserTemplate({
        userEmail: params.userEmail,
        userName: params.userName,
        ownerEmail: params.ownerEmail,
        orderId: params.orderData.orderId,
        amount: params.orderData.amount,
        paymentMethod: params.orderData.paymentMethod,
        transactionId: params.orderData.transactionId,
      })
      : bookingConfirmationUserTemplate({
        userEmail: params.userEmail,
        userName: params.userName,
        ownerEmail: params.ownerEmail,
        bookingId: params.orderData.orderId,
        bookingDate: params.orderData.bookingDate || "",
        bookingTime: params.orderData.bookingTime,
        address: params.orderData.address,
        phone: params.orderData.phone,
        filterType: params.orderData.filterType,
        timestamp: params.orderData.timestamp,
      });

    // Owner email
    const ownerEmailTemplate = params.type === "order"
      ? orderConfirmationOwnerTemplate({
        userEmail: params.userEmail,
        userName: params.userName,
        ownerEmail: params.ownerEmail,
        orderId: params.orderData.orderId,
        amount: params.orderData.amount,
        paymentMethod: params.orderData.paymentMethod,
        transactionId: params.orderData.transactionId,
      })
      : bookingConfirmationOwnerTemplate({
        userEmail: params.userEmail,
        userName: params.userName,
        ownerEmail: params.ownerEmail,
        bookingId: params.orderData.orderId,
        bookingDate: params.orderData.bookingDate || "",
        bookingTime: params.orderData.bookingTime,
        address: params.orderData.address,
        phone: params.orderData.phone,
        filterType: params.orderData.filterType,
        timestamp: params.orderData.timestamp,
      });

    console.log("Using Local Twilio Relay...");

    // Relay endpoint
    const RELAY_URL = "http://localhost:5000/api/send-email";

    // Send to user
    const userRes = await fetch(RELAY_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        to: params.userEmail,
        subject: userEmailTemplate.subject,
        html: userEmailTemplate.html,
      }),
    });

    // Send to owner
    const ownerRes = await fetch(RELAY_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        to: params.ownerEmail,
        subject: ownerEmailTemplate.subject,
        html: ownerEmailTemplate.html,
      }),
    });

    return userRes.ok && ownerRes.ok;
  } catch (error) {
    console.error("Error sending emails via local relay:", error);
    return false;
  }
};

/**
 * Send a simple test email via Local Relay
 */
export const sendTestEmail = async (to: string): Promise<boolean> => {
  const subject = "� AquaAdapt Direct Twilio Test";
  const html = `
    <div style="font-family: Arial, sans-serif; padding: 20px; border: 1px solid #41C9E2; border-radius: 12px;">
      <h1 style="color: #0077B6;">Local Relay Success!</h1>
      <p>Your email service is now 100% direct via your <b>Local Node Server</b>.</p>
      <p>Recipient: <b>${to}</b></p>
      <hr style="border: 0; border-top: 1px solid #eee; margin: 20px 0;" />
      <p style="font-size: 12px; color: #666;">This test bypasses Supabase/Docker entirely.</p>
    </div>
  `;

  try {
    const res = await fetch("http://localhost:5000/api/send-email", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ to, subject, html }),
    });
    return res.ok;
  } catch (err) {
    console.error("Test email relay error:", err);
    return false;
  }
};

/**
 * Send order confirmation email
 * Email to user: Order placed confirmation
 * Email to owner: New order received
 */
export const sendOrderConfirmationEmails = async (
  userEmail: string,
  userName: string,
  ownerEmail: string,
  orderData: {
    orderId: string;
    amount: number;
    paymentMethod: string;
    transactionId: string;
  }
) => {
  return sendConfirmationEmail({
    userEmail,
    userName,
    ownerEmail,
    orderData,
    type: "order",
  });
};

/**
 * Send booking confirmation email
 * Email to user: Booking confirmed
 * Email to owner: New booking received
 */
export const sendBookingConfirmationEmails = async (
  userEmail: string,
  userName: string,
  ownerEmail: string,
  bookingData: {
    bookingId: string;
    bookingDate: string;
    bookingTime?: string;
    address?: string;
    phone?: string;
    filterType?: string;
    timestamp?: string;
  }
) => {
  return sendConfirmationEmail({
    userEmail,
    userName,
    ownerEmail,
    orderData: {
      orderId: bookingData.bookingId,
      amount: 0,
      paymentMethod: "booking",
      transactionId: "",
      bookingDate: bookingData.bookingDate,
      bookingTime: bookingData.bookingTime,
      address: bookingData.address,
      phone: bookingData.phone,
      filterType: bookingData.filterType,
      timestamp: bookingData.timestamp,
    },
    type: "booking",
  });
};
