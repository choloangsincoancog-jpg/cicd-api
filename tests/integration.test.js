const request = require("supertest");
const app = require("../src/app");

describe("Integration Tests: API Endpoints", () => {
  test("GET /health returns 200 OK", async () => {
    const res = await request(app).get("/health");
    expect(res.statusCode).toBe(200);
    expect(res.body.status).toBe("OK");
  });

  test("POST /api/discount returns calculated price", async () => {
    const res = await request(app)
      .post("/api/discount")
      .send({ price: 200, discount: 10 });
    expect(res.statusCode).toBe(200);
    expect(res.body.finalPrice).toBe(180);
  });
});