import { describe, expect, it } from "vitest";
import { getModel } from "../src/compat.ts";

describe("Xiaomi MiMo models", () => {
	it.each(["mimo-v2.6-pro-ultraspeed"] as const)("keeps %s on the API billing provider", (modelId) => {
		expect(getModel("xiaomi", modelId)).toBeDefined();
	});
});
