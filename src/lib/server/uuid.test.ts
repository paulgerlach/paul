import { describe, expect, it } from "vitest";
import { z } from "zod";
import { uuidv7 } from "./uuid";

describe("uuidv7", () => {
	it("is a valid version 7 UUID, also for the offer's `ref` schema", () => {
		for (let i = 0; i < 200; i++) {
			const id = uuidv7();
			expect(id).toMatch(
				/^[0-9a-f]{8}-[0-9a-f]{4}-7[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
			);
			expect(z.uuid().safeParse(id).success).toBe(true);
		}
	});

	it("starts with the time (RFC 9562's example)", () => {
		expect(uuidv7(0x017f22e279b0)).toMatch(/^017f22e2-79b0-7/);
	});

	it("sorts by creation time", () => {
		const t = Date.UTC(2026, 11, 17);
		const ids = [0, 1, 255, 256, 65_536, 86_400_000].map((d) => uuidv7(t + d));
		expect([...ids].reverse().sort()).toEqual(ids);
	});

	it("differs within a millisecond", () => {
		const ids = Array.from({ length: 1000 }, () => uuidv7(1));
		expect(new Set(ids).size).toBe(1000);
	});
});
