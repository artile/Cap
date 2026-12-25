import { S3Client } from "@aws-sdk/client-s3";
import { createS3BucketAccess } from "@cap/web-backend/src/S3Buckets/S3BucketAccess";
import { S3BucketClientProvider } from "@cap/web-backend/src/S3Buckets/S3BucketClientProvider";
import { makeS3Access } from "@cap/web-backend/src/Storage";
import { Effect } from "effect";
import { describe, expect, it, vi } from "vitest";

vi.mock("server-only", () => ({}));

const client = new S3Client({
	endpoint: process.env.TEST_S3_ENDPOINT ?? "http://127.0.0.1:9000",
	region: "us-east-1",
	forcePathStyle: true,
	credentials: {
		accessKeyId: process.env.TEST_S3_KEY ?? "test",
		secretAccessKey: process.env.TEST_S3_SECRET ?? "test-secret",
	},
});

const target = (input: { singleUseBytes?: number }) =>
	Effect.gen(function* () {
		const access = makeS3Access(yield* createS3BucketAccess);
		return yield* access.createUploadTarget(
			`owner/video-${Math.random().toString(36).slice(2)}/raw-upload.mp4`,
			{
				contentType: "video/mp4",
				method: "put",
				unsignedContentType: true,
				...input,
			},
		);
	}).pipe(
		Effect.provideService(S3BucketClientProvider, {
			getInternal: Effect.succeed(client),
			getPublic: Effect.succeed(client),
			bucket: process.env.TEST_S3_BUCKET ?? "cap",
			isPathStyle: true,
		}),
		Effect.runPromise,
	);

describe("single-use upload address", () => {
	it("signs the size and one use, and lives ten minutes", async () => {
		const upload = await target({ singleUseBytes: 11 });
		if (upload.type !== "put") throw new Error("not a PUT address");
		const query = new URL(upload.url).searchParams;
		expect(query.get("X-Amz-SignedHeaders")).toBe(
			"content-length;host;if-none-match",
		);
		expect(query.get("X-Amz-Expires")).toBe("600");
		expect(upload.headers).toEqual({
			"Content-Type": "video/mp4",
			"If-None-Match": "*",
		});
	});

	it("stays as it was for a client that names no size", async () => {
		const upload = await target({});
		if (upload.type !== "put") throw new Error("not a PUT address");
		const query = new URL(upload.url).searchParams;
		expect(query.get("X-Amz-SignedHeaders")).toBe("host");
		expect(query.get("X-Amz-Expires")).toBe("1800");
	});

	// Against a real S3 server: TEST_S3_ENDPOINT, TEST_S3_KEY, TEST_S3_SECRET, TEST_S3_BUCKET.
	it.skipIf(!process.env.TEST_S3_ENDPOINT)(
		"the storage refuses another size, a missing header and a second file",
		async () => {
			const upload = await target({ singleUseBytes: 11 });
			if (upload.type !== "put") throw new Error("not a PUT address");
			const put = (body: string, headers: Record<string, string>) =>
				fetch(upload.url, { method: "PUT", body, headers }).then(
					(response) => response.status,
				);
			expect(await put("hello world!", upload.headers)).toBe(403);
			// 403 from S3 and R2, 400 from MinIO.
			expect(await put("hello world", {})).toBeGreaterThanOrEqual(400);
			expect(await put("hello world", upload.headers)).toBe(200);
			expect(await put("other words", upload.headers)).toBe(412);
		},
	);
});
