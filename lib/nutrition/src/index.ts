/**
 * Shared calorie and macro maths for the website, the API and (later) the
 * mobile app. The formulas are the ones the app already ships in
 * `artifacts/dieta-ai/lib/nutrition.ts` (Mifflin-St Jeor BMR, activity
 * multiplier, ±0.5 kg/week by default, rounding to 10 kcal, protein 2.0/1.8 g
 * per kg, fat 25 %, carbs the rest).
 *
 * Protein (2026-12, website and API only): counted on the weight at BMI 25 when the
 * customer is heavier (extra kilos are mostly fat, not muscle) and never more than
 * 30 % of the calories. Per kg of today's weight a 98 kg customer got 196 g — half of
 * a 1 600 kcal day — next to a ration with 110 g.
 *
 * Safety rules (2026-12): the floor is the BMR, never under 1200 kcal for women /
 * 1500 for men (weight × 20 gave 1100 kcal to a 55 kg woman — below what her
 * body burns at rest); the app uses the same floor. The website and the API
 * also cap the daily deficit / surplus at 20 % of TDEE (a flat 550 kcal is a
 * third of a small woman's day); the app lets the user pick the pace instead
 * and its speed screen keeps that pace above the floor.
 */

export type Gender = "erkak" | "ayol";
export type Goal = "oshirish" | "saqlash" | "ozish";

export interface NutritionInput {
  gender?: Gender;
  goal?: Goal;
  /** Age in whole years. */
  age: number;
  /** cm */
  height: number;
  /** kg */
  weight: number;
  /** Activity multiplier (1.2 … 1.725). Defaults to 1.375 like the app. */
  activityLevel?: number;
  /** kg per week, defaults to 0.5 like the app. */
  speedKgPerWeek?: number;
  /** kg the customer wants to reach; only for the time-to-goal estimate. */
  targetWeight?: number;
}

export interface NutritionResult {
  bmr: number;
  tdee: number;
  calories: number;
  protein: number;
  fat: number;
  carbs: number;
  minCalories: number;
  isCaloriesClamped: boolean;
  /** kcal a day that keeps today's weight (TDEE, rounded to 10). */
  maintenance: number;
  /** Real pace at `calories`: kg a week (0 when keeping weight). */
  weeklyKg: number;
  /** Weeks to reach `targetWeight` at that pace; null without a target or a pace. */
  weeksToGoal: number | null;
  bmi: number;
  bmiCategory: BmiCategory;
}

/** Body-mass index (WHO): weight / height², one decimal. */
export type BmiCategory = "ozgin" | "normal" | "ortiqcha" | "semizlik";
export const BMI_LIMITS = { underweight: 18.5, overweight: 25, obese: 30 } as const;
export function bmiOf(weight: number, height: number): number {
  return Math.round((weight / (height / 100) ** 2) * 10) / 10;
}
export function bmiCategory(bmi: number): BmiCategory {
  return bmi < BMI_LIMITS.underweight ? "ozgin" : bmi < BMI_LIMITS.overweight ? "normal" : bmi < BMI_LIMITS.obese ? "ortiqcha" : "semizlik";
}
/** Healthy weight for a height: BMI 18.5–24.9, whole kg inside the range. */
export function healthyWeight(height: number): { min: number; max: number } {
  const m2 = (height / 100) ** 2;
  return { min: Math.ceil(18.5 * m2), max: Math.floor(24.9 * m2) };
}
/**
 * A goal that does not fit the body: gaining weight while overweight (BMI 25–30: a warning, an
 * athlete may still build muscle) or obese (BMI ≥ 30), or losing it while underweight
 * (BMI < 18.5). The website does not offer the last two.
 */
export type GoalMismatch = "gain_overweight" | "gain_obese" | "lose_underweight";
export function goalMismatch(goal: Goal | null | undefined, bmi: number): GoalMismatch | null {
  if (goal === "oshirish" && bmi >= BMI_LIMITS.obese) return "gain_obese";
  if (goal === "oshirish" && bmi >= BMI_LIMITS.overweight) return "gain_overweight";
  if (goal === "ozish" && bmi < BMI_LIMITS.underweight) return "lose_underweight";
  return null;
}

/** The activity choices the app and the website offer. */
export const ACTIVITY_LEVELS = [1.2, 1.375, 1.55, 1.725] as const;

/** Protein never takes more than this share of the day's calories. */
export const PROTEIN_MAX_SHARE = 0.3;

/**
 * Grams of protein a day: 2.0 g (losing weight) / 1.8 g per kg of the reference weight —
 * today's weight, or the weight at BMI 25 when heavier — capped at 30 % of the calories.
 */
export function proteinTarget(calories: number, weight: number, goal: Goal | undefined, height?: number): number {
  const perKg = goal === "ozish" ? 2.0 : 1.8;
  const ref = height && height > 0 ? Math.min(weight, 25 * (height / 100) ** 2) : weight;
  return Math.round(Math.min(ref * perKg, (calories * PROTEIN_MAX_SHARE) / 4));
}

