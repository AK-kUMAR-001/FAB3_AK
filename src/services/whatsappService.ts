/**
 * WhatsApp Notification Service
 * Sends WhatsApp messages directly via Twilio API
 */

const OWNER_PHONE = import.meta.env.VITE_OWNER_PHONE || "+918925081899";
const TWILIO_SID = import.meta.env.VITE_TWILIO_SID;
const TWILIO_AUTH_TOKEN = import.meta.env.VITE_TWILIO_AUTH_TOKEN;
const TWILIO_FROM = import.meta.env.VITE_TWILIO_FROM;

interface BookingDetails {
    bookingId: string;
    timestamp: string;
    name: string;
    email: string;
    phone: string;
    address: string;
    landmark?: string;
    testDate: string;
    timeSlot: string;
    filterName: string;
    filterCapacity?: string;
}

/**
 * Format booking details into a WhatsApp message
 */
function formatBookingMessage(details: BookingDetails): string {
    let msg =
        `🌊 *New AquaAdapt Order*\n\n` +
        `📋 *Booking ID:* ${details.bookingId}\n` +
        `🕐 *Order Time:* ${details.timestamp}\n` +
        `👤 *Name:* ${details.name}\n` +
        `📧 *Email:* ${details.email || "Not provided"}\n` +
        `📱 *Phone:* ${details.phone}\n` +
        `📍 *Address:* ${details.address}\n`;

    if (details.landmark) {
        msg += `🏠 *Landmark:* ${details.landmark}\n`;
    }

    msg +=
        `📅 *Test Date:* ${details.testDate}\n` +
        `⏰ *Time Slot:* ${details.timeSlot}\n` +
        `💧 *Filter:* ${details.filterName || "Not selected"}`;

    if (details.filterCapacity) {
        msg += ` (${details.filterCapacity})`;
    }

    return msg;
}

/**
 * Send WhatsApp notification to the owner automatically via Twilio
 */
export async function sendWhatsAppNotification(details: BookingDetails): Promise<boolean> {
    const message = formatBookingMessage(details);

    try {
        // Direct Twilio API call from frontend
        const twilioUrl = `https://api.twilio.com/2010-04-01/Accounts/${TWILIO_SID}/Messages.json`;

        const body = new URLSearchParams({
            From: `whatsapp:${TWILIO_FROM}`,
            To: `whatsapp:${OWNER_PHONE}`,
            Body: message,
        });

        const response = await fetch(twilioUrl, {
            method: "POST",
            headers: {
                "Authorization": "Basic " + btoa(`${TWILIO_SID}:${TWILIO_AUTH_TOKEN}`),
                "Content-Type": "application/x-www-form-urlencoded",
            },
            body: body.toString(),
        });

        if (!response.ok) {
            const error = await response.json();
            console.warn("Twilio API returned error:", error);
            return false;
        }

        const result = await response.json();
        console.log("WhatsApp sent successfully via Twilio:", result.sid);
        return true;

    } catch (error) {
        console.warn("WhatsApp notification failed:", error);
        return false;
    }
}
