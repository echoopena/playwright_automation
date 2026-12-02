import { test, expect } from '@playwright/test';
import { newBooking, createBooking, deleteBooking } from '../../utils/booking';
import { endpoints, status, missingId } from '../../utils/apiData';

test.describe('Get booking', () => {
  test('returns the booking with all fields', async ({ request }) => {
    const booking = newBooking();
    const id = await createBooking(request, booking);

    const response = await request.get(endpoints.bookingById(id));

    expect(response.status()).toBe(status.ok);
    expect(await response.json()).toEqual(booking);

    await deleteBooking(request, id);
  });

  test('returns 404 for an id that does not exist', async ({ request }) => {
    const response = await request.get(endpoints.bookingById(missingId));

    expect(response.status()).toBe(status.notFound);
  });
});
