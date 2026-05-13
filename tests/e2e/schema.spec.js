const { test, expect } = require('@playwright/test');

test.describe('OpenAPI schema validation', () => {
  test('schema exposes task, group, tasklist and note operations', async ({ request }) => {
    const response = await request.get('/api/openapi.json');
    expect(response.ok()).toBeTruthy();

    const schema = await response.json();
    const paths = Object.keys(schema.paths).join(' ');

    expect(paths).toContain('/api/group/create');
    expect(paths).toContain('/api/tasklist/{tasklist_id}');
    expect(paths).toContain('/api/task/{task_id}/{action}');
    expect(paths).toContain('/api/tasklist/{tasklist_id}/create/note');
  });

  test('protected endpoints define expected HTTP methods', async ({ request }) => {
    const response = await request.get('/api/openapi.json');
    expect(response.ok()).toBeTruthy();

    const schema = await response.json();

    expect(schema.paths['/api/group/create']).toHaveProperty('post');
    expect(schema.paths['/api/tasklist/{tasklist_id}']).toHaveProperty('get');
    expect(schema.paths['/api/task/{task_id}/{action}']).toHaveProperty('patch');
    expect(schema.paths['/api/task/{task_id}/change/priority']).toHaveProperty('post');
  });
});
