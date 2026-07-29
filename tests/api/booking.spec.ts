import { test, expect } from '@playwright/test';

/**
 * Level 3 starter: pure API tests using the `request` fixture.
 * Your jobs from here:
 *  1. Extract auth into a worker-scoped fixture (token per worker)
 *  2. Add zod schema validation on responses
 *  3. Cover full CRUD + negative cases (bad token, malformed body)
 */
test.describe('booking API', () => {
  test('creates and retrieves a booking', async ({ request }) => {
    const created = await request.post('/booking', {
      data: {
        firstname: 'Carlington',
        lastname: 'Tester',
        totalprice: 250,
        depositpaid: true,
        bookingdates: { checkin: '2026-08-01', checkout: '2026-08-05' },
      },
    });
    expect(created.ok()).toBeTruthy();
    const { bookingid } = await created.json();

    const fetched = await request.get(`/booking/${bookingid}`);
    expect(fetched.ok()).toBeTruthy();
    const body = await fetched.json();
    expect(body.firstname).toBe('Carlington');
    expect(body.totalprice).toBe(250);
  });

  test('rejects update without auth token', async ({ request }) => {
    const res = await request.put('/booking/1', {
      data: { firstname: 'Nope' },
    });
    expect(res.status()).toBe(403);
  });
});
