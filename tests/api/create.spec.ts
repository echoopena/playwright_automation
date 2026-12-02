import { test, expect } from '@playwright/test';
import { newBooking, deleteBooking } from '../../utils/booking';
import { endpoints, status } from '../../utils/apiData';

test.describe('Create booking', () => {
  test('creates a booking and returns the id and all fields', async ({ request }) => {
    const booking = newBooking();

    const response = await request.post(endpoints.booking, { data: booking });
    const body = await response.json();

    expect(response.status()).toBe(status.ok);
    expect(body.bookingid).toBeGreaterThan(0);
    expect(body.booking).toEqual(booking);

    await deleteBooking(request, body.bookingid);
  });

  test('fails when firstname is missing', async ({ request }) => {
    const { firstname, ...booking } = newBooking();

    const response = await request.post(endpoints.booking, { data: booking });

    expect(response.status()).toBe(status.serverError);
  });
});
