"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { track, readUtms } from "@/lib/analytics";
import {
  QUIZ_QUESTIONS,
  SERVICES,
  calculateQuizResults,
  getOverallSeverity,
  getSymptomCallouts,
  SEVERITY_MESSAGES,
  QUIZ_DISCLAIMER,
  CTA_LABELS,
} from "@/lib/constants";
import Icon from "@/components/ui/Icon";
import { Button } from "@/components/ui/button";
import { ArrowLeft, ArrowRight, RotateCcw } from "lucide-react";
import EmailCaptureStep from "@/components/quiz/EmailCaptureStep";
import CtaLink from "@/components/ui/CtaLink";
import { OFFERINGS, usd } from "@/lib/site";
import { ctaStyles } from "@/components/ui/cta";

const STEP_BGS = ["bg-mint", "bg-mint", "bg-mint", "bg-mint", "bg-mint", "bg-mint", "bg-mint"];

/**
 * Read UTM parameters once, when the quiz mounts.
 *
 * Must happen on entry rather than at submit — by the time someone finishes
 * seven questions the params may be gone from the URL. Lazy-initialised so it
 * runs a single time; `readUtms` is SSR-guarded since this component still
 * renders on the server. The values never affect what is rendered, so there is
 * no hydration mismatch.
 *
 * Shape differs from the analytics payload on purpose: MailerLite's custom
 * fields are `source`/`medium`/`campaign`.
 */
function readUtmFields() {
  const utm = readUtms();
  return {
    source: utm.utm_source,
    medium: utm.utm_medium,
    campaign: utm.utm_campaign,
  };
}

