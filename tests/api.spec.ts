import { test, expect } from "@playwright/test";

const BASE_URL = "https://jsonplaceholder.typicode.com";

test.describe("GET /posts", () => {
  test("should return 200 and an array of posts", async ({ request }) => {
    const response = await request.get(`${BASE_URL}/posts`);
    expect(response.status()).toBe(200);

    const body = await response.json();
    expect(Array.isArray(body)).toBeTruthy();
    expect(body.length).toBeGreaterThan(0);
  });

  test("should return a single post with correct fields", async ({
    request,
  }) => {
    const response = await request.get(`${BASE_URL}/posts/1`);
    expect(response.status()).toBe(200);

    const body = await response.json();
    expect(body).toHaveProperty("id");
    expect(body).toHaveProperty("title");
    expect(body).toHaveProperty("body");
    expect(body).toHaveProperty("userId");
  });
});

test.describe("POST /posts", () => {
  test("should create a new post and return 201", async ({ request }) => {
    const response = await request.post(`${BASE_URL}/posts`, {
      data: {
        title: "Test Post",
        body: "This is a test post body",
        userId: 1,
      },
    });
    expect(response.status()).toBe(201);

    const body = await response.json();
    expect(body).toHaveProperty("id");
    expect(body.title).toBe("Test Post");
  });
});

test.describe("PUT /posts", () => {
  test("should update a post and return 200", async ({ request }) => {
    const response = await request.put(`${BASE_URL}/posts/1`, {
      data: {
        id: 1,
        title: "Updated Title",
        body: "Updated body content",
        userId: 1,
      },
    });
    expect(response.status()).toBe(200);

    const body = await response.json();
    expect(body.title).toBe("Updated Title");
  });
});

test.describe("DELETE /posts", () => {
  test("should delete a post and return 200", async ({ request }) => {
    const response = await request.delete(`${BASE_URL}/posts/1`);
    expect(response.status()).toBe(200);
  });
});

test.describe("Negative tests", () => {
  test("should return 404 for a non-existent post", async ({ request }) => {
    const response = await request.get(`${BASE_URL}/posts/99999`);
    expect(response.status()).toBe(404);
  });

  test("should return 404 for an invalid endpoint", async ({ request }) => {
    const response = await request.get(`${BASE_URL}/invalidendpoint`);
    expect(response.status()).toBe(404);
  });
});
