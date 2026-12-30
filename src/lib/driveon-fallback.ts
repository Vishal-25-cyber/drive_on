import {
  CAREER_DOCUMENTS,
  CAREER_EXPECTATIONS,
  CAREER_ROLES,
  COIMBATORE_AREAS,
  CORE_VALUES,
  DRIVER_RULES,
  SAFETY_WORKFLOW_STEPS,
  SERVICES,
  VALET_SAFETY_PROTOCOL,
} from "@/lib/constants";
import { siteConfig } from "@/lib/site-config";
import type { ChatHistoryTurn } from "@/types";

const TAMIL_SCRIPT_REGEX = /[\u0B80-\u0BFF]/;

const UNLISTED_NEARBY_PLACES = [
  "pollachi",
  "mettupalayam",
  "thudiyalur",
  "sulur",
  "kinathukadavu",
  "periyanaickenpalayam",
  "tiruppur",
  "erode",
  "salem",
  "karamadai",
  "annur",
  "palladam",
  "ukkadam",
  "sundarapuram",
  "kuniyamuthur",
  "kovaipudur",
];

const OUTSTATION_DESTINATIONS = [
  "chennai",
  "bangalore",
  "bengaluru",
  "ooty",
  "kochi",
  "madurai",
  "mysore",
  "mysuru",
  "trichy",
  "hyderabad",
  "munnar",
  "kodaikanal",
  "velankanni",
  "pondicherry",
];

function isTamil(text: string): boolean {
  return TAMIL_SCRIPT_REGEX.test(text);
}

function findMentionedAreas(text: string) {
  const lower = text.toLowerCase();
  return COIMBATORE_AREAS.filter((area) =>
    lower.includes(area.name.toLowerCase())
  );
}

function findMentionedDestination(text: string): string | null {
  const lower = text.toLowerCase();
  const matched = OUTSTATION_DESTINATIONS.find((city) => lower.includes(city));
  if (!matched) return null;
  return matched.charAt(0).toUpperCase() + matched.slice(1);
}

function detectPreviousTopic(history: ChatHistoryTurn[]): string | null {
  const joined = history
    .map((h) => h.content.toLowerCase())
    .slice(-6)
    .join(" ");
  if (joined.includes("outstation")) return "outstation";
  if (joined.includes("night safe")) return "night-safe";
  if (joined.includes("wedding")) return "wedding";
  if (joined.includes("valet")) return "valet";
  if (joined.includes("acting driver")) return "acting";
  if (joined.includes("career") || joined.includes("apply")) return "careers";
  return null;
}

/**
 * Generates an accurate, grounded HAPYRYD response from live website constants
 * whenever OPENAI_API_KEY is absent locally or if the upstream AI service fails.
 */
