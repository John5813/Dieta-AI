import type { UserProfile } from "@/context/AppContext";
import { dateMonth } from "@/lib/i18n";

export interface NutritionPlan {
  bmr: number;
  tdee: number;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  proteinPct: number;
  carbsPct: number;
  fatPct: number;
  waterMl: number;
  bmi: number;
  bmiCategory: string;
  weeksToGoal: number;
  goalDate: Date;
  weeklyDeltaKg: number;
  ageYears: number;
  minCalories: number;
  isCaloriesClamped: boolean;
}

export function calculateAge(birth?: { year: number; month: number; day: number }): number {
  if (!birth) return 30;
  const now = new Date();
  let age = now.getFullYear() - birth.year;
  // birth.month is 0-based (0 = yanvar), same as Date#getMonth.
  const m = now.getMonth() - birth.month;
  if (m < 0 || (m === 0 && now.getDate() < birth.day)) age--;
  return Math.max(age, 14);
}

/** Splits a daily calorie target into grams of protein, carbs and fat. */
export function macrosForCalories(
  calories: number,
  weight: number,
  goal: UserProfile["goal"] | undefined,
): { protein: number; carbs: number; fat: number } {
  // Protein: 2.0 g/kg cut, 1.8 maintain, 1.8 bulk
  const proteinPerKg = goal === "ozish" ? 2.0 : 1.8;
  const protein = Math.round(weight * proteinPerKg);
  // Fat: 25% of calories
  const fat = Math.round((calories * 0.25) / 9);
  // Carbs: rest
  const carbs = Math.max(Math.round((calories - protein * 4 - fat * 9) / 4), 0);
  return { protein, carbs, fat };
}

export function calculatePlan(profile: Partial<UserProfile>): NutritionPlan {
  const weight = profile.currentWeight ?? 75;
  const goalKind = profile.goal ?? "ozish";
  const fallbackTarget =
    goalKind === "ozish" ? weight - 5 : goalKind === "oshirish" ? weight + 5 : weight;
  const target = profile.targetWeight ?? fallbackTarget;
  const height = profile.height ?? 170;
  const age = calculateAge(profile.birthDate);
  const isMale = profile.gender !== "ayol";
  const goal = goalKind;
  const speed = profile.speedKgPerWeek && profile.speedKgPerWeek > 0
    ? profile.speedKgPerWeek
    : 0.5;

  // Mifflin-St Jeor BMR
  const bmr = isMale
    ? 10 * weight + 6.25 * height - 5 * age + 5
    : 10 * weight + 6.25 * height - 5 * age - 161;

  // Activity multiplier from profile (default: light activity)
  const activity = profile.activityLevel && profile.activityLevel > 0
    ? profile.activityLevel
    : 1.375;
  const tdee = bmr * activity;

  // 1 kg fat ≈ 7700 kcal -> daily delta
  const dailyDelta = (speed * 7700) / 7;

  let calories: number;
  let weeklyDeltaKg: number;
  if (goal === "ozish") {
    calories = tdee - dailyDelta;
    weeklyDeltaKg = -speed;
  } else if (goal === "oshirish") {
    calories = tdee + dailyDelta;
    weeklyDeltaKg = speed;
  } else {
    calories = tdee;
    weeklyDeltaKg = 0;
  }

  // Safety floor: never below the resting expenditure (BMR), nor 1200 kcal (women) / 1500 kcal (men);
  // capped by TDEE. Same floor as @workspace/nutrition (website, API). The speed screen keeps the chosen
  // pace above it, so the app needs no extra deficit cap.
  const minCal = Math.min(Math.max(bmr, isMale ? 1500 : 1200), tdee);
  const rawCalories = calories;
  calories = Math.max(calories, minCal);
  const isCaloriesClamped = rawCalories < minCal;
  calories = Math.round(calories / 10) * 10;

  const { protein, carbs, fat } = macrosForCalories(calories, weight, goal);

  const proteinKcal = protein * 4;
  const fatKcal = fat * 9;
  const carbsKcal = carbs * 4;
  const totalKcal = proteinKcal + fatKcal + carbsKcal;
  const proteinPct = Math.round((proteinKcal / totalKcal) * 100);
  const fatPct = Math.round((fatKcal / totalKcal) * 100);
  const carbsPct = 100 - proteinPct - fatPct;

  // Water: 35 ml per kg
  const waterMl = Math.round((weight * 35) / 50) * 50;

  // BMI
  const heightM = height / 100;
  const bmi = +(weight / (heightM * heightM)).toFixed(1);
  let bmiCategory = "Normal";
  if (bmi < 18.5) bmiCategory = "Vazn kam";
  else if (bmi < 25) bmiCategory = "Normal";
  else if (bmi < 30) bmiCategory = "Ortiqcha";
  else bmiCategory = "Semizlik";

  // Weeks to goal
  const diff = Math.abs(target - weight);
  const weeksToGoal = goal === "saqlash" || speed === 0 ? 0 : Math.ceil(diff / speed);
  const goalDate = new Date();
  goalDate.setDate(goalDate.getDate() + weeksToGoal * 7);

  return {
    bmr: Math.round(bmr),
    tdee: Math.round(tdee),
    calories,
    protein,
    carbs,
    fat,
    proteinPct,
    carbsPct,
    fatPct,
    waterMl,
    bmi,
    bmiCategory,
    weeksToGoal,
    goalDate,
    weeklyDeltaKg,
    ageYears: age,
    minCalories: Math.round(minCal),
    isCaloriesClamped,
  };
}

export function formatUzDate(d: Date): string {
  return `${d.getDate()} ${dateMonth(d.getMonth())} ${d.getFullYear()}`;
}
