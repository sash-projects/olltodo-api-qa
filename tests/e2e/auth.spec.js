const { test, expect } = require('@playwright/test');

test.describe('Authentication and access control', () => {
  test('creating a group without authentication is rejected', async ({ request }) => {
    const response = await request.post('/api/group/create', {
      data: {
        name: 'QA Test Group',
      },
    });

    expect([401, 403]).toContain(response.status());
  });

  test('reading tasks without authentication is rejected', async ({ request }) => {
    const response = await request.get('/api/tasklist/1');

    expect([401, 403]).toContain(response.status());
  });

  test('creating a task without authentication is rejected', async ({ request }) => {
    const response = await request.post('/api/tasklist/1/create/task', {
      data: {
        title: 'Unauthorized task',
        performer: 1,
        priority: 2,
      },
    });

    expect([401, 403]).toContain(response.status());
  });
});