/** Splits a daily calorie target into grams of protein, carbs and fat. */
export function macrosForCalories(
  calories: number,
  weight: number,
  goal: Goal | undefined,
  height?: number,
): { protein: number; carbs: number; fat: number } {
  const protein = proteinTarget(calories, weight, goal, height);
  const fat = Math.round((calories * 0.25) / 9);
  const carbs = Math.max(Math.round((calories - protein * 4 - fat * 9) / 4), 0);
  return { protein, carbs, fat };
}

/** The biggest daily deficit / surplus, as a share of TDEE. */
export const MAX_DELTA_SHARE = 0.2;

export function calculateNutrition(input: NutritionInput): NutritionResult {
  const weight = input.weight;
  const height = input.height;
  const age = Math.max(Math.round(input.age), 14);
  const isMale = input.gender !== "ayol";
  const goal = input.goal ?? "ozish";
  const speed = input.speedKgPerWeek && input.speedKgPerWeek > 0 ? input.speedKgPerWeek : 0.5;

  const bmr = isMale ? 10 * weight + 6.25 * height - 5 * age + 5 : 10 * weight + 6.25 * height - 5 * age - 161;
  const activity = input.activityLevel && input.activityLevel > 0 ? input.activityLevel : 1.375;
  const tdee = bmr * activity;

  const dailyDelta = Math.min((speed * 7700) / 7, tdee * MAX_DELTA_SHARE);
  let calories = goal === "ozish" ? tdee - dailyDelta : goal === "oshirish" ? tdee + dailyDelta : tdee;

  // Never below what the body burns at rest, nor the usual 1200 / 1500 kcal minimum (capped by TDEE).
  const minCal = Math.min(Math.max(bmr, isMale ? 1500 : 1200), tdee);
  const rawCalories = calories;
  calories = Math.max(calories, minCal);
  calories = Math.round(calories / 10) * 10;

  const { protein, carbs, fat } = macrosForCalories(calories, weight, goal, height);
  const maintenance = Math.round(tdee / 10) * 10;
  const weeklyKg = goal === "saqlash" ? 0 : Math.round((Math.abs(calories - maintenance) * 7 / 7700) * 100) / 100;
  const diff = input.targetWeight != null ? Math.abs(input.targetWeight - weight) : 0;
  const bmi = bmiOf(weight, height);
  return {
    bmr: Math.round(bmr),
    tdee: Math.round(tdee),
    calories,
    protein,
    fat,
    carbs,
    minCalories: Math.round(minCal),
    isCaloriesClamped: rawCalories < minCal,
    maintenance,
    weeklyKg,
    weeksToGoal: diff > 0 && weeklyKg >= 0.05 ? Math.ceil(diff / weeklyKg) : null,
    bmi,
    bmiCategory: bmiCategory(bmi),
  };
}

export type RationId = "ozish" | "balans" | "sport";
export type Sku = 1200 | 1400 | 1600 | 1900 | 2200 | 2500 | 2800;

export interface RationMatch {
  ration: RationId;
  /** The kitchen's calorie SKU the customer gets. */
  sku: Sku;
}

/**
 * The kitchen cooks one weekly menu; the six SKUs are its portion sizes, and the ration
 * (Ozish / Balans / Sport) is the price tier a SKU belongs to.
 */
export const SKUS: readonly Sku[] = [1200, 1400, 1600, 1900, 2200, 2500, 2800];
export function rationOfSku(sku: Sku): RationId {
  return sku <= 1400 ? "ozish" : sku <= 1900 ? "balans" : "sport";
}

/** A SKU for losing weight stays at least 10 % under TDEE; one for gaining at least 10 % over it. */
const SKU_MARGIN = 0.1;

/**
 * Website recommendation: the SKU nearest to the customer's own calorie target, from all of them.
 * The goal only sets the direction: someone losing weight gets a SKU at least 10 % under what
 * they burn (TDEE), someone gaining one at least 10 % over it. Without the TDEE the target
 * itself is the limit (± 50 kcal).
 */
export function matchRationForGoal(goal: Goal | null | undefined, calories: number, tdee?: number): RationMatch {
  let pool: readonly Sku[] = SKUS;
  if (goal === "ozish") pool = SKUS.filter((k) => k <= (tdee ? tdee * (1 - SKU_MARGIN) : calories + 50));
  else if (goal === "oshirish") pool = SKUS.filter((k) => k >= (tdee ? tdee * (1 + SKU_MARGIN) : calories - 50));
  if (pool.length === 0) pool = goal === "oshirish" ? [SKUS[SKUS.length - 1]!] : [SKUS[0]!];
  const sku = pool.reduce((best, k) => (Math.abs(k - calories) < Math.abs(best - calories) ? k : best));
  return { ration: rationOfSku(sku), sku };
}

/** Calories only, no goal: the nearest SKU. */
export function matchRation(calories: number): RationMatch {
  return matchRationForGoal(null, calories);
}
