export enum RideProviderStatus {
  ACCEPTED = 'ACCEPTED',
  ARRIVING = 'ARRIVING',
  COMPLETED = 'COMPLETED',
  CANCELLED = 'CANCELLED',
}

export interface MockRide {
  id: string;
  provider: string;
  status: RideProviderStatus;
  pickupAddress: string;
  destinationAddress: string;
}

export class MockRideService {
  private activeRides: Map<string, MockRide> = new Map();

  async bookRide(pickup: string, destination: string): Promise<MockRide> {
    if (!pickup.trim() || !destination.trim()) {
      throw new Error('Pickup and destination are required');
    }

    const ride: MockRide = {
      id: `mock-ride-${crypto.randomUUID()}`,
      provider: 'MockUber',
      status: RideProviderStatus.ACCEPTED,
      pickupAddress: pickup,
      destinationAddress: destination,
    };
    this.activeRides.set(ride.id, ride);
    console.log(`[MockRideService] Ride booked: ${ride.id} from ${pickup} to ${destination}`);
    return ride;
  }

  async getRideStatus(rideId: string): Promise<RideProviderStatus | null> {
    const ride = this.activeRides.get(rideId);
    return ride ? ride.status : null;
  }

  // Simulate status updates for testing the state machine
  updateRideStatus(rideId: string, status: RideProviderStatus): MockRide {
    const ride = this.activeRides.get(rideId);
    if (!ride) {
      throw new Error(`Ride ${rideId} was not found`);
    }

    const transitions: Record<RideProviderStatus, RideProviderStatus[]> = {
      [RideProviderStatus.ACCEPTED]: [RideProviderStatus.ARRIVING, RideProviderStatus.CANCELLED],
      [RideProviderStatus.ARRIVING]: [RideProviderStatus.COMPLETED, RideProviderStatus.CANCELLED],
      [RideProviderStatus.COMPLETED]: [],
      [RideProviderStatus.CANCELLED]: [],
    };
    if (!transitions[ride.status].includes(status)) {
      throw new Error(`Cannot transition ride from ${ride.status} to ${status}`);
    }

    ride.status = status;
    this.activeRides.set(rideId, ride);
    console.log(`[MockRideService] Ride ${rideId} updated to ${status}`);
    return { ...ride };
  }
}
import crypto from 'crypto';
