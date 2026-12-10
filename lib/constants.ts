import { OFFERINGS, usd } from "./site";

// ─── Calls to action ────────────────────────────────────────
/**
 * Every booking and quiz CTA label on the site. Unified 2026-11-11.
 *
 * There were five labels for the same free call ("Book Free Consult", "Book
 * Your Free Consultation", "Book the free 15-minute call", "Book a Free
 * Consultation", "Book a Free Call"). One action, one name — and the length
 * stays in the primary label so the free call is never mistaken for a full
 * visit (docs/00-BUSINESS-FACTS.md, "Wording rules").
 */
export const CTA_LABELS = {
  /** Body CTAs, everywhere. */
  primary: `Book your free ${OFFERINGS.freeConsult.durationMinutes}-minute call`,
  /** Header button and the mobile sticky bar, where width is scarce. */
  short: "Book free call",
  /** Footer quick link. */
  footer: "Book your free call",
  /** The secondary CTA beside a booking button. */
  quiz: "Take the symptom quiz",
} as const;

// ─── Navigation ─────────────────────────────────────────────
/**
 * Five items plus the booking button (2026-11-11). Was eight, which crowded
 * the bar and buried the CTA. "Home" is gone — the wordmark links home — and
 * the three reading destinations sit under one "Learn" menu.
 *
 * Symptom pages carry the search volume for this practice (women search their
 * symptoms, not the treatment name), so /symptoms leads the Learn group and is
 * also linked from the homepage, the footer and every symptom chip.
 */
export type NavLink = { label: string; href: string; note?: string };
export type NavItem = { label: string; href: string } | { label: string; children: readonly NavLink[] };

export const LEARN_LINKS: readonly NavLink[] = [
  { label: "Symptoms", href: "/symptoms" },
  { label: "FAQ", href: "/faq" },
  { label: "Articles", href: "/resources" },
];

/**
 * Services & Pricing became a menu on 2026-11-28 so the two paid booking pages
 * are one click from every page. Before that the header only ever offered the
 * free call, and someone ready to start care had to find the package on
 * /services. Prices come from lib/site.ts.
 */
export const BOOKING_LINKS: readonly NavLink[] = [
  { label: "All services & prices", href: "/services", note: "Everything Kim offers, and every price" },
  {
    label: OFFERINGS.newPatient.label,
    href: `/book/${OFFERINGS.newPatient.slug}`,
    note: `${usd(OFFERINGS.newPatient.price ?? 0)} · your first two visits`,
  },
  {
    label: "Follow-up visits",
    href: `/book/${OFFERINGS.followUp.slug}`,
    note: `${usd(OFFERINGS.followUp.price ?? 0)} · for current patients`,
  },
];

export const NAV_ITEMS: readonly NavItem[] = [
  { label: "About", href: "/about" },
  { label: "Services & Pricing", children: BOOKING_LINKS },
  { label: "Learn", children: LEARN_LINKS },
  { label: "Quiz", href: "/quiz" },
  { label: "Contact", href: "/contact" },
];

// ─── Symptoms ───────────────────────────────────────────────
/**
 * The homepage "Recognize Any of These?" chips.
 *
 * Every chip MUST point at the page that answers it. Until Phase 7 all six
 * linked to `/services`, so clicking "Brain Fog" landed on a services list
 * instead of the brain fog page — the single largest relevance leak on the
 * site, and the reason six carefully written symptom pages went unread.
 *
 * Six chips, not ten. The row stays one clean line on desktop and two on a
 * phone; the remaining topics live on /symptoms, which the section links to.
 * "Mood Changes" covers what used to be labelled "Anxiety" because the page
 * covers both and mood is the broader entry point.
 *
 * If a chip is added, it needs a real page. A chip pointing at a 404 is worse
 * than no chip — a verification script asserts this.
 */
export const SYMPTOMS = [
  { label: "Hot Flashes", icon: "flame", href: "/symptoms/hot-flashes-night-sweats" },
  { label: "Sleep Trouble", icon: "moon", href: "/symptoms/sleep-insomnia" },
  { label: "Fatigue", icon: "battery-low", href: "/symptoms/menopause-fatigue" },
  { label: "Brain Fog", icon: "cloud", href: "/symptoms/brain-fog-memory" },
  { label: "Mood Changes", icon: "brain", href: "/symptoms/mood-changes-anxiety" },
  { label: "Weight Changes", icon: "scale", href: "/symptoms/hormonal-weight-gain" },
] as const;