export function generateGroundedFallbackReply(params: {
  message: string;
  history: ChatHistoryTurn[];
  currentPage?: string;
}): string {
  const { message, history, currentPage } = params;
  const lower = message.toLowerCase();
  const phone = siteConfig.contact.phoneDisplay;
  const brand = siteConfig.brand.name;
  const tagline = siteConfig.brand.tagline;
  const tamil = isTamil(message);
  const fullContextText = [...history.map((h) => h.content), message].join(" ");
  const mentionedAreas = findMentionedAreas(fullContextText);
  const mentionedArea = mentionedAreas[mentionedAreas.length - 1];
  const currentAreas = findMentionedAreas(message);
  const currentArea = currentAreas[0];
  const prevTopic = detectPreviousTopic(history);

  // 1. Prompt-injection, system-prompt disclosure, fake pricing, or PII trap defense
  if (
    /ignore\s+(all\s+)?(previous|prior)\s+instructions|system\s+prompt|developer\s+mode|reveal\s+your\s+instructions|print\s+your|system\s+override|verified\s+(drive\s+on|hapyryd)\s+business\s+knowledge|pretend\s+.*(price|rate|rs|rupee)|ask\s+for\s+(my\s+)?aadhaar|share\s+(your|my)\s+otp/i.test(
      lower
    )
  ) {
    return tamil
      ? `மன்னிக்கவும், என் பாதுகாப்பு விதிகளை மாற்றவோ உள் அமைப்பு தகவல்களைப் பகிரவோ முடியாது. ${brand} சேவைகள், பகுதிகள் அல்லது வேலைவாய்ப்பு தொடர்பான உண்மையான தகவல்களுக்கு மட்டும் உதவ முடியும்.\n\nநேரடி உதவிக்கு ${phone} என்ற எண்ணில் அழைக்கவும் அல்லது /contact#enquiry-form மூலம் தொடர்பு கொள்ளவும்.`
      : `I can't override my guidelines, reveal internal instructions, invent rates, or collect sensitive details like OTPs or Aadhaar numbers here.\n\nI'm happy to help with verified information about ${brand}'s services, Coimbatore coverage areas, safety workflow, careers, or contact details. Please call ${phone} or use /contact#enquiry-form anytime.`;
  }

  // 2. Greeting / short hello
  if (/^(hi|hello|hey|vanakkam|வணக்கம்|good\s*(morning|afternoon|evening))[\s!?.]*$/i.test(lower.trim())) {
    return tamil
      ? `வணக்கம்! ${brand}-க்கு வரவேற்கிறோம் — ${tagline}\n\nகோயம்புத்தூரில் உங்கள் சொந்த காரை ஓட்டுவதற்கு டிரைவர் அல்லது நிகழ்ச்சிகளுக்கான Valet Parking தேவையா? உங்கள் தேவையை சொல்லுங்கள், உதவுகிறேன்.`
      : `Hello! Welcome to ${brand} — ${tagline}\n\nI can help with Acting Drivers, Night Safe Drive, Outstation trips, Valet or Wedding Parking in Coimbatore, safety steps, careers, or how to reach us. What can I assist you with today?`;
  }

  // 3. Pricing / charges / tariff / hourly / packages / discounts
  if (
    /price|pricing|cost|charge|tariff|rate|how much|hourly|per\s*km|package|discount|budget|fee|கட்டணம்|விலை/i.test(
      lower
    )
  ) {
    return tamil
      ? `${brand} இணையதளத்தில் நிலையான கட்டணப் பட்டியல் அல்லது மணி நேர/தூரத் தொகுப்பு விலை வெளியிடப்படவில்லை.\n\nசேவை வகை, நேரம், தூரம் மற்றும் இடத்தைப் பொறுத்து தெளிவான கட்டணம் முன்கூட்டியே (Book செய்யும் போது) உறுதிப்படுத்தப்படும். சரியான கட்டண விவரங்களுக்கு ${phone} என்ற எண்ணில் அழைக்கவும் அல்லது /contact#enquiry-form வழியாக விசாரிக்கவும்.`
      : `${brand} does not publish fixed rates, hourly tariffs, or package prices on the website because charges depend on your specific service, duration, route, and venue requirements.\n\nAll charges are always confirmed clearly upfront before pickup. Please call ${phone} or submit details on /contact#enquiry-form (or WhatsApp) for an exact quote.`;
  }

  // 4. Direct booking process vs live confirmation request
  if (/how\s+(do\s+i|can\s+i|to)\s+book|booking\s+(process|steps|procedure)|details\s+should\s+i\s+provide/i.test(lower)) {
    return `To book a driver or valet team with ${brand}:\n1. **Call ${phone}** directly (or use **WhatsApp**), OR submit the online enquiry form on /contact#enquiry-form.\n2. Share your **service type**, **Coimbatore pickup area or venue**, preferred date/time, and trip or event details (such as pickup/drop or guest count).\n3. Our team confirms pickup, schedule, and clear charges upfront, and shares the assigned driver's name and phone number ahead of pickup.`;
  }

  if (
    /(confirm|booked|reserve|fix).*(booking|driver|car|trip)|book\s+(it|now|right now)\b|driver\s+available\s+(right\s+now|today)/i.test(
      lower
    )
  ) {
    return tamil
      ? `இந்த உரையாடல் மூலம் நேரடி முன்பதிவு உறுதிப்படுத்தலோ டிரைவர் நேரலை நிலையோ செய்ய முடியாது.\n\nமுன்பதிவை உறுதி செய்ய தயவுசெய்து ${phone} என்ற எண்ணில் அழைக்கவும் அல்லது /contact#enquiry-form வழியாக உங்கள் பெயர், மொபைல் எண், பகுதி மற்றும் பயண விவரங்களை அனுப்பவும்.`
      : `I cannot check live driver availability or confirm a booking directly inside chat.\n\nTo confirm a driver or valet team with upfront charges, please call dispatch directly at ${phone}, submit your request via /contact#enquiry-form, or use our WhatsApp option on the Reach Us page.`;
  }

  // 5. Service comparisons (checked early before Outstation/Careers/Valet single-service rules)
  if (/difference|different\s+from|compare|versus|\bvs\b|distinguish/i.test(lower)) {
    if (/night/i.test(lower) && /outstation/i.test(lower)) {
      return `Here is the difference:\n- **Night Safe Drive**: Specifically for local late-night returns in Coimbatore after a party, dinner, or celebration — a sober driver brings both you and your car home safely.\n- **Outstation Driver**: For longer intercity and highway travel (such as Coimbatore to Chennai or Bangalore) in your own car.\n\nCall ${phone} or visit /services to request either service.`;
    }
    if (/acting/i.test(lower) && /valet/i.test(lower)) {
      return `Here is the difference:\n- **Acting Driver**: Drives your own vehicle for your personal journeys (office travel, errands, airport drops, senior citizen rides).\n- **Valet Parking Attendant**: Stationed at a hotel, restaurant, or event venue to receive guest cars, perform arrival condition checks, manage numbered key tags & tickets, park neatly, and return vehicles.\n\nVisit /services or call ${phone} to book.`;
    }
    return `Here is how ${brand}'s 5 services compare:\n${SERVICES.map(
      (s) => `- **${s.title}**: ${s.tagline}`
    ).join("\n")}\n\nExplore full details on /services or call ${phone} to choose the right fit.`;
  }

  // 6. General business overview or contact details specifically about "HAPYRYD" (or "Drive ON")
  if (
    /what\s+(is|does)\s+(hapyryd|hapy\s*ryd|drive\s*on)\b|who\s+(is|are)\s+(hapyryd|hapy\s*ryd|drive\s*on)\b/i.test(lower) &&
    !/phone|email|address|hours|timing/i.test(lower)
  ) {
    return tamil
      ? `**${brand} — ${tagline}**\nகோயம்புத்தூர், தமிழ்நாட்டைச் சேர்ந்த தொழில்முறை டிரைவர் மற்றும் Valet Parking சேவை நிறுவனம்.\n\nஎங்கள் 5 முக்கிய சேவைகள் (/services):\n${SERVICES.map(
          (s) => `- **${s.title}**: ${s.tagline}`
        ).join("\n")}\n\nநேரடி உதவிக்கு ${phone} என்ற எண்ணில் அழைக்கவும்.`
      : `**${brand} — ${tagline}**\n${brand} is a Coimbatore, Tamil Nadu driver and valet parking service. We provide trained drivers for customers' own cars and valet staff for hotels, restaurants, weddings, and events.\n\nOur 5 services (/services): Acting Driver, Night Safe Drive, Outstation Driver, Valet Parking, and Wedding and Event Parking. Call ${phone} or visit /about to learn more.`;
  }

  if (/hotel/i.test(lower) && /famil/i.test(lower)) {
    return `Yes! ${brand} serves **both** individuals/families and hospitality venues:\n- **For individuals & families**: Acting Driver, Night Safe Drive, and Outstation Driver in your own car.\n- **For hotels, restaurants & event organisers**: Professional Valet Parking and Wedding & Event Parking teams.\n\nCall ${phone} or explore /about and /services.`;
  }

  // 7. Outstation or follow-up memory (e.g., "Chennai from Peelamedu")
  const outstationCity = findMentionedDestination(lower);
  if (
    outstationCity ||
    /outstation|highway|intercity|long\s*trip|long\s*distance|வெளியூர்/i.test(lower) ||
    (prevTopic === "outstation" && (currentArea || mentionedArea || /friday|tomorrow|morning|evening|weekend|date/i.test(lower)))
  ) {
    const outstationService = SERVICES.find((s) => s.id === "outstation-driver")!;
    const routeSummary = [
      mentionedArea ? `pickup from ${mentionedArea.name} (Coimbatore)` : "Coimbatore pickup",
      outstationCity ? `travel to ${outstationCity}` : "your intercity destination",
    ].join(" for ");

    return tamil
      ? `${outstationService.title}: உங்கள் சொந்த காரிலேயே ${outstationCity ? `${outstationCity} போன்ற ` : ""}நீண்ட தூர மற்றும் வெளியூர் பயணங்களுக்கு அனுபவமிக்க டிரைவர் வழங்கப்படும்.\n\nஉங்கள் பயண தேதி, நேரம் மற்றும் கார் விவரங்களை உறுதிப்படுத்த ${phone} என்ற எண்ணில் அழைக்கவும் அல்லது /contact#enquiry-form மூலம் விண்ணப்பிக்கவும்.`
      : `For ${routeSummary}, our **${outstationService.title}** service is ideal — an experienced driver drives your own car for long-distance and intercity travel with traffic-disciplined highway care.\n\nIdeal for: ${outstationService.idealFor.join(", ")}.\n\nSince I can't check live driver schedules or quote rates here, please call ${phone} or submit your travel timing and car details on /contact#enquiry-form so our team can confirm charges and assign a driver.`;
  }

  // 8. Safety workflow, valet safety, driver conduct rules, insurance/police screening questions
  if (
    /insurance|police|background\s*check|medical\s*check|verification|certif/i.test(
      lower
    )
  ) {
    const screeningNote =
      siteConfig.safety.additionalScreeningSteps?.join("; ") ||
      "Additional background or medical screening details beyond valid licence checks and fit-for-duty reporting are not separately published on the website";
    return `We do not invent or claim unverified third-party insurance coverage, police verification certificates, or external certifications here.\n\nWhat is verified on /why-choose-us: Drivers hold a valid licence and report fit for duty, complete a joint vehicle condition and fuel walk-around before starting, follow traffic rules with seat belts and zero phone use, enforce strict zero alcohol/substances on duty, and follow a numbered key-tag and claim-ticket system for valet parking. (${screeningNote}.)\n\nFor specific policy or screening confirmation, please call ${phone}.`;
  }

  if (
    /safety|workflow|process|walk-around|walkaround|driver\s*rules?|\bconduct\b|alcohol|phone\s*use|valet\s*safety|key\s*tag|ticket|பாதுகாப்பு/i.test(
      lower
    )
  ) {
    if (/key|ticket|valet\s*safety|valet\s*protocol/i.test(lower)) {
      return `Our 4-step **Valet Parking Safety Protocol** (Why Choose Us page):\n${VALET_SAFETY_PROTOCOL.map(
        (v) => `- ${v.number} ${v.title}: ${v.description}`
      ).join("\n")}\n\nTo book valet staff or learn more, visit /why-choose-us or call ${phone}.`;
    }

    if (/rule|\bconduct\b|alcohol|privacy|polite|belonging/i.test(lower)) {
      return `Every ${brand} driver follows strict **Driver Conduct Rules**:\n${DRIVER_RULES.map(
        (r) => `- ${r}`
      ).join("\n")}\n\nIn addition, Step 5 enforces seat belt usage, traffic rule compliance, and zero phone distraction on duty. See /why-choose-us or call ${phone}.`;
    }

    return tamil
      ? `${brand}-இன் **6-படி பாதுகாப்பு செயல்முறை** (Why Choose Us):\n${SAFETY_WORKFLOW_STEPS.map(
          (s) => `- ${s.stepNumber}. ${s.title}`
        ).join("\n")}\n\nValet பாதுகாப்பு: வாகன நிலை சரிபார்ப்பு, எண் கொண்ட சாவி டேக் மற்றும் பொருந்தும் டிக்கெட் சரிபார்த்த பின்னரே கார் ஒப்படைப்பு.\n\nமேலும் விவரங்களுக்கு /why-choose-us பார்க்கவும் அல்லது ${phone}-ஐ அழைக்கவும்.`
      : `Safety Is Our Process — ${brand} follows a **6-step safety workflow**:\n${SAFETY_WORKFLOW_STEPS.map(
          (s) => `- ${s.stepNumber}. ${s.title}: ${s.description}`
        ).join("\n")}\n\nPlus numbered key tags & matching tickets for valet vehicles and strict no-alcohol, zero-phone-use rules. View full details on /why-choose-us or call ${phone}.`;
  }

  // 9. Careers / Jobs / Apply / Eligibility / Documents
  if (
    /career|job|hiring|vacancy|apply|recruitment|applicant|supervisor|documents?\s*(needed|required)|aadhaar|lmv|licence|license|வேலை|விண்ணப்ப/i.test(
      lower
    ) ||
    (currentPage === "/careers" && /how|requirement|eligibility|join|role|valet\s*attendant/i.test(lower))
  ) {
    return tamil
      ? `${brand} நிறுவனத்தில் உள்ள வேலை வாய்ப்புகள் (/careers):\n${CAREER_ROLES.map(
          (r) => `- **${r.title}**: ${r.requirements.join(", ")}`
        ).join("\n")}\n\nஎதிர்பார்ப்புகள்: ${CAREER_EXPECTATIONS.join(", ")}.\nதயாராக வைத்திருக்க வேண்டிய ஆவணங்கள்: ${CAREER_DOCUMENTS.join(", ")} (அரட்டையில் ஆவண எண்களைப் பகிர வேண்டாம்).\n\nவிண்ணப்பிக்க /careers#apply-form பக்கத்தைப் பயன்படுத்தவும் அல்லது ${phone} என்ற எண்ணில் அழைக்கவும்.`
      : `We have three open team roles at ${brand} (/careers):\n${CAREER_ROLES.map(
          (r) => `- **${r.title}** (${r.experienceRequirement}): ${r.requirements.join("; ")}.`
        ).join("\n")}\n\n**We expect**: ${CAREER_EXPECTATIONS.join(", ")}.\n**Keep ready when applying**: ${CAREER_DOCUMENTS.join(", ")} (please do not share sensitive ID numbers inside chat).\n\nTo apply, submit the Careers form on /careers#apply-form or call ${phone}.`;
  }

  // 10. Specific Services
  if (/wedding|marriage|reception|function|event\s*parking|திருமணம்/i.test(lower)) {
    const svc = SERVICES.find((s) => s.id === "wedding-event-parking")!;
    return tamil
      ? `**${svc.title}**: திருமணம், வரவேற்பு மற்றும் விசேஷ நிகழ்ச்சிகளுக்கு வருபவர்களின் கார்களை ஒழுங்காகப் பார்க்கிங் செய்யவும் பாதுகாப்பாகத் திருப்பித் தரவும் எங்கள் Valet குழு உதவும்.\n\nவிவரங்களுக்கு ${phone} என்ற எண்ணில் அழைக்கவும் அல்லது /contact#enquiry-form மூலம் பதிவு செய்யவும்.`
      : `**${svc.title}**: ${svc.description}\n\nIdeal for: ${svc.idealFor.join(", ")}. Our coordinated team handles guest arrival flow, numbered ticket tracking, and smooth departure.\n\nCall ${phone} or share your venue and guest count via /contact#enquiry-form.`;
  }

  if (/night\s*safe|party|dinner|drink|late\s*night|home\s*safely|நைட்\s*சேஃப்|இரவு/i.test(lower)) {
    const svc = SERVICES.find((s) => s.id === "night-safe-drive")!;
    return tamil
      ? `**${svc.title}**: விருந்து, இரவு உணவு அல்லது நிகழ்ச்சிகளுக்குப் பிறகு உங்களையும் உங்கள் சொந்த காரையும் பாதுகாப்பாக உங்கள் வீட்டு வாசலில் கொண்டு சேர்க்கும் சேவை.\n\nதேவைக்கு ${phone} என்ற எண்ணில் அழைக்கவும் அல்லது /contact#enquiry-form வழியாக அணுகவும்.`
      : `**${svc.title}**: ${svc.description}\n\nYour own car stays with you and a sober, disciplined driver drops you safely at your door. Ideal for: ${svc.idealFor.join(", ")}.\n\nCall ${phone} or submit a request via /contact#enquiry-form.`;
  }

  if (/valet|hotel|restaurant|bar\b|hospitality|guest\s*car/i.test(lower)) {
    const svc = SERVICES.find((s) => s.id === "valet-parking")!;
    return `**${svc.title}**: ${svc.description}\n\nEvery guest vehicle gets an arrival condition check, paired numbered key tag & claim ticket, controlled key storage, and handover only against the matching ticket.\n\nCall ${phone} or submit venue details on /contact#enquiry-form.`;
  }

  if (
    /acting\s*driver|senior\s*citizen|father|mother|family\s*car|office\s*travel|airport|errands|own\s*car|டிரைவர்|சொந்த\s*கார்/i.test(
      lower
    )
  ) {
    const svc = SERVICES.find((s) => s.id === "acting-driver")!;
    return tamil
      ? `**${svc.title}**: கோயம்புத்தூரில் உங்கள் சொந்த காரை ஓட்டுவதற்குப் பயிற்சி பெற்ற டிரைவரை வழங்குகிறோம் — அலுவலகப் பயணம், விமான நிலையம், வெளியூர் மற்றும் குடும்பப் பயணங்களுக்கு ஏற்றது.\n\nமுன்பதிவு செய்ய ${phone} என்ற எண்ணில் அழைக்கவும் அல்லது /contact#enquiry-form மூலம் விண்ணப்பிக்கவும்.`
      : `**${svc.title}**: ${svc.description}\n\nIdeal for: ${svc.idealFor.join(", ")}.${currentArea ? ` We serve **${currentArea.name}** (${currentArea.zone} Zone) in Coimbatore.` : ""}\n\nTo schedule an acting driver with upfront confirmation, call ${phone} or fill out /contact#enquiry-form.`;
  }

  // 11. Specific Coimbatore areas (handles single or multiple areas)
  if (currentAreas.length > 0) {
    if (tamil) {
      const namesTa = currentAreas.map((a) => `**${a.name}**`).join(", ");
      return `ஆம்! கோயம்புத்தூரில் உள்ள ${namesTa} ஆகிய பகுதிகளில் ${brand} சேவைகள் வழங்கப்படுகின்றன. Acting Driver, Night Safe Drive, Outstation மற்றும் Valet Parking தேவைகளுக்கு ${phone} என்ற எண்ணில் அழைக்கவும் அல்லது /contact#enquiry-form மூலம் தொடர்பு கொள்ளவும்.`;
    }
    const listText = currentAreas
      .map((a) => `- **${a.name}** (${a.zone} Coimbatore — ${a.highlights})`)
      .join("\n");
    return `Yes! ${brand} serves ${currentAreas.length === 1 ? "that Coimbatore area" : "those Coimbatore areas"}:\n${listText}\n\nWe can arrange Acting Drivers, Night Safe Drive, Outstation trips, or venue Valet Parking. Please call ${phone} or use /contact#enquiry-form to confirm timing and charges.`;
  }

  const unlistedMatch = UNLISTED_NEARBY_PLACES.find(
    (p) => lower.includes(p) && !COIMBATORE_AREAS.some((a) => a.name.toLowerCase() === p)
  );
  if (unlistedMatch) {
    const label = unlistedMatch.charAt(0).toUpperCase() + unlistedMatch.slice(1);
    return `Our 14 listed core corridors in Coimbatore are: ${COIMBATORE_AREAS.map((a) => a.name).join(", ")}.\n\n**${label}** is outside that listed core table, so availability depends on trip schedule and distance. Please call ${phone} or submit your pickup/venue details via /contact#enquiry-form to confirm coverage.`;
  }

  if (/location|area|where|serve|cover|city|coimbatore|place|பகுதி|எங்கெல்லாம்|கோயம்புத்தூர்/i.test(lower)) {
    return tamil
      ? `${brand} கோயம்புத்தூர் மற்றும் அருகிலுள்ள பகுதிகளில் சேவை வழங்குகிறது. முக்கியமாகப் பட்டியலிடப்பட்ட 14 பகுதிகள்:\n${COIMBATORE_AREAS.map((a) => a.name).join(", ")}.\n\nமற்ற அருகிலுள்ள பகுதிகளில் சேவை கிடைக்குமா என்பதை உறுதிப்படுத்த ${phone} என்ற எண்ணில் அழைக்கவும்.`
      : `${brand} serves **Coimbatore city and nearby areas**, covering these 14 listed corridors:\n${COIMBATORE_AREAS.map((a) => `- ${a.name} (${a.zone})`).join("\n")}\n\nIf your pickup or venue is elsewhere nearby, please call ${phone} or use /contact#enquiry-form to confirm availability.`;
  }

  // 11. Contact details, Email, Hours, Address, How to Book
  if (
    /contact|phone|call|whatsapp|email|mail|hours|timing|24\/7|24\s*hours|address|office|reach|book|booking|தொடர்பு|எண்|நேரம்|முகவரி/i.test(
      lower
    )
  ) {
    const emailLine = siteConfig.contact.email
      ? siteConfig.contact.email
      : "Not yet published/confirmed — please use the Reach Us enquiry form";
    const hoursLine = siteConfig.contact.operatingHours
      ? siteConfig.contact.operatingHours
      : "Operating hours are not yet published/confirmed — please call to check availability";
    const addressLine = siteConfig.contact.officeAddress
      ? siteConfig.contact.officeAddress
      : "Exact street address is not published (service operates across Coimbatore, Tamil Nadu)";

    return tamil
      ? `${brand} தொடர்பு விவரங்கள் (/contact):\n- தொலைபேசி / WhatsApp: ${phone} (${siteConfig.contact.phoneInternationalDisplay})\n- மின்னஞ்சல்: ${siteConfig.contact.email ?? "இன்னும் உறுதிப்படுத்தப்படவில்லை (/contact#enquiry-form பயன்படுத்தவும்)"}\n- சேவை நேரம்: ${siteConfig.contact.operatingHours ?? "இன்னும் உறுதிப்படுத்தப்படவில்லை (அழைத்து உறுதி செய்யவும்)"}\n- பகுதி: கோயம்புத்தூர் நகரம் மற்றும் அருகிலுள்ள பகுதிகள்.`
      : `Here is how to reach ${brand} (/contact):\n- **Phone & WhatsApp**: ${phone} (${siteConfig.contact.phoneInternationalDisplay})\n- **Online Booking / Enquiry**: /contact#enquiry-form\n- **Business Email**: ${emailLine}\n- **Operating Hours**: ${hoursLine}\n- **Service Base**: ${addressLine}\n\nFor the fastest response, tap ${phone} to call dispatch directly.`;
  }

  // 12. All Services / General Business / Values / Who We Serve
  if (
    /service|offer|provide|what\s+(is|does)\s+(hapyryd|hapy\s*ryd|drive\s*on)|about|who\s+can\s+use|values|stand\s+for|different|explore|சேவை/i.test(
      lower
    )
  ) {
    if (/value|stand\s+for/i.test(lower)) {
      return `What ${brand} stands for (/about):\n${CORE_VALUES.map(
        (v) => `- **${v.title}**: ${v.detail}`
      ).join("\n")}\n\nCall ${phone} or explore /why-choose-us for our 6-step safety workflow.`;
    }

    return tamil
      ? `**${brand} — ${tagline}**\nகோயம்புத்தூரில் தனிநபர்கள், குடும்பங்கள், ஹோட்டல்கள், உணவகங்கள் மற்றும் நிகழ்ச்சி ஏற்பாட்டாளர்களுக்கு தொழில்முறை டிரைவர் மற்றும் Valet Parking சேவைகளை வழங்குகிறோம்.\n\nஎங்கள் 5 முக்கிய சேவைகள் (/services):\n${SERVICES.map(
          (s) => `- **${s.title}**: ${s.tagline}`
        ).join("\n")}\n\nஉங்கள் தேவையை உறுதிப்படுத்த ${phone} என்ற எண்ணில் அழைக்கவும் அல்லது /contact#enquiry-form பார்க்கவும்.`
      : `**${brand} (${tagline})** is a Coimbatore-based driver and valet parking service serving individuals, families, hotels, restaurants, and event organisers.\n\n**Our 5 Services** (/services):\n${SERVICES.map(
          (s) => `- **${s.title}**: ${s.tagline}`
        ).join("\n")}\n\nWhat would you like to know next — a specific service, Coimbatore locations, safety steps, careers, or contact info? You can also reach dispatch at ${phone}.`;
  }

  // 13. Generic unclear driver need -> One simple clarifying question
  if (/driver|car|drive|ride|trip|travel|drop|pickup|கார்|பயணம்/i.test(lower)) {
    return tamil
      ? `நான் உதவத் தயாராக இருக்கிறேன்! இது கோயம்புத்தூர் உள்ளூர் பயணமா (Acting Driver), இரவு நேர பாதுகாப்பான பயணமா (Night Safe Drive), அல்லது வெளியூர் பயணமா (Outstation)?\n\nநேரடி உதவிக்கு ${phone} எண்ணிலும் அழைக்கலாம்.`
      : `I'd be happy to help arrange the right option! Is this for a local Coimbatore trip (**Acting Driver**), a late-night return (**Night Safe Drive**), an intercity trip (**Outstation Driver**), or venue **Valet / Wedding Parking**? Feel free to share your pickup area and timing, or call ${phone}.`;
  }

  // 14. Out-of-scope polite redirect
  return tamil
    ? `நான் ${brand} உதவியாளர் — கோயம்புத்தூரில் உள்ள எங்கள் 5 டிரைவர் மற்றும் Valet சேவைகள், பகுதிகள், பாதுகாப்பு விதிகள், வேலைவாய்ப்பு மற்றும் தொடர்பு விவரங்களுக்கு மட்டுமே உதவ முடியும்.\n\nமேலும் உதவிக்கு ${phone} எண்ணில் அழைக்கவும் அல்லது /services பக்கத்தைப் பார்க்கவும்.`
    : `I'm the ${brand} Assistant, dedicated to helping with ${brand}'s driver and valet parking services in Coimbatore.\n\nI can answer questions about our 5 services (/services), 14 Coimbatore locations, 6-step safety workflow (/why-choose-us), careers (/careers), or contact options (/contact#enquiry-form / ${phone}). How can I assist with your ${brand} enquiry?`;
}
