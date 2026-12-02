import { test, expect } from '@playwright/test';
import { createBooking, deleteBooking, getToken } from '../../utils/booking';
import { endpoints, status, messages, authCookie } from '../../utils/apiData';

test.describe('Delete booking', () => {
  test('deletes the booking', async ({ request }) => {
    const id = await createBooking(request);
    const token = await getToken(request);

    const response = await request.delete(endpoints.bookingById(id), {
      headers: authCookie(token),
    });

    
    expect(response.status()).toBe(status.created);
    expect(await response.text()).toBe(messages.deleted);

    const check = await request.get(endpoints.bookingById(id));
    expect(check.status()).toBe(status.notFound);
  });

  test('is rejected without a token', async ({ request }) => {
    const id = await createBooking(request);

    const response = await request.delete(endpoints.bookingById(id));

    expect(response.status()).toBe(status.forbidden);
    expect(await response.text()).toBe(messages.forbidden);

    await deleteBooking(request, id);
  });
});