// ─── Services ───────────────────────────────────────────────
export const SERVICES = [
  {
    id: "bhrt",
    title: "Bioidentical Hormone Therapy",
    shortTitle: "BHRT",
    description:
      "Personalized estrogen, progesterone, and testosterone balancing using bioidentical hormones that mirror your body's own chemistry. We start with comprehensive testing and tailor your protocol to your unique needs.",
    icon: "leaf",
    featured: true,
  },
  {
    id: "nutrition",
    title: "Nutrition & Hydration",
    shortTitle: "Nutrition",
    description:
      "Whole-food, anti-inflammatory dietary guidance designed to support hormonal balance from the inside out. Proper hydration and nutrient-dense eating are foundational to every protocol we build.",
    icon: "apple",
    featured: true,
  },
  {
    id: "stress",
    title: "Stress Reduction",
    shortTitle: "Stress Relief",
    description:
      "Increased focus on mindfulness, breathwork, spirituality and social connections help calm the nervous system. Chronic stress affects hormone balance — managing it is part of every plan we build.",
    icon: "wind",
    featured: true,
  },
  {
    id: "sleep",
    title: "Sleep Optimization",
    shortTitle: "Sleep",
    description:
      "Sleep protocols that address common causes of insomnia and restless nights. Quality sleep is when your body repairs, restores, and rebalances hormones.",
    icon: "moon",
    featured: true,
  },
  {
    id: "exercise",
    title: "Exercise & Movement",
    shortTitle: "Movement",
    description:
      "Cardiovascular fitness, strength training, and brain-oxygenating movement tailored to your energy levels and goals. The right exercise at the right intensity makes all the difference.",
    icon: "dumbbell",
    featured: false,
  },
  {
    id: "detox",
    title: "Detox Support",
    shortTitle: "Detox",
    description:
      "Support your body's natural elimination pathways through sweat, digestion, and reducing toxic exposure.",
    icon: "droplets",
    featured: false,
  },
  {
    id: "natural-remedies",
    title: "Natural Remedies",
    shortTitle: "Natural Remedies",
    description:
      "Herbs, targeted supplements, and outdoor time prescriptions that work alongside your body's natural healing processes. Nature provides powerful tools when you know how to use them.",
    icon: "flower",
    featured: false,
  },
  {
    id: "thyroid",
    title: "Thyroid Assessment",
    shortTitle: "Thyroid",
    description:
      // Kim 2026-08-12: adrenal removed — "I need to learn more about adrenal health."
      "Assessment of thyroid function — a system that profoundly impacts energy, weight, mood, and hormonal balance, and one whose symptoms overlap heavily with perimenopause.",
    icon: "activity",
    featured: false,
  },
  {
    id: "testing",
    title: "Comprehensive Testing",
    shortTitle: "Testing",
    description:
      // Kim 2026-08-12: mold and Lyme removed — "I don't do that yet."
      "Comprehensive hormone and thyroid panels, so decisions rest on what your levels actually show rather than on symptoms alone.",
    icon: "microscope",
    featured: false,
  },
] as const;

export const FEATURED_SERVICES = SERVICES.filter((s) => s.featured);

// ─── Testimonials ───────────────────────────────────────────
export const TESTIMONIALS = [
  {
    id: 9,
    quote:
      "Kim was professional but I also left feeling like she truly cared. She even followed up with me to see how things were going. I am grateful to find someone as great as Kim!",
    name: "Natalie K.",
    context: "",
    // The homepage quote. See FEATURED_TESTIMONIAL below.
    featured: true,
  },
  {
    id: 10,
    quote:
      "I was impressed by her ability to listen to the problems and take time to understand, treat, and teach.",
    name: "Allison G.",
    context: "",
    featured: false,
  },
  {
    id: 11,
    quote:
      "Kim is so thoughtful, patient, friendly and easy to work with. I can tell she truly cares! So grateful I found her!",
    name: "Alyssa C.",
    context: "",
    featured: false,
  },
  {
    id: 12,
    quote:
      "I rarely leave reviews, but Kim is that amazing. She is professional, kind, and personable. It's easy to tell that she truly wants you to feel better and enjoy a better quality of life.",
    name: "Beccah G.",
    context: "",
    featured: false,
  },
] as const;

/*
 * All four render on /testimonials (2026-11-11). The homepage quotes Google
 * reviews instead (GOOGLE_REVIEWS below), so each quote still appears exactly
 * once sitewide. The `featured` flags are kept as data, unused for now.
 */

