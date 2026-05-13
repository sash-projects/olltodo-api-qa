const { test, expect } = require('@playwright/test');

test.describe('API documentation', () => {
  test('Swagger documentation page is available', async ({ request }) => {
    const response = await request.get('/api/docs');

    expect(response.ok()).toBeTruthy();
    await expect(response).toHaveHeader(/content-type/, /text\/html/);

    const body = await response.text();
    expect(body).toContain('Swagger');
  });

  test('OpenAPI schema is available and contains key endpoints', async ({ request }) => {
    const response = await request.get('/api/openapi.json');

    expect(response.ok()).toBeTruthy();
    await expect(response).toHaveHeader(/content-type/, /application\/json/);

    const schema = await response.json();
    expect(schema).toHaveProperty('openapi');
    expect(schema).toHaveProperty('paths');

    const paths = Object.keys(schema.paths);
    expect(paths).toContain('/api/group/create');
    expect(paths).toContain('/api/group/{group_id}/create/tasklist');
    expect(paths).toContain('/api/tasklist/{tasklist_id}/create/task');
  });
});
