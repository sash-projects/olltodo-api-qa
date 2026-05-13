const { test, expect } = require('@playwright/test');

test.describe('Server health', () => {
  test('admin page responds', async ({ request }) => {
    const response = await request.get('/admin/');

    expect([200, 302]).toContain(response.status());
  });

  test('unknown route returns not found', async ({ request }) => {
    const response = await request.get('/unknown-test-route');

    expect(response.status()).toBe(404);
  });
});