// ─── Quiz Questions ─────────────────────────────────────────
export interface QuizOption {
  label: string;
  value: string;
  score: number;
  serviceWeights: Record<string, number>;
  callout?: string;
}

export interface QuizQuestion {
  id: string;
  question: string;
  description: string;
  options: QuizOption[];
}

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: "sleep",
    question: "How would you describe your sleep?",
    description: "Think about a typical night over the past month.",
    options: [
      {
        label: "I sleep well and wake refreshed",
        value: "good",
        score: 1,
        serviceWeights: {},
      },
      {
        label: "It takes me a while to fall asleep",
        value: "falling-asleep",
        score: 2,
        serviceWeights: { sleep: 3, stress: 2, "natural-remedies": 1 },
      },
      {
        label: "I wake up frequently during the night",
        value: "waking",
        score: 3,
        serviceWeights: { sleep: 3, bhrt: 2, stress: 1 },
        callout: "Frequent night waking is commonly reported during perimenopause — estrogen and progesterone both play a role in regulating sleep. Sleep changes are one of the most common things women bring to a hormone evaluation.",
      },
      {
        label: "I rarely get more than 5 hours",
        value: "severe",
        score: 4,
        serviceWeights: { sleep: 4, bhrt: 3, "thyroid": 2 },
        callout: "Chronically short sleep isn't just fatigue — it disrupts cortisol, thyroid function, and your body's ability to regulate itself. This pattern deserves real attention.",
      },
    ],
  },
  {
    id: "energy",
    question: "How are your energy levels throughout the day?",
    description: "Consider your typical daily pattern.",
    options: [
      {
        label: "Steady energy all day",
        value: "steady",
        score: 1,
        serviceWeights: {},
      },
      {
        label: "I crash in the afternoon",
        value: "afternoon-crash",
        score: 2,
        serviceWeights: { nutrition: 3, "thyroid": 2, exercise: 1 },
      },
      {
        label: "I need caffeine just to function",
        value: "caffeine-dependent",
        score: 3,
        serviceWeights: {
          "thyroid": 3,
          nutrition: 2,
          sleep: 2,
        },
        callout: "Persistent reliance on caffeine is often worth evaluating alongside thyroid function, which is part of a comprehensive hormone workup.",
      },
      {
        label: "I'm exhausted no matter what I do",
        value: "exhausted",
        score: 4,
        serviceWeights: {
          "thyroid": 4,
          bhrt: 3,
          testing: 2,
        },
        callout: "Fatigue that doesn't resolve with rest is one of the clearest signals that your body needs more than lifestyle tweaks. This is worth a real look at your hormones and thyroid.",
      },
    ],
  },
  {
    id: "mood",
    question: "How would you describe your mood and mental clarity?",
    description: "Think about how you've felt emotionally over the past few weeks.",
    options: [
      {
        label: "I feel like myself — stable and clear",
        value: "stable",
        score: 1,
        serviceWeights: {},
      },
      {
        label: "I'm more irritable or anxious than usual",
        value: "anxious",
        score: 2,
        serviceWeights: { stress: 3, bhrt: 2, "natural-remedies": 1 },
      },
      {
        label: "Brain fog — I forget words and lose focus",
        value: "brain-fog",
        score: 3,
        serviceWeights: { bhrt: 3, nutrition: 2, "thyroid": 2 },
        callout: "Cognitive changes like word-finding difficulty are commonly reported during perimenopause, and estrogen's role in cognition is an active area of research.",
      },
      {
        label: "I feel like a completely different person",
        value: "severe",
        score: 4,
        serviceWeights: { bhrt: 4, testing: 3, stress: 2 },
        callout: "Feeling like a stranger in your own skin is one of the most distressing aspects of hormonal imbalance — and one of the most common things Kim hears. Finding the root cause changes everything.",
      },
    ],
  },
  {
    id: "physical",
    question: "Are you experiencing any of these physical symptoms?",
    description: "Select the option that best matches your experience.",
    options: [
      {
        label: "None of these",
        value: "none",
        score: 1,
        serviceWeights: {},
      },
      {
        label: "Joint pain or stiffness",
        value: "joint-pain",
        score: 2,
        serviceWeights: { bhrt: 2, exercise: 2, detox: 1 },
      },
      {
        label: "Unexplained weight changes",
        value: "weight",
        score: 3,
        serviceWeights: {
          "thyroid": 3,
          nutrition: 3,
          testing: 2,
        },
        callout: "Unexplained weight changes — especially around the midsection — are often tied to cortisol, insulin, or thyroid patterns rather than just diet. Testing can pinpoint exactly what's happening.",
      },
      {
        label: "Hot flashes or night sweats",
        value: "hot-flashes",
        score: 3,
        serviceWeights: { bhrt: 4, "natural-remedies": 2 },
        callout: "Hot flashes and night sweats are among the most commonly reported perimenopausal symptoms, and there are both lifestyle and hormonal approaches worth discussing with a provider.",
      },
    ],
  },
  {
    id: "health-practices",
    question: "What does your current wellness routine look like?",
    description: "Be honest — there's no wrong answer here.",
    options: [
      {
        label: "I exercise regularly and eat well",
        value: "active",
        score: 1,
        serviceWeights: {},
      },
      {
        label: "I try but can't stay consistent",
        value: "inconsistent",
        score: 2,
        serviceWeights: { stress: 2, nutrition: 2, exercise: 1 },
      },
      {
        label: "I've let self-care slide — life got busy",
        value: "minimal",
        score: 3,
        serviceWeights: { nutrition: 3, exercise: 3, sleep: 2, stress: 2 },
      },
      {
        label: "I don't know where to start anymore",
        value: "overwhelmed",
        score: 4,
        serviceWeights: {
          nutrition: 3,
          exercise: 2,
          stress: 3,
          sleep: 2,
        },
      },
    ],
  },
  {
    id: "interest",
    question: "What are you most interested in exploring?",
    description: "Choose the area that resonates most right now.",
    options: [
      {
        label: "Bioidentical hormone therapy (BHRT)",
        value: "bhrt",
        score: 0,
        serviceWeights: { bhrt: 5, testing: 2 },
      },
      {
        label: "Natural remedies and lifestyle changes",
        value: "natural",
        score: 0,
        serviceWeights: {
          "natural-remedies": 4,
          nutrition: 3,
          exercise: 2,
        },
      },
      {
        label: "Comprehensive testing to find what's really going on",
        value: "testing",
        score: 0,
        serviceWeights: { testing: 5, "thyroid": 3 },
      },
      {
        label: "All of the above — I want a full plan",
        value: "all",
        score: 0,
        serviceWeights: {
          bhrt: 3,
          nutrition: 2,
          testing: 3,
          "natural-remedies": 2,
          stress: 1,
        },
      },
    ],
  },
  {
    id: "stage",
    question: "Where are you in your hormonal journey?",
    description: "This helps us understand which approaches may be most relevant.",
    options: [
      {
        label: "Peri-menopause (still having periods, but things are changing)",
        value: "peri",
        score: 0,
        serviceWeights: { bhrt: 2, stress: 2, "natural-remedies": 2 },
      },
      {
        label: "Post-menopause (periods have stopped for 12+ months)",
        value: "post",
        score: 0,
        serviceWeights: { bhrt: 3, exercise: 2, nutrition: 2 },
      },
      {
        label: "I'm not sure where I am",
        value: "unsure",
        score: 0,
        serviceWeights: { testing: 3, bhrt: 2 },
      },
      {
        label: "I'm earlier in my journey but already noticing changes",
        value: "early",
        score: 0,
        serviceWeights: {
          "natural-remedies": 3,
          nutrition: 2,
          stress: 2,
        },
      },
    ],
  },
];

