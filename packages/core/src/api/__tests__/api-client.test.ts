import { describe, it, expect } from "vitest";
import { ApiClient, ApiError } from "../api-client";

describe("ApiClient", () => {
  it("instantiates correctly", () => {
    const client = new ApiClient("https://api.example.com");
    expect(client).toBeInstanceOf(ApiClient);
  });

  it("constructs ApiError correctly", () => {
    const error = new ApiError("Unauthorized", 401, { code: "AUTH_FAILED" });
    expect(error.message).toBe("Unauthorized");
    expect(error.status).toBe(401);
    expect(error.data).toEqual({ code: "AUTH_FAILED" });
  });
});