export default function QuizStepper() {
  const [started, setStarted] = useState(false);
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [showCapture, setShowCapture] = useState(false);
  const [showResults, setShowResults] = useState(false);
  const [utm] = useState(readUtmFields);
  const [startTracked, setStartTracked] = useState(false);

  const totalSteps = QUIZ_QUESTIONS.length;
  const currentQ = QUIZ_QUESTIONS[step];
  const progress = ((step + 1) / totalSteps) * 100;

  /*
    LandingPageView is the event Meta campaigns actually optimize against, so
    it has to be reliable. UTM params are the only thing it carries — see the
    allowlist in lib/analytics.ts. Nothing about the person's health is sent by
    any event on this page, including this one.
  */
  useEffect(() => {
    track("LandingPageView", readUtms());
  }, []);

  const selectOption = (value: string) => {
    setAnswers((prev) => ({ ...prev, [currentQ.id]: value }));
    if (!startTracked) {
      setStartTracked(true);
      track("QuizStart");
    }
  };

  const goNext = () => {
    if (step < totalSteps - 1) {
      setStep(step + 1);
    } else {
      setShowCapture(true);
    }
  };

  const goBack = () => {
    if (step > 0) setStep(step - 1);
  };

  const restart = () => {
    setStarted(false);
    setStep(0);
    setAnswers({});
    setShowCapture(false);
    setShowResults(false);
  };

  // ─── Welcome Screen ─────────────────────────────────────
  if (!started) {
    return (
      <div className="text-center py-16">
        <div className="mx-auto w-20 h-20 rounded-full bg-mint flex items-center justify-center mb-8">
          <Icon name="sparkles" className="size-9 text-forest" />
        </div>
        <h2 className="font-heading text-3xl font-semibold text-forest sm:text-4xl md:text-5xl">
          Where Are You on Your Wellness Journey?
        </h2>
        <p className="mt-4 text-ink text-lg max-w-xl mx-auto leading-relaxed">
          Take this quick assessment to discover which services may be the best
          fit for where you are right now. It only takes 2 minutes.
        </p>
        <Button
          onClick={() => setStarted(true)}
          className={`mt-8 ${ctaStyles.solid}`}
        >
          Start the Quiz
        </Button>

        {/*
          Shown BEFORE the assessment, not only after the verdict. A disclaimer
          that appears once a graded result has already been delivered is doing
          very little work. See docs/05-CONTENT-STANDARDS.md.
        */}
        <p className="mx-auto mt-8 max-w-md rounded-2xl bg-mint px-5 py-4 text-ink leading-relaxed">
          This is an educational tool, not a medical diagnosis. It reflects the
          answers you give and is meant to help you start a conversation with a
          provider.
        </p>
      </div>
    );
  }

  // ─── Email Capture ───────────────────────────────────────
  // Between the last question and the results. Results follow either way.
  if (showCapture && !showResults) {
    return (
      <EmailCaptureStep
        payload={{
          severity: getOverallSeverity(answers),
          topServices: calculateQuizResults(answers)
            .slice(0, 3)
            .map((r) => r.serviceId),
          stage: answers.stage ?? "unknown",
          utm,
        }}
        /*
          Fires whether the visitor gave an email or skipped. QuizComplete
          carries NO parameters — that the quiz finished is not health data,
          what they answered is, and the answers never leave this component
          except server-side to MailerLite.
        */
        onDone={() => {
          setShowResults(true);
          track("QuizComplete");
        }}
      />
    );
  }

  // ─── Results Screen ──────────────────────────────────────
  if (showResults) {
    const results = calculateQuizResults(answers);
    const severity = getOverallSeverity(answers);
    const msg = SEVERITY_MESSAGES[severity];
    const callouts = getSymptomCallouts(answers);
    const topServices = results.slice(0, 3).map((r) => {
      const service = SERVICES.find((s) => s.id === r.serviceId);
      return { ...r, service };
    }).filter((r) => r.service);
    const isThriving = severity === "thriving";

    return (
      <div className="max-w-2xl mx-auto">
        {/* Summary */}
        <div className="text-center mb-10">
          <div className="mx-auto w-16 h-16 rounded-full bg-mint flex items-center justify-center mb-6">
            <Icon name="heart" className="size-8 text-forest" />
          </div>
          <h2 className="font-heading text-3xl font-semibold text-forest sm:text-4xl">
            {msg.headline}
          </h2>
          <p className="mt-4 text-ink text-lg leading-relaxed max-w-xl mx-auto">
            {msg.body}
          </p>
        </div>

        {/* Symptom-specific callouts */}
        {callouts.length > 0 && (
          <div className="mb-10 space-y-3">
            {callouts.map((callout, i) => (
              <div
                key={i}
                className="flex gap-3 items-start bg-mint rounded-2xl px-5 py-4"
              >
                <Icon name="leaf" className="size-4 text-forest shrink-0 mt-0.5" />
                <p className="text-ink italic leading-relaxed">{callout}</p>
              </div>
            ))}
          </div>
        )}

        {/* Recommended Services */}
        <div className="mb-10">
          <h3 className="font-heading text-xl font-medium text-forest mb-4 text-center">
            {isThriving
              ? "Areas Kim loves to explore — even when you're thriving:"
              : "Based on your responses, here\u2019s where we\u2019d start:"}
          </h3>
          <div className="space-y-4">
            {topServices.map(({ service }, index) => (
              <Link
                key={service!.id}
                href={`/services#${service!.id}`}
                className="group flex items-start gap-4 p-5 rounded-2xl bg-white shadow-sm hover:shadow-md transition-all duration-200"
              >
                <div className="w-10 h-10 rounded-xl bg-mint flex items-center justify-center shrink-0">
                  <span className="font-heading text-lg font-semibold text-forest">
                    {index + 1}
                  </span>
                </div>
                <div>
                  <h4 className="font-heading text-lg font-medium text-forest group-hover:text-forest transition-colors">
                    {service!.title}
                  </h4>
                  <p className="text-ink leading-relaxed mt-1 line-clamp-2">
                    {service!.description}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="text-center space-y-4">
          <p className="text-ink text-base leading-relaxed max-w-md mx-auto italic">
            {msg.cta}
          </p>
          <CtaLink href="/book">{CTA_LABELS.primary}</CtaLink>
          {/* For someone the results have already convinced (2026-11-28). */}
          <p>
            <Link
              href={`/book/${OFFERINGS.newPatient.slug}`}
              className="inline-flex min-h-12 items-center font-semibold text-forest underline underline-offset-4 hover:text-forest-deep"
            >
              Ready to start? Book the {OFFERINGS.newPatient.label},{" "}
              {usd(OFFERINGS.newPatient.price ?? 0)}
            </Link>
          </p>
          <div>
            <button
              onClick={restart}
              className="inline-flex min-h-12 items-center gap-2 text-sm text-ink hover:text-forest transition-colors"
            >
              <RotateCcw className="size-4" />
              Retake Quiz
            </button>
          </div>
        </div>

        {/* Disclaimer */}
        <p className="text-sm text-ink text-center max-w-xl mx-auto mt-8 pt-6 border-t border-cream/40 leading-relaxed">
          {QUIZ_DISCLAIMER}
        </p>
      </div>
    );
  }

  // ─── Question Steps ──────────────────────────────────────
  const selectedValue = answers[currentQ.id];
  const canProceed = !!selectedValue;

  return (
    <div className="max-w-2xl mx-auto">
      {/* Progress Bar */}
      <div className="mb-8">
        <div className="flex justify-between text-sm text-ink mb-2">
          <span>Question {step + 1} of {totalSteps}</span>
          <span>{Math.round(progress)}%</span>
        </div>
        <div className="h-2 bg-cream rounded-full overflow-hidden">
          <div
            className="h-full bg-forest rounded-full transition-all duration-500 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* Question Card */}
      <div className={`${STEP_BGS[step % STEP_BGS.length]} rounded-3xl p-6 md:p-10`}>
        <h2 className="font-heading text-2xl font-semibold text-forest sm:text-3xl">
          {currentQ.question}
        </h2>
        <p className="mt-2 text-ink">{currentQ.description}</p>

        {/* Options */}
        <div className="mt-8 space-y-3">
          {currentQ.options.map((option) => {
            const isSelected = selectedValue === option.value;
            return (
              <button
                key={option.value}
                type="button"
                onClick={() => selectOption(option.value)}
                className={`w-full text-left p-4 rounded-2xl border-2 transition-all duration-200 ${
                  isSelected
                    ? "border-forest bg-white shadow-sm"
                    : "border-transparent bg-white/60 hover:bg-white hover:border-forest/30"
                }`}
                aria-pressed={isSelected}
              >
                {/* The answer choices are the primary thing being read here — base size, not 14px. */}
                <span className={`font-medium ${isSelected ? "text-forest" : "text-ink"}`}>
                  {option.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Navigation */}
      <div className="flex justify-between mt-8">
        <Button
          variant="ghost"
          onClick={goBack}
          disabled={step === 0}
          className="text-ink hover:text-ink disabled:opacity-30"
        >
          <ArrowLeft className="size-4 mr-1" />
          Back
        </Button>
        <Button
          onClick={goNext}
          disabled={!canProceed}
          className={ctaStyles.solid}
        >
          {step === totalSteps - 1 ? "See Results" : "Next"}
          {step < totalSteps - 1 && <ArrowRight className="size-4 ml-1" />}
        </Button>
      </div>
    </div>
  );
}
