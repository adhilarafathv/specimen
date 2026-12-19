"use client";

import { type FormEvent, useState } from "react";
import {
  ACTIVITY_LEVELS,
  EQUIPMENT_ACCESS,
  EXPERIENCE_LEVELS,
  TRACKS,
} from "@/data/site";

type FormStatus =
  | { status: "idle" }
  | { status: "submitting" }
  | { status: "success"; message: string; applicationId?: string }
  | { status: "error"; message: string };

const STEPS = [
  { number: 1, label: "Basics & Track" },
  { number: 2, label: "Training" },
  { number: 3, label: "Recovery" },
  { number: 4, label: "Nutrition & Goals" },
] as const;

const INPUT_CLASS =
  "w-full bg-[var(--bg)] border border-[var(--line)] px-4 py-3 text-base font-normal normal-case tracking-normal text-[var(--text)] placeholder:text-[#555552] focus:border-[var(--red)] focus:outline-none";

const LABEL_CLASS =
  "min-w-0 flex flex-col gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-[var(--muted)]";

export function IntakeForm({ initialTrack }: { initialTrack?: string }) {
  const validInitialTrack = TRACKS.some((t) => t.id === initialTrack)
    ? (initialTrack as string)
    : TRACKS[0].id;

  const [step, setStep] = useState(1);
  const [formStatus, setFormStatus] = useState<FormStatus>({ status: "idle" });

  // Step 1: Basics & Track
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [age, setAge] = useState("");
  const [height, setHeight] = useState("");
  const [weight, setWeight] = useState("");
  const [track, setTrack] = useState(validInitialTrack);

  // Step 2: Training Background
  const [experience, setExperience] = useState<string>(EXPERIENCE_LEVELS[1].id);
  const [currentFrequency, setCurrentFrequency] = useState("3-4");
  const [equipment, setEquipment] = useState<string>(EQUIPMENT_ACCESS[0].id);
  const [bench, setBench] = useState("");
  const [squat, setSquat] = useState("");
  const [deadlift, setDeadlift] = useState("");
  const [currentRoutine, setCurrentRoutine] = useState("");

  // Step 3: Recovery & Constraints
  const [targetDays, setTargetDays] = useState("4");
  const [sleepHours, setSleepHours] = useState("7");
  const [activityLevel, setActivityLevel] = useState<string>(
    ACTIVITY_LEVELS[0].id
  );
  const [injuries, setInjuries] = useState("");

  // Step 4: Nutrition & Goals
  const [mealsPerDay, setMealsPerDay] = useState("");
  const [tracksFood, setTracksFood] = useState<"yes" | "no" | "">("");
  const [goals, setGoals] = useState("");

  function validateStep(currentStep: number): string | null {
    if (currentStep === 1) {
      if (name.trim().length < 2) return "Please enter your full name.";
      const digits = whatsapp.replace(/\D/g, "");
      if (digits.length < 7) {
        return "Please enter a valid phone / WhatsApp number.";
      }
      if (email.trim() !== "" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
        return "Please enter a valid email address.";
      }
      if (age.trim() !== "") {
        const parsedAge = Number(age);
        if (Number.isNaN(parsedAge) || parsedAge < 16 || parsedAge > 90) {
          return "Please enter a valid age (16–90).";
        }
      }
      const parsedHeight = Number(height);
      if (!height.trim() || Number.isNaN(parsedHeight) || parsedHeight < 100 || parsedHeight > 250) {
        return "Please enter a valid height in cm (100–250).";
      }
      const parsedWeight = Number(weight);
      if (!weight.trim() || Number.isNaN(parsedWeight) || parsedWeight < 30 || parsedWeight > 300) {
        return "Please enter a valid weight in kg (30–300).";
      }
    }

    if (currentStep === 2) {
      const lifts = [
        { label: "Bench", value: bench },
        { label: "Squat", value: squat },
        { label: "Deadlift", value: deadlift },
      ];
      for (const lift of lifts) {
        if (lift.value.trim() !== "") {
          const parsed = Number(lift.value);
          if (Number.isNaN(parsed) || parsed < 0 || parsed > 1000) {
            return `Please enter a valid ${lift.label.toLowerCase()} weight.`;
          }
        }
      }
    }

    if (currentStep === 4) {
      if (mealsPerDay.trim() !== "") {
        const parsedMeals = Number(mealsPerDay);
        if (
          Number.isNaN(parsedMeals) ||
          !Number.isInteger(parsedMeals) ||
          parsedMeals < 1 ||
          parsedMeals > 12
        ) {
          return "Please enter a valid number of meals per day (1–12).";
        }
      }
    }

    return null;
  }

  function handleNext() {
    const error = validateStep(step);
    if (error) {
      setFormStatus({ status: "error", message: error });
      return;
    }
    setFormStatus({ status: "idle" });
    setStep((prev) => Math.min(4, prev + 1));
  }

  function handleBack() {
    setFormStatus({ status: "idle" });
    setStep((prev) => Math.max(1, prev - 1));
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (step !== 4) {
      handleNext();
      return;
    }

    const error = validateStep(4);
    if (error) {
      setFormStatus({ status: "error", message: error });
      return;
    }

    setFormStatus({ status: "submitting" });

    try {
      const response = await fetch("/api/applications", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          whatsapp: whatsapp.trim(),
          age: age.trim() === "" ? null : Number(age),
          height: Number(height),
          weight: Number(weight),
          track,
          experience,
          currentFrequency,
          equipment,
          lifts: {
            bench: bench.trim() === "" ? null : Number(bench),
            squat: squat.trim() === "" ? null : Number(squat),
            deadlift: deadlift.trim() === "" ? null : Number(deadlift),
          },
          currentRoutine: currentRoutine.trim(),
          targetDays,
          sleepHours,
          activityLevel,
          injuries: injuries.trim(),
          mealsPerDay: mealsPerDay.trim() === "" ? null : Number(mealsPerDay),
          tracksFood: tracksFood === "" ? null : tracksFood === "yes",
          goals: goals.trim(),
        }),
      });

      const data = (await response.json()) as {
        message?: string;
        error?: string;
        applicationId?: string;
      };

      if (!response.ok) {
        setFormStatus({
          status: "error",
          message:
            data.error ?? "Unable to submit your application. Please try again.",
        });
        return;
      }

      setFormStatus({
        status: "success",
        message:
          data.message ??
          "Application received. We will review your intake and follow up.",
        applicationId: data.applicationId,
      });
    } catch {
      setFormStatus({
        status: "error",
        message: "Network error while submitting. Please try again.",
      });
    }
  }

  if (formStatus.status === "success") {
    return (
      <div className="border border-[var(--line)] bg-[var(--bg2)] p-[clamp(1.5rem,4vw,3rem)] flex flex-col gap-4">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--red)]">
          Application received
        </p>
        <h2 className="text-3xl sm:text-4xl">We have your intake.</h2>
        <p className="text-[var(--muted)] max-w-[50ch]">{formStatus.message}</p>
        {formStatus.applicationId && (
          <p className="text-xs font-mono text-[var(--muted)]">
            Reference ID: {formStatus.applicationId}
          </p>
        )}
      </div>
    );
  }

  return (
    <div className="border border-[var(--line)] bg-[var(--bg2)] p-[clamp(1.25rem,3.5vw,2.75rem)]">
      {/* Stepper */}
      <div className="mb-8">
        <div className="flex items-center justify-between gap-2 mb-3">
          {STEPS.map((item) => {
            const active = step === item.number;
            const completed = step > item.number;
            return (
              <div
                key={item.number}
                className={`flex items-center gap-2 text-xs uppercase tracking-[0.12em] ${
                  active
                    ? "text-[var(--text)] font-semibold"
                    : completed
                      ? "text-[var(--red)]"
                      : "text-[var(--muted)]"
                }`}
              >
                <span
                  className={`inline-flex items-center justify-center w-6 h-6 border text-[0.7rem] ${
                    active
                      ? "border-[var(--red)] bg-[var(--red)] text-white"
                      : completed
                        ? "border-[var(--red)] text-[var(--red)]"
                        : "border-[var(--line)] text-[var(--muted)]"
                  }`}
                >
                  {item.number}
                </span>
                <span className="hidden sm:inline">{item.label}</span>
              </div>
            );
          })}
        </div>
        <div className="h-[2px] w-full bg-[var(--line)]">
          <div
            className="h-full bg-[var(--red)] transition-all duration-300"
            style={{ width: `${(step / STEPS.length) * 100}%` }}
          />
        </div>
      </div>

      <form onSubmit={handleSubmit} className="flex flex-col gap-5">
        {step === 1 && (
          <>
            <div className="grid gap-5 sm:grid-cols-2">
              <label className={LABEL_CLASS}>
                Full name
                <input
                  type="text"
                  name="name"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your full name"
                  className={INPUT_CLASS}
                />
              </label>

              <label className={LABEL_CLASS}>
                Phone / WhatsApp number
                <input
                  type="tel"
                  name="whatsapp"
                  required
                  value={whatsapp}
                  onChange={(e) => setWhatsapp(e.target.value)}
                  placeholder="+1 555 000 0000"
                  className={INPUT_CLASS}
                />
              </label>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <label className={LABEL_CLASS}>
                Email (optional)
                <input
                  type="email"
                  name="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className={INPUT_CLASS}
                />
              </label>

              <label className={LABEL_CLASS}>
                Programme track
                <select
                  name="track"
                  value={track}
                  onChange={(e) => setTrack(e.target.value)}
                  className={INPUT_CLASS}
                >
                  {TRACKS.map((t) => (
                    <option key={t.id} value={t.id}>
                      {t.title}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            <div className="grid gap-5 sm:grid-cols-3">
              <label className={LABEL_CLASS}>
                Age (optional)
                <input
                  type="number"
                  name="age"
                  min={16}
                  max={90}
                  value={age}
                  onChange={(e) => setAge(e.target.value)}
                  placeholder="e.g. 26"
                  className={INPUT_CLASS}
                />
              </label>

              <label className={LABEL_CLASS}>
                Height (cm)
                <input
                  type="number"
                  name="height"
                  min={100}
                  max={250}
                  step="0.1"
                  required
                  value={height}
                  onChange={(e) => setHeight(e.target.value)}
                  placeholder="e.g. 178"
                  className={INPUT_CLASS}
                />
              </label>

              <label className={LABEL_CLASS}>
                Weight (kg)
                <input
                  type="number"
                  name="weight"
                  min={30}
                  max={300}
                  step="0.1"
                  required
                  value={weight}
                  onChange={(e) => setWeight(e.target.value)}
                  placeholder="e.g. 82"
                  className={INPUT_CLASS}
                />
              </label>
            </div>
          </>
        )}

        {step === 2 && (
          <>
            <div className="grid gap-5 sm:grid-cols-2">
              <label className={LABEL_CLASS}>
                Training experience
                <select
                  name="experience"
                  value={experience}
                  onChange={(e) => setExperience(e.target.value)}
                  className={INPUT_CLASS}
                >
                  {EXPERIENCE_LEVELS.map((item) => (
                    <option key={item.id} value={item.id}>
                      {item.label}
                    </option>
                  ))}
                </select>
              </label>

              <label className={LABEL_CLASS}>
                Current sessions / week
                <select
                  name="currentFrequency"
                  value={currentFrequency}
                  onChange={(e) => setCurrentFrequency(e.target.value)}
                  className={INPUT_CLASS}
                >
                  <option value="0-1">0–1 days / week</option>
                  <option value="2">2 days / week</option>
                  <option value="3-4">3–4 days / week</option>
                  <option value="5+">5+ days / week</option>
                </select>
              </label>
            </div>

            <label className={LABEL_CLASS}>
              Equipment access
              <select
                name="equipment"
                value={equipment}
                onChange={(e) => setEquipment(e.target.value)}
                className={INPUT_CLASS}
              >
                {EQUIPMENT_ACCESS.map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.label}
                  </option>
                ))}
              </select>
            </label>

            <div className="grid gap-5 sm:grid-cols-3">
              <label className={LABEL_CLASS}>
                Bench (kg)
                <input
                  type="number"
                  name="bench"
                  min={0}
                  max={1000}
                  step="0.5"
                  value={bench}
                  onChange={(e) => setBench(e.target.value)}
                  placeholder="e.g. 100"
                  className={INPUT_CLASS}
                />
              </label>

              <label className={LABEL_CLASS}>
                Squat (kg)
                <input
                  type="number"
                  name="squat"
                  min={0}
                  max={1000}
                  step="0.5"
                  value={squat}
                  onChange={(e) => setSquat(e.target.value)}
                  placeholder="e.g. 140"
                  className={INPUT_CLASS}
                />
              </label>

              <label className={LABEL_CLASS}>
                Deadlift (kg)
                <input
                  type="number"
                  name="deadlift"
                  min={0}
                  max={1000}
                  step="0.5"
                  value={deadlift}
                  onChange={(e) => setDeadlift(e.target.value)}
                  placeholder="e.g. 180"
                  className={INPUT_CLASS}
                />
              </label>
            </div>

            <label className={LABEL_CLASS}>
              Current routine (optional)
              <textarea
                name="currentRoutine"
                rows={4}
                value={currentRoutine}
                onChange={(e) => setCurrentRoutine(e.target.value)}
                placeholder="Describe your current training split, exercises, or any extra notes (optional)."
                className={`${INPUT_CLASS} resize-y`}
              />
            </label>
          </>
        )}

        {step === 3 && (
          <>
            <div className="grid gap-5 sm:grid-cols-3">
              <label className={LABEL_CLASS}>
                Days you can commit
                <select
                  name="targetDays"
                  value={targetDays}
                  onChange={(e) => setTargetDays(e.target.value)}
                  className={INPUT_CLASS}
                >
                  <option value="3">3 days / week</option>
                  <option value="4">4 days / week</option>
                  <option value="5">5 days / week</option>
                  <option value="6">6 days / week</option>
                </select>
              </label>

              <label className={LABEL_CLASS}>
                Average sleep
                <select
                  name="sleepHours"
                  value={sleepHours}
                  onChange={(e) => setSleepHours(e.target.value)}
                  className={INPUT_CLASS}
                >
                  <option value="<6">Under 6 hours</option>
                  <option value="6-7">6–7 hours</option>
                  <option value="7">7–8 hours</option>
                  <option value="8+">8+ hours</option>
                </select>
              </label>

              <label className={LABEL_CLASS}>
                Daily activity
                <select
                  name="activityLevel"
                  value={activityLevel}
                  onChange={(e) => setActivityLevel(e.target.value)}
                  className={INPUT_CLASS}
                >
                  {ACTIVITY_LEVELS.map((item) => (
                    <option key={item.id} value={item.id}>
                      {item.label}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            <label className={LABEL_CLASS}>
              Injuries or movement limitations (optional)
              <textarea
                name="injuries"
                rows={4}
                value={injuries}
                onChange={(e) => setInjuries(e.target.value)}
                placeholder="Any past or current joint pain, mobility restrictions, or movements that bother you."
                className={`${INPUT_CLASS} resize-y`}
              />
            </label>
          </>
        )}

        {step === 4 && (
          <>
            <div className="grid gap-5 sm:grid-cols-2">
              <label className={LABEL_CLASS}>
                How many meals a day (optional)
                <input
                  type="number"
                  name="mealsPerDay"
                  min={1}
                  max={12}
                  step={1}
                  value={mealsPerDay}
                  onChange={(e) => setMealsPerDay(e.target.value)}
                  placeholder="e.g. 4"
                  className={INPUT_CLASS}
                />
              </label>

              <div className={LABEL_CLASS}>
                <span>Do you track food? (optional)</span>
                <div
                  role="radiogroup"
                  aria-label="Do you track food?"
                  className="grid grid-cols-2 gap-3"
                >
                  {(["yes", "no"] as const).map((choice) => {
                    const selected = tracksFood === choice;
                    return (
                      <button
                        key={choice}
                        type="button"
                        role="radio"
                        aria-checked={selected}
                        onClick={() =>
                          setTracksFood((prev) => (prev === choice ? "" : choice))
                        }
                        className={`border px-4 py-3 text-base font-medium uppercase tracking-[0.08em] cursor-pointer transition-colors ${
                          selected
                            ? "border-[var(--red)] bg-[var(--red)] text-white"
                            : "border-[var(--line)] bg-[var(--bg)] text-[var(--text)] hover:border-[var(--muted)]"
                        }`}
                      >
                        {choice === "yes" ? "Yes" : "No"}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <label className={LABEL_CLASS}>
              Primary 12–16 week goals (optional)
              <textarea
                name="goals"
                rows={4}
                value={goals}
                onChange={(e) => setGoals(e.target.value)}
                placeholder="What specific physique, strength, or performance outcome do you want to achieve? (optional)"
                className={`${INPUT_CLASS} resize-y`}
              />
            </label>
          </>
        )}

        {formStatus.status === "error" && (
          <p
            role="alert"
            className="text-sm text-[var(--red)] border border-[var(--red)]/40 bg-[var(--red)]/10 px-4 py-3"
          >
            {formStatus.message}
          </p>
        )}

        <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
          {step > 1 ? (
            <button
              type="button"
              onClick={handleBack}
              className="btn o w-full sm:w-auto"
            >
              Back
            </button>
          ) : (
            <span />
          )}

          {step < 4 ? (
            <button
              key="next-btn"
              type="button"
              onClick={handleNext}
              className="btn w-full sm:w-auto"
            >
              Continue
            </button>
          ) : (
            <button
              key="submit-btn"
              type="submit"
              disabled={formStatus.status === "submitting"}
              className="btn w-full sm:w-auto"
            >
              {formStatus.status === "submitting"
                ? "Submitting..."
                : "Submit application"}
            </button>
          )}
        </div>
      </form>
    </div>
  );
}
