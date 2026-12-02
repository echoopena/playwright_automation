import { test, expect } from '@playwright/test';
import { newBooking, createBooking, deleteBooking, getToken } from '../../utils/booking';
import { endpoints, status, authCookie, bookingChanges } from '../../utils/apiData';

test.describe('Update booking', () => {
  test('updates the booking and the new values are saved', async ({ request }) => {
    const id = await createBooking(request);
    const token = await getToken(request);
    const updated = newBooking(bookingChanges.updated);

    const response = await request.put(endpoints.bookingById(id), {
      data: updated,
      headers: authCookie(token),
    });

    expect(response.status()).toBe(status.ok);
    expect(await response.json()).toEqual(updated);

  
    const check = await request.get(endpoints.bookingById(id));
    expect(await check.json()).toEqual(updated);

    await deleteBooking(request, id);
  });

  test('is rejected without a token', async ({ request }) => {
    const id = await createBooking(request);

    const response = await request.put(endpoints.bookingById(id), { data: newBooking() });

    expect(response.status()).toBe(status.forbidden);

    await deleteBooking(request, id);
  });
});
