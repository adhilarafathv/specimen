import { NextResponse } from "next/server";
import {
  ACTIVITY_LEVELS,
  EQUIPMENT_ACCESS,
  EXPERIENCE_LEVELS,
  TRACKS,
} from "@/data/site";
import { getSupabaseAdmin } from "@/lib/supabase";

const VALID_TRACKS = new Set(TRACKS.map((t) => t.id));
const VALID_EXPERIENCE = new Set<string>(EXPERIENCE_LEVELS.map((e) => e.id));
const VALID_EQUIPMENT = new Set<string>(EQUIPMENT_ACCESS.map((e) => e.id));
const VALID_ACTIVITY = new Set<string>(ACTIVITY_LEVELS.map((a) => a.id));
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

interface LiftsPayload {
  bench?: unknown;
  squat?: unknown;
  deadlift?: unknown;
}

interface ApplicationPayload {
  name?: unknown;
  email?: unknown;
  whatsapp?: unknown;
  age?: unknown;
  height?: unknown;
  weight?: unknown;
  track?: unknown;
  experience?: unknown;
  currentFrequency?: unknown;
  equipment?: unknown;
  lifts?: LiftsPayload;
  currentRoutine?: unknown;
  targetDays?: unknown;
  sleepHours?: unknown;
  activityLevel?: unknown;
  injuries?: unknown;
  mealsPerDay?: unknown;
  tracksFood?: unknown;
  goals?: unknown;
}

function parseOptionalLift(value: unknown): number | null | "invalid" {
  if (value === null || value === undefined || value === "") return null;
  const parsed = typeof value === "number" ? value : Number(value);
  if (Number.isNaN(parsed) || parsed < 0 || parsed > 1000) return "invalid";
  return parsed;
}

export async function POST(request: Request) {
  let payload: ApplicationPayload;

  try {
    payload = (await request.json()) as ApplicationPayload;
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload." },
      { status: 400 }
    );
  }

  const name = typeof payload.name === "string" ? payload.name.trim() : "";
  const email = typeof payload.email === "string" ? payload.email.trim() : "";
  const whatsapp =
    typeof payload.whatsapp === "string" ? payload.whatsapp.trim() : "";
  const age = typeof payload.age === "number" ? payload.age : Number(payload.age);
  const height =
    typeof payload.height === "number" ? payload.height : Number(payload.height);
  const weight =
    typeof payload.weight === "number" ? payload.weight : Number(payload.weight);
  const track = typeof payload.track === "string" ? payload.track : "";
  const experience =
    typeof payload.experience === "string" ? payload.experience : "";
  const currentFrequency =
    typeof payload.currentFrequency === "string"
      ? payload.currentFrequency.trim()
      : "";
  const equipment =
    typeof payload.equipment === "string" ? payload.equipment : "";
  const bench = parseOptionalLift(payload.lifts?.bench);
  const squat = parseOptionalLift(payload.lifts?.squat);
  const deadlift = parseOptionalLift(payload.lifts?.deadlift);
  const currentRoutine =
    typeof payload.currentRoutine === "string"
      ? payload.currentRoutine.trim()
      : "";
  const targetDays =
    typeof payload.targetDays === "string" ? payload.targetDays.trim() : "";
  const sleepHours =
    typeof payload.sleepHours === "string" ? payload.sleepHours.trim() : "";
  const activityLevel =
    typeof payload.activityLevel === "string" ? payload.activityLevel : "";
  const injuries =
    typeof payload.injuries === "string" ? payload.injuries.trim() : "";
  const mealsPerDay =
    typeof payload.mealsPerDay === "number"
      ? payload.mealsPerDay
      : Number(payload.mealsPerDay);
  const tracksFood = payload.tracksFood;
  const goals = typeof payload.goals === "string" ? payload.goals.trim() : "";

  if (name.length < 2) {
    return NextResponse.json(
      { error: "Please enter your full name." },
      { status: 400 }
    );
  }

  if (!EMAIL_PATTERN.test(email)) {
    return NextResponse.json(
      { error: "Please enter a valid email address." },
      { status: 400 }
    );
  }

  if (Number.isNaN(age) || age < 16 || age > 90) {
    return NextResponse.json(
      { error: "Please enter a valid age (16–90)." },
      { status: 400 }
    );
  }

  if (Number.isNaN(height) || height < 100 || height > 250) {
    return NextResponse.json(
      { error: "Please enter a valid height in cm (100–250)." },
      { status: 400 }
    );
  }

  if (Number.isNaN(weight) || weight < 30 || weight > 300) {
    return NextResponse.json(
      { error: "Please enter a valid weight in kg (30–300)." },
      { status: 400 }
    );
  }

  if (!VALID_TRACKS.has(track)) {
    return NextResponse.json(
      { error: "Please select a valid programme track." },
      { status: 400 }
    );
  }

  if (!VALID_EXPERIENCE.has(experience)) {
    return NextResponse.json(
      { error: "Please select your training experience level." },
      { status: 400 }
    );
  }

  if (!VALID_EQUIPMENT.has(equipment)) {
    return NextResponse.json(
      { error: "Please select your equipment access." },
      { status: 400 }
    );
  }

  if (bench === "invalid" || squat === "invalid" || deadlift === "invalid") {
    return NextResponse.json(
      { error: "Please enter valid numeric lift numbers." },
      { status: 400 }
    );
  }

  if (!VALID_ACTIVITY.has(activityLevel)) {
    return NextResponse.json(
      { error: "Please select your daily activity level." },
      { status: 400 }
    );
  }

  if (
    Number.isNaN(mealsPerDay) ||
    !Number.isInteger(mealsPerDay) ||
    mealsPerDay < 1 ||
    mealsPerDay > 12
  ) {
    return NextResponse.json(
      { error: "Please enter how many meals you eat per day (1–12)." },
      { status: 400 }
    );
  }

  if (typeof tracksFood !== "boolean") {
    return NextResponse.json(
      { error: "Please select whether you currently track your food." },
      { status: 400 }
    );
  }

  const supabase = getSupabaseAdmin();
  if (!supabase) {
    return NextResponse.json(
      {
        error:
          "Database is not configured yet. Add SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY to frontend/.env.local.",
      },
      { status: 503 }
    );
  }

  const { data, error } = await supabase
    .from("applications")
    .insert({
      name,
      email,
      whatsapp: whatsapp || null,
      age,
      height,
      weight,
      track,
      experience,
      current_frequency: currentFrequency,
      equipment,
      bench_kg: bench,
      squat_kg: squat,
      deadlift_kg: deadlift,
      current_routine: currentRoutine || null,
      target_days: targetDays,
      sleep_hours: sleepHours,
      activity_level: activityLevel,
      injuries: injuries || null,
      meals_per_day: mealsPerDay,
      tracks_food: tracksFood,
      nutrition_habits: `${mealsPerDay} meals/day · Tracks food: ${tracksFood ? "Yes" : "No"}`,
      goals: goals || null,
      status: "new",
    })
    .select("id")
    .single();

  if (error || !data) {
    return NextResponse.json(
      { error: "Unable to save application right now. Please try again." },
      { status: 500 }
    );
  }

  return NextResponse.json(
    {
      message:
        "Application received. We will review your intake and follow up.",
      applicationId: data.id,
    },
    { status: 201 }
  );
}
