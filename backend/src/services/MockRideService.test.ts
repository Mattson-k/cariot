import assert from 'node:assert/strict';
import test from 'node:test';
import { MockRideService, RideProviderStatus } from './MockRideService';

test('ride status follows allowed transitions', async () => {
  const service = new MockRideService();
  const ride = await service.bookRide('Home', 'Clinic');

  service.updateRideStatus(ride.id, RideProviderStatus.ARRIVING);
  service.updateRideStatus(ride.id, RideProviderStatus.COMPLETED);

  assert.equal(await service.getRideStatus(ride.id), RideProviderStatus.COMPLETED);
  assert.throws(
    () => service.updateRideStatus(ride.id, RideProviderStatus.ARRIVING),
    /Cannot transition/,
  );
});

test('ride booking rejects incomplete addresses', async () => {
  const service = new MockRideService();
  await assert.rejects(() => service.bookRide('', 'Clinic'), /required/);
});
