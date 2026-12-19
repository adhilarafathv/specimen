import type { Metadata } from "next";
import { Suspense } from "react";
import { Header } from "@/components/Header";
import { IntakeForm } from "@/components/IntakeForm";
import { Footer } from "@/components/LandingPage";

export const metadata: Metadata = {
  title: "Apply | Specimen Training Systems",
  description:
    "Complete your coaching intake: training background, equipment access, recovery capacity, nutrition habits, and 12–16 week goals.",
};

async function IntakeFormWithTrack({
  searchParams,
}: {
  searchParams: Promise<{ track?: string }>;
}) {
  const { track } = await searchParams;
  return <IntakeForm initialTrack={track} />;
}

export default function ApplyPage({
  searchParams,
}: {
  searchParams: Promise<{ track?: string }>;
}) {
  return (
    <>
      <Header solid />
      <main className="pt-[88px] flex-1">
        <section className="section-pad">
          <div className="wrap grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--red)] mb-3">
                Client intake
              </p>
              <h1 className="section-title">Train like a specimen.</h1>
              <p className="text-[var(--muted)] mt-5 max-w-[42ch]">
                Complete this 4-step intake so we can assess your training
                background, recovery capacity, and nutrition baseline before
                building your programme.
              </p>
            </div>

            <Suspense fallback={<IntakeForm />}>
              <IntakeFormWithTrack searchParams={searchParams} />
            </Suspense>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
