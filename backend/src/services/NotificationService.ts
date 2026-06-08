import twilio from 'twilio';

export class NotificationService {
  private client: twilio.Twilio;
  private fromNumber: string;
  private isProduction: boolean;

  constructor() {
    this.isProduction = process.env.NODE_ENV === 'production';
    const accountSid = process.env.TWILIO_ACCOUNT_SID;
    const authToken = process.env.TWILIO_AUTH_TOKEN;
    this.fromNumber = process.env.TWILIO_PHONE_NUMBER ?? '';

    if (this.isProduction && (!accountSid || !authToken || !this.fromNumber)) {
      throw new Error('Twilio credentials are required in production');
    }

    // Non-production credentials are never used to send a real message.
    const safeAccountSid = accountSid ?? 'AC00000000000000000000000000000000';
    const safeAuthToken = authToken ?? 'development-only-token';
    this.client = twilio(safeAccountSid, safeAuthToken);
  }

  async sendSMS(to: string, message: string) {
    if (!to.trim() || !message.trim()) {
      throw new Error('SMS recipient and message are required');
    }

    try {
      if (this.isProduction) {
        const response = await this.client.messages.create({
          body: message,
          from: this.fromNumber,
          to: to,
        });
        console.log(`[NotificationService] SMS sent to ${to}: ${response.sid}`);
      } else {
        console.log(`[NotificationService] [MOCK SMS] To: ${to} | Message: ${message}`);
      }
    } catch (error) {
      console.error(`[NotificationService] Error sending SMS:`, error);
      throw error;
    }
  }

  async notifyCaregiverOfArrival(caregiverPhone: string, seniorName: string) {
    const message = `Cariot: The driver is arriving to pick up ${seniorName}. Please ensure they are ready.`;
    await this.sendSMS(caregiverPhone, message);
  }

  async notifyCaregiverOfDropOff(caregiverPhone: string, seniorName: string, location: string) {
    const message = `Cariot: ${seniorName} has been safely dropped off at ${location}. We've confirmed they are inside.`;
    await this.sendSMS(caregiverPhone, message);
  }
}
