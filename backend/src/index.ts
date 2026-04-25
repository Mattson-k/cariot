import { MockRideService, RideProviderStatus } from './services/MockRideService';
import { CalendarWatcher, CalendarEvent } from './services/CalendarWatcher';
import { SecurityUtils } from './utils/SecurityUtils';
import { NotificationService } from './services/NotificationService';

async function simulateCariot() {
  console.log('--- Cariot Simulation: Full Coordination Loop ---');

  const rideService = new MockRideService();
  const calendarWatcher = new CalendarWatcher(rideService);
  const notificationService = new NotificationService();

  const caregiverPhone = "+1234567890";
  const seniorName = "Maria";

  // 1. PHI Encryption Demo
  console.log('1. Demonstrating PHI Encryption...');
  const sensitiveAddress = "123 Private Health St, Confidential City";
  const encryptedAddress = SecurityUtils.encrypt(sensitiveAddress);
  console.log(`[Security] Encrypted PHI: ${encryptedAddress}`);

  // 2. Mock a Senior's medical appointment
  const mockEvents: CalendarEvent[] = [
    {
      id: 'event-123',
      title: 'Doctor Appointment (Oncology)',
      startTime: new Date(Date.now() + 30 * 60 * 1000), // 30 minutes from now
      location: 'City General Hospital',
      seniorId: 'senior-456'
    }
  ];

  console.log('\n2. Intelligence Layer: Checking calendar...');
  await calendarWatcher.checkUpcomingEvents(mockEvents);

  // 3. Coordination & Notification Loop
  console.log('\n3. Coordination Loop: Managing Ride & Notifications...');
  
  const rides = (rideService as any).activeRides;
  const rideId = Array.from(rides.keys())[0] as string;

  if (rideId) {
    SecurityUtils.logAccess('system-scheduler', 'UPDATE_STATUS', rideId);
    rideService.updateRideStatus(rideId, RideProviderStatus.ARRIVING);
    await notificationService.notifyCaregiverOfArrival(caregiverPhone, seniorName);

    SecurityUtils.logAccess('driver-app-mock', 'COMPLETE_RIDE', rideId);
    rideService.updateRideStatus(rideId, RideProviderStatus.COMPLETED);
    await notificationService.notifyCaregiverOfDropOff(caregiverPhone, seniorName, 'City General Hospital');
  }

  console.log('\n--- Simulation Finished ---');
}

simulateCariot().catch(err => console.error(err));
