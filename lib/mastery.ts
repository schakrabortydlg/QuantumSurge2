import { domains } from "./curriculum";

export type MasteryInput = { accuracy: number; attempts: number; daysSincePractice: number; lessonComplete: boolean; domainWeight: number };
export function masteryScore(input: MasteryInput) {
  const consistency = Math.min(input.attempts * 3, 12);
  const lesson = input.lessonComplete ? 8 : 0;
  const recency = input.daysSincePractice > 14 ? -8 : input.daysSincePractice > 7 ? -4 : 0;
  return Math.max(0, Math.min(100, Math.round(input.accuracy * 0.8 + consistency + lesson + recency)));
}
export function recommendation(input: MasteryInput) {
  const score = masteryScore(input);
  const level = score < 70 ? "Needs review" : score < 85 ? "Building confidence" : "Strong";
  const action = score < 70 ? "a foundational lesson and targeted practice" : score < 85 ? "guided practice and a short review" : "mixed review with a more challenging scenario";
  return { score, level, action, explanation: `Recommended because this is a ${input.domainWeight}% exam area and your current evidence places it at ${score}%.` };
}
export function buildSixWeekPlan(weeklyHours = 6) {
  const focus = ["Build foundations", "Spot threats", "Design resilient systems", "Practice security operations", "Manage risk and review", "Consolidate and checkpoint"];
  return focus.map((goal, index) => ({ week: index + 1, goal, hours: weeklyHours, focus: domains[index === 0 ? 0 : index === 1 ? 1 : index === 2 ? 2 : index === 3 ? 3 : 4].title }));
}
