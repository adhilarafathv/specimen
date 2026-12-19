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

function parseOptionalNumber(
  value: unknown,
  min: number,
  max: number,
  integerOnly = false
): number | null | "invalid" {
  if (value === null || value === undefined || value === "") return null;
  const parsed = typeof value === "number" ? value : Number(value);
  if (
    Number.isNaN(parsed) ||
    parsed < min ||
    parsed > max ||
    (integerOnly && !Number.isInteger(parsed))
  ) {
    return "invalid";
  }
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
  const whatsapp =
    typeof payload.whatsapp === "string" ? payload.whatsapp.trim() : "";
  const email = typeof payload.email === "string" ? payload.email.trim() : "";
  const age = parseOptionalNumber(payload.age, 16, 90, true);
  const height =
    payload.height === null || payload.height === undefined || payload.height === ""
      ? Number.NaN
      : Number(payload.height);
  const weight =
    payload.weight === null || payload.weight === undefined || payload.weight === ""
      ? Number.NaN
      : Number(payload.weight);

  const track =
    typeof payload.track === "string" && payload.track
      ? payload.track
      : TRACKS[0].id;
  const experience =
    typeof payload.experience === "string" && payload.experience
      ? payload.experience
      : EXPERIENCE_LEVELS[1].id;
  const currentFrequency =
    typeof payload.currentFrequency === "string" && payload.currentFrequency.trim()
      ? payload.currentFrequency.trim()
      : "3-4";
  const equipment =
    typeof payload.equipment === "string" && payload.equipment
      ? payload.equipment
      : EQUIPMENT_ACCESS[0].id;
  const bench = parseOptionalNumber(payload.lifts?.bench, 0, 1000);
  const squat = parseOptionalNumber(payload.lifts?.squat, 0, 1000);
  const deadlift = parseOptionalNumber(payload.lifts?.deadlift, 0, 1000);
  const currentRoutine =
    typeof payload.currentRoutine === "string"
      ? payload.currentRoutine.trim()
      : "";
  const targetDays =
    typeof payload.targetDays === "string" && payload.targetDays.trim()
      ? payload.targetDays.trim()
      : "4";
  const sleepHours =
    typeof payload.sleepHours === "string" && payload.sleepHours.trim()
      ? payload.sleepHours.trim()
      : "7";
  const activityLevel =
    typeof payload.activityLevel === "string" && payload.activityLevel
      ? payload.activityLevel
      : ACTIVITY_LEVELS[0].id;
  const injuries =
    typeof payload.injuries === "string" ? payload.injuries.trim() : "";
  const mealsPerDay = parseOptionalNumber(payload.mealsPerDay, 1, 12, true);
  const tracksFood =
    payload.tracksFood === null || payload.tracksFood === undefined
      ? null
      : payload.tracksFood;
  const goals = typeof payload.goals === "string" ? payload.goals.trim() : "";

  if (name.length < 2) {
    return NextResponse.json(
      { error: "Please enter your full name." },
      { status: 400 }
    );
  }

  if (whatsapp.replace(/\D/g, "").length < 7) {
    return NextResponse.json(
      { error: "Please enter a valid phone / WhatsApp number." },
      { status: 400 }
    );
  }

  if (email !== "" && !EMAIL_PATTERN.test(email)) {
    return NextResponse.json(
      { error: "Please enter a valid email address." },
      { status: 400 }
    );
  }

  if (age === "invalid") {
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

  if (mealsPerDay === "invalid") {
    return NextResponse.json(
      { error: "Please enter a valid number of meals per day (1–12)." },
      { status: 400 }
    );
  }

  if (tracksFood !== null && typeof tracksFood !== "boolean") {
    return NextResponse.json(
      { error: "Invalid food tracking value." },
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

  const nutritionSummaryParts: string[] = [];
  if (mealsPerDay !== null) nutritionSummaryParts.push(`${mealsPerDay} meals/day`);
  if (tracksFood !== null) {
    nutritionSummaryParts.push(`Tracks food: ${tracksFood ? "Yes" : "No"}`);
  }

  const { data, error } = await supabase
    .from("applications")
    .insert({
      name,
      email: email || null,
      whatsapp,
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
      nutrition_habits:
        nutritionSummaryParts.length > 0
          ? nutritionSummaryParts.join(" · ")
          : null,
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
