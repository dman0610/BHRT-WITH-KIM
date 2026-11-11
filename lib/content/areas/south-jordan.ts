import type { GeoPage } from "../types";
import { COSTS, OFFERINGS, usd } from "@/lib/site";

/**
 * Southwest Salt Lake Valley. This was the anchor page until 2026-11-11, when
 * Kim moved the practice's base to Lehi; the "is there an office?" question
 * moved with it.
 *
 * Its distinct job now: the county-line question ("does a provider based in
 * Utah County cover Salt Lake County?") and what a Utah-based provider
 * changes compared with a national telehealth platform.
 */
export const southJordan: GeoPage = {
  slug: "service-areas/south-jordan",
  city: "South Jordan",
  county: "Salt Lake County",
  titleSegment: "BHRT in South Jordan, Utah — Virtual Care",
  description:
    "Bioidentical hormone therapy for women in South Jordan, Utah. Kim Yadon, FNP-C is licensed statewide and sees South Jordan patients by virtual visit.",
  h1: "Bioidentical Hormone Therapy in South Jordan, Utah",
  hubBlurb:
    "Southwest Salt Lake Valley. Why a practice based in Utah County makes no difference to a South Jordan patient.",
  intro:
    "Kim Yadon, FNP-C is a board-certified family nurse practitioner who provides bioidentical hormone replacement therapy to women in South Jordan and throughout Utah. The practice is based in Lehi, on the other side of Point of the Mountain, and every visit is virtual: a scheduled phone or video call instead of a trip to a clinic. The one in-person step is lab work, which runs through LabCorp at whichever patient service center is most convenient.",

  sections: [
    {
      heading: "Does a Utah County provider serve Salt Lake County?",
      paragraphs: [
        "Yes. Utah issues nurse practitioner licenses at the state level, not by county, so a Utah-licensed provider can see patients anywhere in the state.",
        "The county line matters for schools, local government and the drive home at 5 p.m. It does not affect eligibility, scheduling or price. An appointment can happen from a kitchen table in Daybreak, without forty minutes in the Point of the Mountain corridor.",
      ],
    },
    {
      heading: "What does a Utah-based provider actually change?",
      paragraphs: [
        "It means care comes from a Utah-licensed provider working in Utah, not from a national telehealth platform routing patients to whichever clinician happens to be available.",
        "Kim is licensed by the state of Utah and sees Utah patients. The practical differences show up in small ways: familiarity with where Utah patients actually get blood drawn, and prescriptions sent to a compounding pharmacy the patient chooses rather than one the practice owns. Many national hormone companies fill every prescription through a pharmacy they have a financial relationship with. That is a real distinction and it is worth asking any provider about.",
        "Anyone comparing options can verify a Utah license directly through the Utah Division of Professional Licensing, and that is a reasonable thing to do before booking with anyone.",
      ],
    },
    {
      heading: "How does a first appointment work?",
      paragraphs: [
        "It starts with a free phone consultation of about 15 minutes.",
        `That first call is short by design. It is a chance to ask questions, describe what has been going on, and find out whether working together makes sense — and Kim can provide a lab order at no charge if testing is the sensible next step. It is not a full evaluation and no treatment plan is delivered on that call. The full initial visit is a separate appointment of about 60 minutes, the first of two in the ${OFFERINGS.newPatient.label}.`,
      ],
    },
    {
      heading: "Where do South Jordan patients get lab work done?",
      paragraphs: [
        "Lab work runs through LabCorp, and the patient picks the location that suits them.",
        `After the order is placed, an email arrives with the details, the patient schedules with LabCorp directly, and the draw happens at a LabCorp patient service center. LabCorp operates locations across the Salt Lake Valley, so this is generally a short errand rather than a project. Lab fees are billed by the laboratory, not by the practice, and usually fall between ${usd(COSTS.labs.low)} to ${usd(COSTS.labs.high)} depending on which panels are ordered.`,
      ],
    },
    {
      heading: "What does hormone care cost here?",
      paragraphs: [
        `The introductory phone consultation is free. The ${OFFERINGS.newPatient.label}, at ${usd(OFFERINGS.newPatient.price ?? 0)}, pairs a 60-minute initial visit with a follow-up about 2½ months later.`,
        `Ongoing follow-ups are ${usd(OFFERINGS.followUp.price ?? 0)}. Medications and lab fees are not included in any option and are billed separately. Follow-up visits are typically every 3 months, or sooner if needed.`,
      ],
    },
  ],

  faqs: [
    {
      question: "Can a South Jordan resident book with a provider based in Lehi?",
      answer:
        "Yes. Utah issues nurse practitioner licenses at the state level, so a Utah-licensed provider can see patients anywhere in the state. Because consultations are virtual, the distance between South Jordan and Lehi has no effect on scheduling, cost or the care itself. The only in-person step is a blood draw at a LabCorp location the patient picks.",
    },
    {
      question: "Does a patient need to live near the practice?",
      answer:
        "No. Kim Yadon, FNP-C is licensed in Utah and sees patients anywhere in the state. Because visits are virtual, the distance between a patient and the practice makes no practical difference to scheduling or to care. Being located in Utah at the time of the visit is what matters, not proximity to any particular city.",
    },
    {
      question: "Is virtual hormone care as thorough as an in-person visit?",
      answer:
        "A hormone evaluation rests on history and laboratory testing rather than a physical exam, and both happen the same way regardless of format. The initial consultation runs about 60 minutes, which is longer than many in-person appointments. Anyone who needs a hands-on examination should be seen in person for that part of their care.",
    },
    {
      question: "How soon after labs is the follow-up?",
      answer:
        `Follow-up happens once results are back from the laboratory, and turnaround depends on which panels were ordered. After treatment begins, visits are typically every 3 months, or sooner if something needs attention. The ${OFFERINGS.newPatient.label} includes the first follow-up, about 2½ months after the initial visit.`,
    },
    {
      question: "Which pharmacy fills the prescription?",
      answer:
        "Any compounding pharmacy the patient chooses, when a prescription is appropriate. Patients are not tied to a pharmacy selected by the practice. This differs from many national hormone services, which fill every prescription through a pharmacy they own or have a financial arrangement with.",
    },
    {
      question: "How is a Utah nurse practitioner license verified?",
      answer:
        "The Utah Division of Professional Licensing maintains public license records, and anyone can look up a provider before booking. Checking a license is a reasonable step with any hormone provider, particularly online services where the prescribing clinician is not named clearly on the website.",
    },
  ],

  sources: [
    {
      label: "LabCorp — find a patient service center",
      url: "https://www.labcorp.com/labs-and-appointments",
    },
    {
      label: "Utah Division of Professional Licensing — verify a provider license",
      url: "https://dopl.utah.gov/",
    },
  ],

  breadcrumb: [{ name: "Service Areas", path: "/service-areas" }],

  related: [
    { label: "Hot flashes and night sweats", href: "/symptoms/hot-flashes-night-sweats" },
    { label: "What BHRT costs in Utah", href: "/bhrt-cost-utah" },
    { label: "Choosing a hormone provider", href: "/find-a-hormone-provider" },
    { label: "BHRT in Sandy", href: "/service-areas/sandy" },
  ],
};
