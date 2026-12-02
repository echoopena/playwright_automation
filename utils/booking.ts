import { APIRequestContext } from '@playwright/test';
import { authCookie, credentials, defaultBooking, endpoints } from './apiData';


export function newBooking(changes: Partial<typeof defaultBooking> = {}) {
  return { ...defaultBooking, ...changes };
}

export async function getToken(request: APIRequestContext) {
  const response = await request.post(endpoints.auth, { data: credentials });
  const body = await response.json();
  return body.token as string;
}


export async function createBooking(request: APIRequestContext, booking = newBooking()) {
  const response = await request.post(endpoints.booking, { data: booking });
  const body = await response.json();
  return body.bookingid as number;
}

export async function deleteBooking(request: APIRequestContext, id: number) {
  const token = await getToken(request);
  await request.delete(endpoints.bookingById(id), { headers: authCookie(token) });
}
