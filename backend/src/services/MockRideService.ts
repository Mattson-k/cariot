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
    const ride: MockRide = {
      id: `mock-ride-${Math.random().toString(36).substr(2, 9)}`,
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
  updateRideStatus(rideId: string, status: RideProviderStatus) {
    const ride = this.activeRides.get(rideId);
    if (ride) {
      ride.status = status;
      this.activeRides.set(rideId, ride);
      console.log(`[MockRideService] Ride ${rideId} updated to ${status}`);
    }
  }
}
