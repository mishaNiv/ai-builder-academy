import { describe, expect, it } from "vitest";
import { betterAuth } from "better-auth";
import { memoryAdapter } from "better-auth/adapters/memory";
import { MIN_PASSWORD_LENGTH } from "./password-policy";
import { ageSchema, industrySchema, learningReasonSchema, nameSchema, registrationFields } from "./registration";

describe("registration profile validation", () => {
  it("accepts a whole-number age and rejects invalid ages", () => {
    expect(ageSchema.safeParse(30).success).toBe(true);
    for (const age of [0, -1, 150.5, 151, "30"]) {
      expect(ageSchema.safeParse(age).success).toBe(false);
    }
  });

  describe("sign-up profile fields", () => {
    it("allows an omitted learning reason but still requires an industry", async () => {
      const records = { user: [], session: [], account: [], verification: [] };
      const auth = betterAuth({
        database: memoryAdapter(records),
        secret: "test-secret-for-registration-only-12345",
        baseURL: "http://localhost:3000",
        emailAndPassword: { enabled: true, minPasswordLength: MIN_PASSWORD_LENGTH },
        user: { additionalFields: registrationFields },
      });
      const signUp = (profile: Record<string, unknown>) => auth.handler(new Request(
        "http://localhost:3000/api/auth/sign-up/email",
        {
          method: "POST",
          headers: { "content-type": "application/json", origin: "http://localhost:3000" },
          body: JSON.stringify({
            name: "Test Learner",
            email: "test@example.test",
            password: "temporary-test-password",
            age: 30,
            ...profile,
          }),
        },
      ));

      expect((await signUp({})).status).toBe(400);
      expect((await signUp({ industry: "Tech", password: "1234567" })).status).toBe(400);
      expect(records.user).toHaveLength(0);
      expect((await signUp({ industry: "Tech", password: "12345678" })).status).toBe(200);
      expect(records.user).toHaveLength(1);
      expect(records.user[0]).toMatchObject({ industry: "Tech" });
      expect(records.user[0]).not.toHaveProperty("learningReason");
    });
  });

  it("trims profile answers and rejects blank or oversized answers", () => {
    expect(nameSchema.parse("  Learner  ")).toBe("Learner");
    expect(nameSchema.safeParse("  ").success).toBe(false);
    expect(industrySchema.parse("  Education  ")).toBe("Education");
    expect(learningReasonSchema.parse("  Build useful apps  ")).toBe("Build useful apps");
    expect(industrySchema.safeParse("  ").success).toBe(false);
    expect(industrySchema.safeParse("x".repeat(121)).success).toBe(false);
    expect(learningReasonSchema.safeParse("  ").success).toBe(false);
    expect(learningReasonSchema.safeParse("x".repeat(1001)).success).toBe(false);
  });
});
