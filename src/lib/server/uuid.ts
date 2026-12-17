import { randomBytes } from "node:crypto";

/**
 * A UUIDv7 (RFC 9562): 48 bits of Unix milliseconds, then 74 random bits, so
 * ids sort by creation time, as text and in Postgres (ids of the same
 * millisecond in any order). It shows when it was made: never use it as a
 * secret. Node 22 and Postgres 15 have no generator of their own.
 */
export function uuidv7(now = Date.now()) {
	const b = randomBytes(16);
	b.writeUIntBE(now, 0, 6);
	b[6] = (b[6] & 0x0f) | 0x70;
	b[8] = (b[8] & 0x3f) | 0x80;
	return b
		.toString("hex")
		.replace(/^(.{8})(.{4})(.{4})(.{4})(.{12})$/, "$1-$2-$3-$4-$5");
}