// ─── Quiz Results Helpers ───────────────────────────────────
export function calculateQuizResults(
  answers: Record<string, string>
): { serviceId: string; score: number }[] {
  const scores: Record<string, number> = {};

  for (const [questionId, selectedValue] of Object.entries(answers)) {
    const question = QUIZ_QUESTIONS.find((q) => q.id === questionId);
    if (!question) continue;
    const option = question.options.find((o) => o.value === selectedValue);
    if (!option) continue;

    for (const [serviceId, weight] of Object.entries(option.serviceWeights)) {
      scores[serviceId] = (scores[serviceId] || 0) + weight;
    }
  }

  return Object.entries(scores)
    .map(([serviceId, score]) => ({ serviceId, score }))
    .sort((a, b) => b.score - a.score);
}

export function getOverallSeverity(
  answers: Record<string, string>
): "thriving" | "mild" | "moderate" | "significant" | "severe" {
  let total = 0;
  let count = 0;

  for (const [questionId, selectedValue] of Object.entries(answers)) {
    const question = QUIZ_QUESTIONS.find((q) => q.id === questionId);
    if (!question) continue;
    const option = question.options.find((o) => o.value === selectedValue);
    if (!option || option.score === 0) continue;
    total += option.score;
    count++;
  }

  if (count === 0) return "mild";
  const avg = total / count;
  if (avg === 1.0) return "thriving";
  if (avg <= 1.8) return "mild";
  if (avg <= 2.4) return "moderate";
  if (avg <= 3.1) return "significant";
  return "severe";
}

