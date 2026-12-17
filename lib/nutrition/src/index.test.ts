// Run: pnpm --filter @workspace/nutrition test   (node --experimental-strip-types --test)
import assert from "node:assert/strict";
import { test } from "node:test";
import { PROTEIN_MAX_SHARE, SKUS, bmiCategory, bmiOf, calculateNutrition, goalMismatch, healthyWeight, matchRationForGoal, proteinTarget, rationOfSku, type Goal, type Gender } from "./index.ts";

const ACT = [1.2, 1.375, 1.55, 1.725];

/** [what, gender, goal, age, height, weight, activity index, expected kcal, expected SKU] */
const CASES: [string, Gender, Goal, number, number, number, number, number, number][] = [
  ["man 85 kg, moderate, losing weight", "erkak", "ozish", 35, 175, 85, 2, 2200, 2200],
  ["man 90 kg, light, losing weight", "erkak", "ozish", 30, 178, 90, 1, 2050, 1900],
  ["man 80 kg, moderate, keeping weight", "erkak", "saqlash", 30, 180, 80, 2, 2760, 2800],
  ["man 70 kg, very active, gaining", "erkak", "oshirish", 25, 180, 70, 3, 3490, 2800],
  ["woman 55 kg, sedentary, losing weight", "ayol", "ozish", 25, 160, 55, 0, 1260, 1200],
  ["woman 70 kg, sedentary, losing weight", "ayol", "ozish", 30, 165, 70, 0, 1420, 1400],
  ["woman 60 kg, sedentary, losing weight", "ayol", "ozish", 45, 160, 60, 0, 1210, 1200],
  ["woman 60 kg, light, keeping weight", "ayol", "saqlash", 30, 165, 60, 1, 1820, 1900],
  ["woman 75 kg, moderate, losing weight", "ayol", "ozish", 32, 168, 75, 2, 1830, 1900],
];

for (const [what, gender, goal, age, height, weight, act, kcal, sku] of CASES) {
  test(what, () => {
    const r = calculateNutrition({ gender, goal, age, height, weight, activityLevel: ACT[act] });
    assert.equal(r.calories, kcal);
    assert.equal(matchRationForGoal(goal, r.calories, r.tdee).sku, sku);
  });
}

test("never below BMR nor 1200 / 1500 kcal, never above TDEE when losing", () => {
  for (const gender of ["erkak", "ayol"] as const)
    for (let age = 16; age <= 80; age += 8)
      for (let height = 140; height <= 210; height += 10)
        for (let weight = 40; weight <= 180; weight += 10)
          for (const activityLevel of ACT) {
            const r = calculateNutrition({ gender, goal: "ozish", age, height, weight, activityLevel });
            const floor = Math.min(Math.max(r.bmr, gender === "erkak" ? 1500 : 1200), r.tdee);
            assert.ok(r.calories >= floor - 5, `${gender} ${age} ${height} ${weight}: ${r.calories} < ${floor}`);
            assert.ok(r.calories <= r.tdee + 5);
            assert.ok(r.tdee - r.calories <= r.tdee * 0.2 + 10, "deficit over 20 %");
          }
});

test("SKU follows the goal's direction", () => {
  for (let kcal = 1000; kcal <= 3500; kcal += 10) {
    const tdee = kcal / 0.8;
    const lose = matchRationForGoal("ozish", kcal, tdee).sku;
    const gain = matchRationForGoal("oshirish", kcal, kcal / 1.2).sku;
    const keep = matchRationForGoal("saqlash", kcal, kcal).sku;
    if (tdee * 0.9 >= 1200) assert.ok(lose <= tdee * 0.9, `losing ${kcal} → ${lose}`);
    if (kcal / 1.2 * 1.1 <= 2800) assert.ok(gain >= kcal / 1.2 * 1.1, `gaining ${kcal} → ${gain}`);
    // Not further from the target than needed: no allowed SKU is nearer.
    for (const k of SKUS) if (k <= tdee * 0.9) assert.ok(Math.abs(lose - kcal) <= Math.abs(k - kcal));
    // Keeping weight: the nearest SKU of all.
    for (const k of SKUS) assert.ok(Math.abs(keep - kcal) <= Math.abs(k - kcal));
  }
});

test("each SKU belongs to one ration", () => {
  assert.deepEqual(SKUS.map(rationOfSku), ["ozish", "ozish", "balans", "balans", "sport", "sport", "sport"]);
});

test("BMI on the WHO scale", () => {
  assert.equal(bmiOf(93, 180), 28.7);
  assert.deepEqual([17, 18.5, 24.9, 25, 29.9, 30].map(bmiCategory), ["ozgin", "normal", "normal", "ortiqcha", "ortiqcha", "semizlik"]);
  assert.deepEqual(healthyWeight(180), { min: 60, max: 80 });
});

test("goal that does not fit the body", () => {
  assert.equal(goalMismatch("oshirish", 28.7), "gain_overweight");
  assert.equal(goalMismatch("oshirish", 30.9), "gain_obese");
  assert.equal(goalMismatch("ozish", 18.4), "lose_underweight");
  assert.equal(goalMismatch("ozish", 28.7), null);
  assert.equal(goalMismatch("saqlash", 35), null);
});

test("maintenance, pace and weeks to the target weight", () => {
  const r = calculateNutrition({ gender: "erkak", goal: "ozish", age: 30, height: 180, weight: 93, activityLevel: 1.55, targetWeight: 80 });
  assert.equal(r.maintenance, 2960);
  assert.equal(r.calories, 2410);
  assert.equal(r.weeklyKg, 0.5);
  assert.equal(r.weeksToGoal, 26);
  assert.equal(r.bmiCategory, "ortiqcha");
  const keep = calculateNutrition({ gender: "ayol", goal: "saqlash", age: 30, height: 165, weight: 60, activityLevel: 1.375 });
  assert.equal(keep.calories, keep.maintenance);
  assert.equal(keep.weeksToGoal, null);
});

test("protein: weight at BMI 25 for heavier people, at most 30 % of the calories", () => {
  // 98 kg, 165 cm, losing weight: per kg of today's weight this was 196 g.
  const r = calculateNutrition({ gender: "ayol", goal: "ozish", age: 35, height: 165, weight: 98, activityLevel: 1.375 });
  assert.ok(r.protein <= 140, `${r.protein} g`);
  assert.ok(r.protein * 4 <= r.calories * PROTEIN_MAX_SHARE + 2);
  // A healthy weight keeps the usual 2.0 g / 1.8 g per kg unless the 30 % cap is lower.
  assert.equal(proteinTarget(2500, 70, "ozish", 180), 140);
  assert.equal(proteinTarget(2500, 70, "saqlash", 180), 126);
  assert.equal(proteinTarget(1200, 60, "ozish", 165), 90); // 120 g would be 40 % of 1 200 kcal
  for (const gender of ["erkak", "ayol"] as const)
    for (const goal of ["ozish", "saqlash", "oshirish"] as const)
      for (let height = 140; height <= 210; height += 10)
        for (let weight = 40; weight <= 180; weight += 10) {
          const n = calculateNutrition({ gender, goal, age: 30, height, weight, activityLevel: 1.375 });
          assert.ok(n.protein * 4 <= n.calories * PROTEIN_MAX_SHARE + 2, `${gender} ${goal} ${height} ${weight}`);
          assert.ok(n.protein <= Math.max(weight, 25 * (height / 100) ** 2) * 2 + 1);
          assert.ok(n.carbs >= 0);
        }
});
