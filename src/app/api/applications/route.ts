import { NextResponse } from "next/server";
import {
  ACTIVITY_LEVELS,
  EQUIPMENT_ACCESS,
  EXPERIENCE_LEVELS,
  TRACKS,
} from "@/data/site";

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
  nutritionHabits?: unknown;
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
  const nutritionHabits =
    typeof payload.nutritionHabits === "string"
      ? payload.nutritionHabits.trim()
      : "";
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

  if (nutritionHabits.length < 10) {
    return NextResponse.json(
      { error: "Please describe your current eating habits or dietary needs." },
      { status: 400 }
    );
  }

  if (goals.length < 10) {
    return NextResponse.json(
      { error: "Please share your primary 12–16 week goal." },
      { status: 400 }
    );
  }

  const application = {
    id: crypto.randomUUID(),
    name,
    email,
    whatsapp: whatsapp || null,
    age,
    height,
    weight,
    track,
    experience,
    currentFrequency,
    equipment,
    lifts: { bench, squat, deadlift },
    currentRoutine: currentRoutine || null,
    targetDays,
    sleepHours,
    activityLevel,
    injuries: injuries || null,
    nutritionHabits,
    goals,
    submittedAt: new Date().toISOString(),
  };

  return NextResponse.json(
    {
      message:
        "Application received. We will review your intake and follow up.",
      applicationId: application.id,
    },
    { status: 201 }
  );
}