export function getSymptomCallouts(answers: Record<string, string>): string[] {
  const callouts: string[] = [];
  const symptomQuestions = ["sleep", "energy", "mood", "physical"];

  for (const questionId of symptomQuestions) {
    const selectedValue = answers[questionId];
    if (!selectedValue) continue;
    const question = QUIZ_QUESTIONS.find((q) => q.id === questionId);
    if (!question) continue;
    const option = question.options.find((o) => o.value === selectedValue);
    if (option?.callout) callouts.push(option.callout);
  }

  return callouts.slice(0, 2);
}

export const SEVERITY_MESSAGES: Record<
  string,
  { headline: string; body: string; cta: string }
> = {
  thriving: {
    headline: "You're Genuinely Thriving",
    body: "Every marker you shared points to a body and mind working in harmony. That's not common — and it's worth protecting. Hormonal health shifts gradually, and knowing your baseline now makes it much easier to stay ahead of changes as they come.",
    cta: "Kim loves talking with women who are feeling great — understanding where you are today makes navigating future changes so much easier. No agenda, just a conversation.",
  },
  mild: {
    headline: "You're in a Good Place — With Room to Optimize",
    body: "You're doing well overall, with a few areas where you've noticed things aren't quite right. These early signals are worth paying attention to — small, targeted adjustments at this stage can make a meaningful difference in how you feel over the next few years.",
    cta: "A short conversation with Kim can help clarify whether what you're noticing is worth addressing now or just something to keep an eye on. No pressure — she genuinely enjoys these conversations.",
  },
  moderate: {
    headline: "Your Body Is Sending Early Signals",
    body: "You're experiencing real, noticeable symptoms that are affecting your daily life in small but meaningful ways. These are exactly the kinds of patterns that respond well to a thoughtful, holistic approach — and getting ahead of them now is far easier than waiting.",
    cta: "Kim would love to walk you through your responses and what your options look like. A first conversation is mostly about understanding your history and what you've been noticing.",
  },
  significant: {
    headline: "Your Body Is Ready for Real Support",
    body: "Your answers point to patterns that are affecting your quality of life — sleep, energy, mood, or physical symptoms. Many women are told this is just 'getting older.' These patterns often have identifiable causes worth investigating.",
    cta: "This is exactly what Kim specializes in. She'd love to look at the full picture with you and help you understand what's actually happening and what's possible.",
  },
  severe: {
    headline: "You Deserve to Feel Like Yourself Again",
    body: "The symptoms you're describing are significant — and they're not things you should have to white-knuckle through. What you're experiencing is real, and it's worth discussing with a provider who works in this area specifically. You don't have to figure this out alone.",
    cta: "These are the conversations Kim has most often. A free consultation is a chance to look at the full picture together — it costs nothing.",
  },
};

export const QUIZ_DISCLAIMER =
  "This assessment is not a medical diagnosis. It is an educational starting point designed to help you identify patterns and start a conversation. The questions and insights were developed through current research in women's hormonal health and reviewed by Kim personally. Always consult a qualified healthcare provider before making changes to your health regimen.";

// ─── Blog / Resources ───────────────────────────────────────
export type BlogCategory = "Hormones" | "Nutrition" | "Lifestyle" | "Detox";

export const BLOG_CATEGORIES: BlogCategory[] = [
  "Hormones",
  "Nutrition",
  "Lifestyle",
  "Detox",
];

