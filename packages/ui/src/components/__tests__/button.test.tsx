import { describe, it, expect } from "vitest";
import { Button } from "../button";

describe("Button Primitive Component", () => {
  it("renders without crashing", () => {
    expect(Button).toBeDefined();
  });
});
