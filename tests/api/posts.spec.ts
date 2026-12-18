import { test, expect } from '@playwright/test';

/**
 * API tests against JSONPlaceholder, a public fake REST API.
 * Note: writes are simulated by the service (nothing is persisted),
 * so assertions check status + echoed payload, not read-after-write.
 */
const API = process.env.API_URL ?? 'https://jsonplaceholder.typicode.com';

test.describe('posts API', () => {
  test('GET /posts/1 returns a well-formed post', async ({ request }) => {
    const res = await request.get(`${API}/posts/1`);
    expect(res.ok()).toBeTruthy();
    const body = await res.json();
    expect(body).toMatchObject({ id: 1, userId: expect.any(Number) });
    expect(typeof body.title).toBe('string');
    expect(body.title.length).toBeGreaterThan(0);
  });

  test('GET /posts?userId=1 filters by user', async ({ request }) => {
    const res = await request.get(`${API}/posts`, { params: { userId: 1 } });
    expect(res.ok()).toBeTruthy();
    const posts = await res.json();
    expect(posts.length).toBeGreaterThan(0);
    for (const post of posts) expect(post.userId).toBe(1);
  });

  test('POST /posts creates a post (201, payload echoed)', async ({ request }) => {
    const payload = { title: 'qa framework smoke', body: 'created by playwright', userId: 1 };
    const res = await request.post(`${API}/posts`, { data: payload });
    expect(res.status()).toBe(201);
    expect(await res.json()).toMatchObject(payload);
  });

  test('PUT /posts/1 updates a post', async ({ request }) => {
    const payload = { id: 1, title: 'updated', body: 'updated body', userId: 1 };
    const res = await request.put(`${API}/posts/1`, { data: payload });
    expect(res.ok()).toBeTruthy();
    expect(await res.json()).toMatchObject(payload);
  });

  test('DELETE /posts/1 succeeds', async ({ request }) => {
    const res = await request.delete(`${API}/posts/1`);
    expect(res.ok()).toBeTruthy();
  });

  test('GET an unknown post returns 404', async ({ request }) => {
    const res = await request.get(`${API}/posts/999999`);
    expect(res.status()).toBe(404);
  });
});