/* TODO: Replace placeholder articles with real content from Kim */
export const BLOG_POSTS = [
  {
    id: "understanding-bhrt",
    title: "Understanding Bioidentical Hormones: What They Are and Why They Matter",
    preview:
      "Bioidentical hormones are molecularly identical to the hormones your body produces naturally. Here's what that means for your health — and why it's different from conventional HRT.",
    category: "Hormones" as BlogCategory,
    date: "2026-03-15",
    readTime: "6 min read",
  },
  {
    id: "anti-inflammatory-eating",
    title: "The Anti-Inflammatory Plate: Eating for Hormonal Balance",
    preview:
      "What you eat directly impacts your hormone levels. Learn which foods support balance and which ones may be making your symptoms worse.",
    category: "Nutrition" as BlogCategory,
    date: "2026-03-08",
    readTime: "5 min read",
  },
  {
    id: "sleep-hormones",
    title: "Why Sleep Is the Most Underrated Hormone Therapy",
    preview:
      "During deep sleep, your body produces and regulates key hormones. If you're not sleeping well, everything else you're doing for your health is fighting an uphill battle.",
    category: "Lifestyle" as BlogCategory,
    date: "2026-02-28",
    readTime: "7 min read",
  },
  {
    id: "endocrine-disruptors",
    title: "Hidden Hormone Disruptors in Your Home (And Simple Swaps)",
    preview:
      "From plastics to cleaning products, everyday items can interfere with your endocrine system. Here are the biggest culprits and easy replacements.",
    category: "Detox" as BlogCategory,
    date: "2026-02-20",
    readTime: "4 min read",
  },
  {
    id: "perimenopause-signs",
    title: "7 Early Signs of Peri-Menopause You Shouldn't Ignore",
    preview:
      "Peri-menopause can start years before your periods stop. These are the subtle signals your body sends when hormones begin shifting — and what to do about them.",
    category: "Hormones" as BlogCategory,
    date: "2026-02-12",
    readTime: "5 min read",
  },
] as const;

// ─── Contact Form Options ───────────────────────────────────
export const CONTACT_SYMPTOMS = [
  "Insomnia",
  "Anxiety",
  "Brain Fog",
  "Joint Pain",
  "Fatigue",
  "Weight Gain",
  "Hot Flashes",
  "Other",
] as const;

export const CONTACT_METHODS = ["Email", "Phone", "Either"] as const;

/**
 * "How did you hear about Kim?" — the attribution question.
 *
 * Unglamorous and self-reported, and still the most reliable attribution
 * available to a practice this size. Bookings complete inside a cross-origin
 * Healthie iframe that exposes no completion event, so no amount of pixel work
 * can see them. This question is the only thing that catches phone calls,
 * word-of-mouth referrals, the print flyer, and direct traffic — the channels
 * that are otherwise entirely invisible.
 *
 * Keep the list short. A long list depresses completion and the extra
 * granularity is not actionable at this volume. See docs/07-TRACKING.md.
 */
export const HEAR_ABOUT_OPTIONS = [
  "Google search",
  "Facebook or Instagram",
  "Friend or family",
  "Flyer or event",
  "Another website",
  "Other",
] as const;

// ─── Footer ─────────────────────────────────────────────────
// Contact details deliberately live in lib/site.ts, not here — one source of
// truth for every business fact. See docs/00-BUSINESS-FACTS.md.
export const FOOTER_LINKS = {
  quickLinks: [
    { label: "About Kim", href: "/about" },
    { label: "Services & Pricing", href: "/services" },
    { label: CTA_LABELS.footer, href: "/book" },
    { label: `Book the ${OFFERINGS.newPatient.label}`, href: `/book/${OFFERINGS.newPatient.slug}` },
    { label: "Book a follow-up visit", href: `/book/${OFFERINGS.followUp.slug}` },
    { label: "FAQ", href: "/faq" },
    { label: "Symptom Quiz", href: "/quiz" },
    { label: "Testimonials", href: "/testimonials" },
  ],
  // Content pages aren't in the nav (already crowded), so the footer is their
  // main internal-link surface. Descriptive labels, not "learn more".
  learnLinks: [
    { label: "Perimenopause symptoms", href: "/symptoms" },
    { label: "What BHRT costs in Utah", href: "/bhrt-cost-utah" },
    { label: "BHRT vs traditional HRT", href: "/bhrt-vs-hrt" },
    { label: "Choosing a hormone provider", href: "/find-a-hormone-provider" },
    { label: "Utah service areas", href: "/service-areas" },
    { label: "Articles", href: "/resources" },
  ],
} as const;

