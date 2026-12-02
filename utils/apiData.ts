export const endpoints = {
  auth: '/auth',
  booking: '/booking',
  bookingById: (id: number | string) => `/booking/${id}`,
};

export const status = {
  ok: 200,
  created: 201,
  forbidden: 403,
  notFound: 404,
  serverError: 500,
};

// text bodies this API returns
export const messages = {
  deleted: 'Created',
  forbidden: 'Forbidden',
};

export const credentials = { username: 'admin', password: 'password123' };

export const missingId = 999999999;

export function authCookie(token: string) {
  return { Cookie: `token=${token}` };
}

export const defaultBooking = {
  firstname: 'Jane',
  lastname: 'Tester',
  totalprice: 250,
  depositpaid: true,
  bookingdates: { checkin: '2026-12-20', checkout: '2026-12-27' },
  additionalneeds: 'Breakfast',
};


export const bookingChanges = {
  updated: { firstname: 'Updated', totalprice: 999, depositpaid: false },
};
