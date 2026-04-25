import { MockRideService } from './MockRideService';

export interface CalendarEvent {
  id: string;
  title: string;
  startTime: Date;
  location: string;
  seniorId: string;
}

export class CalendarWatcher {
  constructor(private rideService: MockRideService) {}

  /**
   * Periodically checks for upcoming events and schedules rides.
   * In production, this would use Google/Outlook Calendar API webhooks or polling.
   */
  async checkUpcomingEvents(events: CalendarEvent[]) {
    const now = new Date();
    const leadTimeMinutes = 45; // Lead time for booking

    for (const event of events) {
      const timeToEvent = (event.startTime.getTime() - now.getTime()) / (1000 * 60);

      if (timeToEvent > 0 && timeToEvent <= leadTimeMinutes) {
        console.log(`[CalendarWatcher] Event "${event.title}" is starting in ${Math.round(timeToEvent)} minutes. Booking ride...`);
        
        // In a real app, we'd look up the Senior's home address and the Caregiver ID
        await this.rideService.bookRide("Senior's Home", event.location);
      }
    }
  }
}