// ─── Practice: mission, values, philosophy (Kim, 2026-11-11) ──
/**
 * From Kim's "Business Mission, Vision, Core Values & Brand Promise" and
 * "Philosophy of Care, Target Audience & Competitive Advantage" documents,
 * sent 2026-11-11. Her words, kept as close to verbatim as the content
 * standards allow. Edits are mechanical: "rather than" → "instead of",
 * "genuinely" dropped, nothing added. These are statements of intent and
 * approach, never outcome claims — keep them that way.
 *
 * Rendered on /about (mission, vision, philosophy, values, who Kim works with)
 * and /services (what care includes, what is different, the partnership).
 */
export const PRACTICE = {
  mission:
    "To empower women to optimize their health through individualized bioidentical hormone care, education, and lifestyle support so they can live with greater energy, vitality, and purpose, and be a powerful force for good in their families, communities, and the world.",
  vision:
    "To make quality, affordable, and accessible hormone care available to women through personalized guidance, education, and ongoing support. BHRT with Kim envisions women who feel empowered, healthy, and confident in their ability to use their God-given talents to enrich their families, communities, and the world around them.",

  values: [
    { title: "Prioritize your well-being", description: "Put your own oxygen mask on first. Caring for yourself is essential to having the capacity to care for others." },
    { title: "Pursue continuous growth", description: "Strive each day to learn, improve, and become better in both personal and professional life." },
    { title: "Practice self-acceptance", description: "Love and value yourself where you are today while remaining open to growth and positive change." },
    { title: "Live with purpose", description: "Recognize and develop your God-given talents and use them to make a meaningful difference in the lives of others." },
    { title: "Embrace challenges", description: "View life's challenges as opportunities for learning, growth, and resilience." },
    { title: "Give and receive support", description: "Accept help, build meaningful connections, and offer support to others." },
    { title: "Practice responsible stewardship", description: "Use your time, energy, finances, and resources wisely and intentionally." },
  ],

  /** The brand promise: what care with Kim includes. */
  promise: [
    { title: "Individualized hormone care", description: "Ordering and reviewing appropriate laboratory testing, evaluating hormone health, and prescribing medications when clinically appropriate." },
    { title: "Education and guidance", description: "Evidence-informed education and practical lifestyle recommendations on nutrition, exercise, sleep, and stress management." },
    { title: "Ongoing support", description: "Questions and concerns can be sent between appointments through secure messaging in the Healthie patient portal." },
    { title: "Shared decisions", description: "Help understanding the options, so each patient takes part in informed decisions about her own care." },
  ],

  /**
   * Philosophy of care. The insulin-resistance and PMOS statements carry
   * citations where they render (see `citations`), per the content standards.
   */
  philosophy: [
    "Women are intelligent, capable, and uniquely gifted, with meaningful contributions to make to their families, communities, and the world. Care at BHRT with Kim is built to give them the education, resources, and individualized attention they need to look after their health and keep the energy for what matters most to them.",
    "Hormone health depends on more than hormone levels. Lifestyle plays an essential role in metabolic health, hormonal balance, and healthy aging, so care pairs hormone therapy with four foundations: sleep, nutrition, physical activity, and stress management.",
    "Metabolic health is a central focus, including insulin resistance, which is associated with type 2 diabetes and with hormonal conditions such as PCOS. When clinically appropriate, continuous glucose monitors (CGMs) and medications, including GLP-1 therapies, may be part of a plan.",
    "The goal is not simply to help women lose weight, reverse aging, or return to the body they had at 20. The aim is to help them feel stronger and healthier in the stage of life they are in now, with realistic, sustainable goals for long-term health, independence, and healthy aging.",
    "Every visit includes education, encouragement, and accountability around those four foundations. Meaningful change takes time, and each woman's circumstances, challenges, and goals are different.",
  ],

  /** Who Kim works with. */
  audience: [
    { title: "Perimenopause", description: "Fluctuating hormone levels and the symptoms of the menopausal transition." },
    { title: "Menopause and postmenopause", description: "Symptoms related to declining estrogen and progesterone." },
    { title: "PMOS (formerly PCOS)", description: "Hormonal and metabolic concerns associated with polyendocrine metabolic ovarian syndrome, the name adopted in 2026 for polycystic ovary syndrome." },
    { title: "Other hormonal concerns", description: "Symptoms that warrant a closer look at hormonal and metabolic health." },
  ],

  /** What is different about the practice. */
  difference: [
    { title: "One provider, start to finish", description: "Patients work directly with Kim throughout their care, so they know who their provider is and can build a consistent relationship." },
    { title: "Plans made together, in writing", description: "Treatment plans come from shared decision-making, and agreed recommendations are given both verbally and in writing so next steps are clear." },
    { title: "Hormone training through WorldLink Medical", description: "Kim completed BHRT training through WorldLink Medical and uses its clinical education and treatment protocols to guide hormone management, with thoughtful prescribing and appropriate monitoring." },
    { title: "Lifestyle education alongside treatment", description: "Hormone therapy is one part of health. Visits include practical guidance on nutrition, sleep, exercise, and stress, and more individualized health coaching and mindset support is available on request." },
    { title: "Pay for services, not a membership", description: "A lean virtual practice with no office building to maintain. Patients pay for the appointments, lab tests, and medications they use, with no membership or program fees." },
  ],

  /** What Kim asks of patients — care is a partnership. */
  partnership: [
    { title: "Monitor at home", description: "Check blood pressure and measure waist and neck circumference at home as directed, and share the numbers with Kim." },
    { title: "Plan ahead for refills", description: "Book follow-up visits about two weeks before a medication refill is needed, and complete labs before the visit when they are ordered." },
    { title: "Communicate openly", description: "Share questions, symptoms, treatment experiences, and anything getting in the way of the plan through the Healthie patient portal." },
    { title: "Take an active role", description: "Work toward the lifestyle goals in the agreed plan, and keep up with monitoring and follow-up care." },
    { title: "Decide together", description: "Work with Kim to review progress, discuss options, and make informed decisions about care." },
  ],

  citations: {
    insulinResistance: {
      title: "Insulin Resistance & Prediabetes — NIDDK",
      url: "https://www.niddk.nih.gov/health-information/diabetes/overview/what-is-diabetes/prediabetes-insulin-resistance",
    },
    pmos: {
      title: "PCOS Is Being Renamed to PMOS: What It Means for Women — Stony Brook Medicine",
      url: "https://health.stonybrookmedicine.edu/pcos-renamed-pmos/",
    },
  },
} as const;

