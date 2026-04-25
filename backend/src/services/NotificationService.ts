import twilio from 'twilio';

const accountSid = process.env.TWILIO_ACCOUNT_SID || 'AC_MOCK_SID';
const authToken = process.env.TWILIO_AUTH_TOKEN || 'MOCK_TOKEN';
const fromNumber = process.env.TWILIO_PHONE_NUMBER || '+15005550006';

export class NotificationService {
  private client: twilio.Twilio;

  constructor() {
    this.client = twilio(accountSid, authToken);
  }

  async sendSMS(to: string, message: string) {
    try {
      if (process.env.NODE_ENV === 'production') {
        const response = await this.client.messages.create({
          body: message,
          from: fromNumber,
          to: to,
        });
        console.log(`[NotificationService] SMS sent to ${to}: ${response.sid}`);
      } else {
        console.log(`[NotificationService] [MOCK SMS] To: ${to} | Message: ${message}`);
      }
    } catch (error) {
      console.error(`[NotificationService] Error sending SMS:`, error);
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
