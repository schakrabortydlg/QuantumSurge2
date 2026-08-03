import { describe, expect, it } from "vitest";
import { masteryScore, recommendation } from "../lib/mastery";
describe("transparent mastery rules", () => {
  it("recommends remediation below 70", () => {
    const result = recommendation({accuracy:55,attempts:1,daysSincePractice:2,lessonComplete:false,domainWeight:28});
    expect(result.score).toBeLessThan(70); expect(result.level).toBe("Needs review");
  });
  it("credits recent completion and practice", () => {
    expect(masteryScore({accuracy:85,attempts:4,daysSincePractice:1,lessonComplete:true,domainWeight:12})).toBeGreaterThanOrEqual(85);
  });
});