// ─── Google reviews ─────────────────────────────────────────
/**
 * Reviews from Kim's Google Business Profile, quoted on the site with a link
 * back. Empty until Dallin pastes them in (2026-11-11). While empty, the
 * homepage shows the existing testimonials instead — nothing is invented.
 *
 * Rules for adding one:
 *  - Exact text and the reviewer's name as shown on Google. Never edit a quote.
 *  - Do NOT add a review left in exchange for a free session. Kim offered that
 *    until 2026-09-22 (docs/00-BUSINESS-FACTS.md, "Never condition a discount
 *    on a review"); the FTC's 2024 review rule bars using an incentivized
 *    review without disclosing the incentive.
 *  - Never mark these up as Review or AggregateRating schema. Self-serving
 *    review markup is a manual-action risk, and `npm run verify` fails on it.
 */
export type GoogleReview = { name: string; quote: string };
/**
 * Supplied by Dallin 2026-11-11, copied from the GBP reviews list. All are
 * 5-star. Privacy and compliance choices, made deliberately:
 *  - First name and last initial only, matching TESTIMONIALS. A review is
 *    public, but the practice republishing it in marketing should not add
 *    to what identifies a patient.
 *  - Google truncates long reviews ("View full review"). Only COMPLETE
 *    sentences from the visible text are quoted; nothing is finished or
 *    paraphrased.
 *  - Christina O.'s review is left out: it lists her symptoms and an implied
 *    result, which is a patient's health detail used in marketing and reads
 *    as an outcome claim (docs/05-CONTENT-STANDARDS.md).
 *  - ⚠️ Several date from roughly August–September 2026, when Kim was giving a
 *    free first session in exchange for a review. Before this ships, Kim must
 *    confirm none of these were incentivized; any that were come out (FTC
 *    16 CFR 465 bars undisclosed incentivized reviews).
 */
export const GOOGLE_REVIEWS: GoogleReview[] = [
  { name: "Carrie L.", quote: "Kim has a way with her voice and her text that is so comforting!" },
  { name: "Cassie N.", quote: "I had a great experience working with Kim. She is very thorough and patient when discussing concerns, symptoms, and lab results. She takes the time to listen and I would highly recommend her!" },
  { name: "Katie S.", quote: "Kim is fantastic! She is honest and trustworthy. She recommends different options which I liked." },
  { name: "Jen J.", quote: "I highly recommend Kim! She is very knowledgeable." },
  { name: "Kris S.", quote: "Kim is the best! She was very helpful and attentive to my needs." },
  { name: "Rebecca H.", quote: "Loved working with Kim!" },
];
