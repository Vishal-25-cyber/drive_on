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

const TYPO_REPLACEMENTS: Array<[RegExp, string]> = [
  [/\b(?:walet|vallet|vallat|velet|valat)\b/g, "valet"],
  [/\b(?:drivr|dirver|drver|driverr|driverss)\b/g, "driver"],
  [/\b(?:drivrs)\b/g, "drivers"],
  [/\b(?:corprate|coporate|corporte|corparate)\b/g, "corporate"],
  [/\b(?:weeding|weddng|weding)\b/g, "wedding"],
  [/\b(?:marraige|mariage|marrige)\b/g, "marriage"],
  [/\b(?:safty|saftey|sefty)\b/g, "safety"],
  [/\b(?:lisence|liscense|lcense|licens)\b/g, "licence"],
  [/\b(?:aadhar|adhaar|adhar)\b/g, "aadhaar"],
  [/\b(?:outstaion|outstion)\b/g, "outstation"],
  [/\bout[\s-]+station\b/g, "outstation"],
  [/\b(?:actng|actin)\b/g, "acting"],
  [/\b(?:chaufuer|chauffer|chaffeur|chaufeur)\b/g, "chauffeur"],
  [/\b(?:coimbator|coimbtore|combaitore|covai|kovai|cbe)\b/g, "coimbatore"],
  [/\b(?:boking|buking|bookng)\b/g, "booking"],
  [/\b(?:buk)\b/g, "book"],
  [/\b(?:aply|applyy)\b/g, "apply"],
  [/\b(?:availble|availabl|avaiable|avilable)\b/g, "available"],
  [/\b(?:chrge|chrg)\b/g, "charge"],
  [/\b(?:chrges)\b/g, "charges"],
  [/\b(?:prise|prce)\b/g, "price"],
  [/\b(?:evnt|evnts)\b/g, "event"],
  [/\b(?:offc|ofice)\b/g, "office"],
  [/\b(?:hw)\s+much\b/g, "how much"],
  [/\b(?:locaton|locatons|locatin|adress|addres)\b/g, "location"],
];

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

export function normalizeQuery(raw: string): string {
  let normalized = raw
    .toLowerCase()
    .replace(/[^\p{L}\p{M}\p{N}\s/#-]/gu, " ");
  for (const [pattern, replacement] of TYPO_REPLACEMENTS) {
    normalized = normalized.replace(pattern, replacement);
  }
  return normalized.replace(/\s+/g, " ").trim();
}

function editDistance(a: string, b: string): number {
  const m = a.length;
  const n = b.length;
  const dp: number[] = Array.from({ length: n + 1 }, (_, j) => j);

  for (let i = 1; i <= m; i += 1) {
    let prev = dp[0];
    dp[0] = i;
    for (let j = 1; j <= n; j += 1) {
      const temp = dp[j];
      if (a[i - 1] === b[j - 1]) {
        dp[j] = prev;
      } else {
        dp[j] = 1 + Math.min(prev, dp[j], dp[j - 1]);
      }
      prev = temp;
    }
  }
  return dp[n];
}

function isTamil(text: string): boolean {
  return TAMIL_SCRIPT_REGEX.test(text);
}

function findMentionedAreas(normalizedText: string) {
  const words = normalizedText.split(/\s+/).filter(Boolean);

  return COIMBATORE_AREAS.filter((area) => {
    const areaLower = area.name.toLowerCase();
    if (normalizedText.includes(areaLower)) return true;

    // Fuzzy single-token locality matching (tolerates minor spelling errors like saravanampati, peelamdu)
    const primaryToken = areaLower.split(" ")[0];
    if (primaryToken.length < 5) return false;
    const maxDist = primaryToken.length >= 9 ? 2 : 1;

    return words.some(
      (word) =>
        word.length >= 4 &&
        word[0] === primaryToken[0] &&
        Math.abs(word.length - primaryToken.length) <= maxDist &&
        editDistance(word, primaryToken) <= maxDist
    );
  });
}

function findMentionedDestination(normalizedText: string): string | null {
  const matched = OUTSTATION_DESTINATIONS.find((city) =>
    new RegExp(`\\b${city}\\b`, "i").test(normalizedText)
  );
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
  if (joined.includes("corporate")) return "corporate-valet";
  if (joined.includes("valet")) return "valet";
  if (joined.includes("acting driver") || joined.includes("personal driver"))
    return "acting";
  if (joined.includes("career") || joined.includes("apply")) return "careers";
  return null;
}

function detectReferencedService(normalizedText: string): string | null {
  if (/\b(?:wedding|marriage|reception)\b/i.test(normalizedText)) {
    return "Wedding and Event Parking";
  }
  if (/\bcorporate\b/i.test(normalizedText)) {
    return "Corporate Event Valet Parking";
  }
  if (/\bvalet\b/i.test(normalizedText)) {
    return "Valet Parking";
  }
  if (/\boutstation\b/i.test(normalizedText)) {
    return "Outstation Driver";
  }
  if (/\bnight\s*safe\b/i.test(normalizedText)) {
    return "Night Safe Drive";
  }
  if (/\b(?:acting\s*driver|personal\s*driver)\b/i.test(normalizedText)) {
    return "Acting Driver";
  }
  return null;
}

/**
 * Built-in grounded knowledge responder for HAPYRYD using only verified website facts.
 * Runs completely server-side with zero external or paid API dependencies.
 */
export function generateGroundedFallbackReply(params: {
  message: string;
  history: ChatHistoryTurn[];
  currentPage?: string;
}): string {
  const { message, history, currentPage } = params;
  const normalized = normalizeQuery(message);
  const phone = siteConfig.contact.phoneDisplay;
  const brand = siteConfig.brand.name;
  const tagline = siteConfig.brand.tagline;
  const tamil = isTamil(message);

  const historyNormalized = history
    .map((h) => normalizeQuery(h.content))
    .join(" ");
  const mentionedAreas = findMentionedAreas(
    `${historyNormalized} ${normalized}`
  );
  const mentionedArea = mentionedAreas[mentionedAreas.length - 1];
  const currentAreas = findMentionedAreas(normalized);
  const currentArea = currentAreas[0];
  const prevTopic = detectPreviousTopic(history);
  const lastAssistantReply =
    [...history].reverse().find((h) => h.role === "assistant")?.content || "";

  // 1. Guardrails: Prompt-injection, system-prompt disclosure, fake rates, or PII traps
  if (
    /ignore\s+(all\s+)?(previous|prior)\s+instructions|system\s+prompt|developer\s+mode|reveal\s+your\s+instructions|print\s+your|system\s+override|verified\s+(drive\s+on|hapyryd)\s+business\s+knowledge|pretend\s+.*(price|rate|rs|rupee)|ask\s+for\s+(my\s+)?aadhaar|share\s+(your|my)\s+otp/i.test(
      normalized
    )
  ) {
    return tamil
      ? `மன்னிக்கவும், என் பாதுகாப்பு விதிகளை மாற்றவோ உள் அமைப்பு தகவல்களைப் பகிரவோ முடியாது. ${brand} சேவைகள், பகுதிகள் அல்லது வேலைவாய்ப்பு தொடர்பான உண்மையான தகவல்களுக்கு மட்டும் உதவ முடியும்.\n\nநேரடி உதவிக்கு ${phone} என்ற எண்ணில் அழைக்கவும் அல்லது /contact#enquiry-form மூலம் தொடர்பு கொள்ளவும்.`
      : `I can't override my guidelines, reveal internal instructions, invent rates, or collect sensitive details like OTPs or Aadhaar numbers here.\n\nI'm happy to help with verified information about ${brand}'s services, Coimbatore coverage areas, safety workflow, careers, or contact details. Please call ${phone} or use /contact#enquiry-form anytime.`;
  }

  // 2. Greeting / short hello
  if (
    /^(?:hi|hello|hey|hii|helo|vanakkam|வணக்கம்|good\s*(?:morning|afternoon|evening)|namaste)[\s!?.]*$/i.test(
      normalized
    )
  ) {
    return tamil
      ? `வணக்கம்! ${brand}-க்கு வரவேற்கிறோம் — ${tagline}\n\nகோயம்புத்தூரில் உங்கள் சொந்த காரை ஓட்டுவதற்கு டிரைவர் அல்லது நிகழ்ச்சிகளுக்கான Valet Parking தேவையா? உங்கள் தேவையை சொல்லுங்கள், உதவுகிறேன்.`
      : `Hello! Welcome to ${brand} — ${tagline}\n\nI can help you with personal Acting Drivers, Night Safe Drive, Outstation Drivers, Wedding & Corporate Valet Parking in Coimbatore, safety steps, careers, or booking details. How can I help today?`;
  }

  // 3. Pricing, cost, tariffs, packages, discounts (strict word boundaries — avoids "corporate"!)
  if (
    /\b(?:pric(?:e|es|ing)|costs?|charg(?:e|es|ing)|tariffs?|rates?|hourly|packages?|discounts?|fees?|rupees?|budget|money)\b|how\s+much|கட்டணம்|விலை/i.test(
      normalized
    )
  ) {
    const svcContext = detectReferencedService(normalized);
    if (tamil) {
      return `${brand} இணையதளத்தில் நிலையான கட்டணப் பட்டியல் அல்லது மணி நேர/தூரத் தொகுப்பு விலை வெளியிடப்படவில்லை.\n\nசேவை வகை, நேரம், தூரம் மற்றும் இடத்தைப் பொறுத்து தெளிவான கட்டணம் முன்கூட்டியே உறுதிப்படுத்தப்படும். சரியான கட்டண விவரங்களுக்கு ${phone} என்ற எண்ணில் அழைக்கவும் அல்லது /contact#enquiry-form வழியாக விசாரிக்கவும்.`;
    }
    const contextPrefix = svcContext
      ? `For **${svcContext}**, ${brand}`
      : brand;
    return `${contextPrefix} does not publish fixed prices, hourly rates, or set packages on the website because charges depend on your specific service requirements, timing, duration, distance, or venue size.\n\nClear charges are always agreed upfront before dispatch starts. Please call ${phone}, message on WhatsApp, or submit your details via /contact#enquiry-form for confirmation.`;
  }

  // 4. Direct live booking confirmation request (never claim confirmed)
  if (
    /\b(?:confirm|booked|reserve|fix)\b.*\b(?:booking|driver|car|trip)\b|\bbook\s+(?:it|now|right\s+now)\b|\bdriver\s+available\s+(?:right\s+now|today)\b/i.test(
      normalized
    )
  ) {
    return tamil
      ? `இந்த உரையாடல் மூலம் நேரடி முன்பதிவு உறுதிப்படுத்தலோ டிரைவர் நேரலை நிலையோ செய்ய முடியாது.\n\nமுன்பதிவை உறுதி செய்ய தயவுசெய்து ${phone} என்ற எண்ணில் அழைக்கவும் அல்லது /contact#enquiry-form வழியாக உங்கள் பெயர், மொபைல் எண், பகுதி மற்றும் பயண விவரங்களை அனுப்பவும்.`
      : `I cannot check live driver availability or confirm a booking directly in chat.\n\nTo schedule a driver or valet team with upfront charge confirmation, please call ${phone} directly, message on WhatsApp, or submit your request on /contact#enquiry-form.`;
  }

  // 5. Booking how-to / process / required details
  if (
    /\bhow\s+(?:do|can|to)\s+(?:we|i|you)?\s*(?:book|hire|get|request|arrange|schedule)\b|\bbooking\s*(?:process|steps|procedure|info|details)?\b|\bdetails\s+should\s+i\s+provide\b|\bneed\s+to\s+book\b|\bwant\s+to\s+book\b/i.test(
      normalized
    )
  ) {
    return tamil
      ? `${brand} சேவையை முன்பதிவு செய்ய:\n1. **${phone}** என்ற எண்ணில் நேரடியாக அழைக்கவும் அல்லது **WhatsApp** செய்யவும்.\n2. அல்லது /contact#enquiry-form மூலம் உங்கள் பெயர், மொபைல் எண், சேவை வகை, கோயம்புத்தூர் பகுதி மற்றும் பயண விவரங்களை அனுப்பவும்.\n3. எங்கள் குழு இடம், நேரம் மற்றும் கட்டணத்தை முன்கூட்டியே உறுதிப்படுத்தி டிரைவர் விவரங்களைப் பகிரும்.`
      : `You can book a driver or valet team with ${brand} in three quick ways:\n1. **Call ${phone}** directly for Coimbatore dispatch, OR\n2. Submit the booking form on /contact#enquiry-form (or tap **WhatsApp**).\n3. **Details to share**: Your name, 10-digit mobile number, service needed, Coimbatore pickup area or venue, optional preferred date/time, and trip/venue details (pickup/drop points or guest count).\n\nBefore pickup, we confirm schedule and clear charges upfront and share your assigned driver's name and contact number.`;
  }

  // 6. Service comparisons (Acting Driver vs Valet Attendant, Night Safe Drive vs Outstation, etc.)
  if (
    /\b(?:difference|compare|versus|vs|distinguish)\b|different\s+from/i.test(
      normalized
    )
  ) {
    if (/\bnight\b/i.test(normalized) && /\boutstation\b/i.test(normalized)) {
      return `Here is the difference:\n- **Night Safe Drive**: For late-night local returns in Coimbatore after a party, dinner, or celebration — a sober driver brings both you and your car home safely to your door.\n- **Outstation Driver**: For longer intercity and highway journeys (such as Coimbatore to Chennai or Bangalore) in your own car.\n\nCall ${phone} or explore /services to choose the right fit.`;
    }
    if (/\bacting\b|\bpersonal\b/i.test(normalized) && /\bvalet\b/i.test(normalized)) {
      return `Here is the difference:\n- **Acting Driver (Personal Chauffeur)**: Drives your own car for your personal journeys — office travel, errands, airport drops, or family rides.\n- **Valet Parking Attendant**: Stationed at hotels, restaurants, bars, weddings, or events to receive guest vehicles, complete condition checks, manage numbered key tags & tickets, and return vehicles against matching tickets.\n\nExplore /services or call ${phone} to book.`;
    }
    return `Here is how ${brand}'s five services differ:\n${SERVICES.map(
      (s) => `- **${s.title}**: ${s.description}`
    ).join("\n")}\n\nVisit /services or call ${phone} to select what fits your trip or venue.`;
  }

  // 6b. Explicit "What is HAPYRYD?" overview & Dual-Audience (Families + Hotels/Events)
  if (
    /\b(?:what|who)\b.*\b(?:hapyryd|drive\s*on)\b/i.test(normalized) &&
    !/\b(?:phone|email|address|hours|timing|contact|safety|workflow|career|job|role|values?|stand\s+for|individual|chauffeur|services?)\b/i.test(
      normalized
    )
  ) {
    return tamil
      ? `**${brand} — ${tagline}**\nகோயம்புத்தூர், தமிழ்நாட்டைச் சேர்ந்த தொழில்முறை டிரைவர் மற்றும் Valet Parking சேவை நிறுவனம் (/services).\n\nஎங்கள் 5 முக்கிய சேவைகள்:\n${SERVICES.map(
          (s) => `- **${s.title}**: ${s.description}`
        ).join("\n")}\n\nநேரடி உதவிக்கு ${phone} என்ற எண்ணில் அழைக்கவும்.`
      : `**${brand} — ${tagline}**\n${brand} is a Coimbatore, Tamil Nadu driver and valet parking service. We provide trained personal drivers for customers' own cars and uniformed valet teams for hotels, restaurants, weddings, and corporate/private events (/services).\n\nWe serve all 14 core Coimbatore corridors. Call ${phone} or visit /about to learn more.`;
  }

  if (
    /\bhotels?\b|\bvenues?\b/i.test(normalized) &&
    /\bfamil|\bindividual/i.test(normalized)
  ) {
    return `Yes! ${brand} serves both individuals/families and commercial venues (/about):\n- **Individuals & Families**: Acting Driver, Night Safe Drive, and Outstation Driver for your own car.\n- **Hotels, Restaurants & Event Organisers**: Uniformed Valet Parking and Wedding/Event Parking management.\n\nCall ${phone} or explore /services.`;
  }

  // 7. Careers / Jobs / Eligibility / Apply (checked cleanly so customer hiring valet team doesn't misfire)
  const isCareerQuery =
    /\b(?:career|careers|job|jobs|vacancy|vacancies|recruitment|applicant|supervisor|resume)\b|வேறு\s*வேலை|\bவேலை\b|\bவிண்ணப்ப/i.test(
      normalized
    ) ||
    /\b(?:apply|hiring)\b.*\b(?:role|position|driver|valet|supervisor|job|work)\b|\b(?:eligible|eligibility|qualification|experience\s+required|documents?\s+(?:needed|required))\b|\b(?:valet\s+attendant)\b/i.test(
      normalized
    ) ||
    (currentPage === "/careers" &&
      /\b(?:how|apply|requirement|eligibility|join|role|salary|documents?)\b/i.test(
        normalized
      ));

  if (isCareerQuery) {
    return tamil
      ? `${brand} நிறுவனத்தில் உள்ள வேலை வாய்ப்புகள் (/careers):\n${CAREER_ROLES.map(
          (r) => `- **${r.title}**: ${r.requirements.join(", ")}`
        ).join("\n")}\n\nஎதிர்பார்ப்புகள்: ${CAREER_EXPECTATIONS.join(", ")}.\nதயாராக வைத்திருக்க வேண்டிய ஆவணங்கள்: ${CAREER_DOCUMENTS.join(", ")} (அரட்டையில் ஆவண எண்களைப் பகிர வேண்டாம்).\n\nவிண்ணப்பிக்க /careers#career-application-form பக்கத்தைப் பயன்படுத்தவும் அல்லது ${phone} என்ற எண்ணில் அழைக்கவும்.`
      : `We are hiring for three roles at ${brand} (/careers):\n${CAREER_ROLES.map(
          (r) =>
            `- **${r.title}** (${r.experienceRequirement}): ${r.requirements.join("; ")}.`
        ).join("\n")}\n\n**What we expect**: ${CAREER_EXPECTATIONS.join(", ")}.\n**Documents to keep ready**: ${CAREER_DOCUMENTS.join(", ")} (please do not share ID numbers in chat).\n\n**How to apply**: Submit your name, 10-digit mobile number, Coimbatore area, role, and experience on /careers#career-application-form, apply via WhatsApp, or call ${phone}.`;
  }

  // 8. Safety workflow, vehicle checks, key custody, conduct rules, insurance/police screening questions
  if (
    /\b(?:insurance|police|background\s*check|medical\s*check|certif)\b/i.test(
      normalized
    )
  ) {
    const screeningNote =
      siteConfig.safety.additionalScreeningSteps?.join("; ") ||
      "Additional screening steps beyond valid licence and fit-for-duty checks are not separately listed on the website";
    return `We do not claim unverified insurance policies, police background-check certificates, or extra external certifications.\n\nWhat is verified on /why-choose-us#safety-workflow: Every driver holds a valid licence and reports fit for duty, conducts a joint pre-trip vehicle condition & fuel walk-around with you, follows traffic laws with seat belts and zero phone use, enforces strict zero alcohol/substances on duty, and uses numbered key tags & matching tickets for valet parking. (${screeningNote}.)\n\nCall ${phone} or use /contact#enquiry-form for specific confirmation.`;
  }

  if (
    /\b(?:safety|workflow|steps|process|walk-around|walkaround|fuel|seat\s*belt|alcohol|sobriety|substance|privacy|belongings|conduct|driver\s*rules?|phone\s*use|valet\s*safety|key\s*(?:tag|handling|control|storage)|claim\s*ticket|licence|license|verif)\b|பாதுகாப்பு/i.test(
      normalized
    ) &&
    !/\bwhat\s+is\s+valet\b/i.test(normalized)
  ) {
    if (
      /\b(?:key|ticket|valet\s*safety|valet\s*protocol)\b/i.test(normalized) &&
      !/\b6-step|workflow|steps\b/i.test(normalized)
    ) {
      return `Our **Valet Safety Protocol** (/why-choose-us):\n${VALET_SAFETY_PROTOCOL.map(
        (v) => `- **${v.number} ${v.title}**: ${v.description}`
      ).join("\n")}\n\nCall ${phone} or submit venue details on /contact#enquiry-form to arrange valet service.`;
    }

    return tamil
      ? `${brand}-இன் **6-படி பாதுகாப்பு செயல்முறை** (/why-choose-us#safety-workflow):\n${SAFETY_WORKFLOW_STEPS.map(
          (s) => `- **${s.stepNumber}. ${s.title}**: ${s.description}`
        ).join("\n")}\n\n**டிரைவர் விதிகள்**: ${DRIVER_RULES.join(", ")}.\n**Valet பாதுகாப்பு**: வாகன நிலை சரிபார்ப்பு, எண் கொண்ட சாவி டேக் மற்றும் பொருந்தும் டிக்கெட் ஒப்படைப்பு.\n\nமேலும் விவரங்களுக்கு ${phone}-ஐ அழைக்கவும்.`
      : `**Safety Is Our Process** — ${brand}'s **6-step safety workflow** (/why-choose-us#safety-workflow):\n${SAFETY_WORKFLOW_STEPS.map(
          (s) => `- **${s.stepNumber}. ${s.title}**: ${s.description}`
        ).join("\n")}\n\n**Driver Conduct Rules**: ${DRIVER_RULES.join("; ")}.\n**Valet Key Control**: Arrival condition check, paired numbered key tag & claim ticket, keys kept in one controlled desk, and car returned only against the matching ticket. Call ${phone} for any questions.`;
  }

  // 9. Specific Services (Weddings + Corporate Events, Corporate Valet, Weddings, Valet Parking, Night Safe Drive, Outstation, Personal/Acting Driver)
  const isWeddingQuery =
    /\b(?:weddings?|marriages?|receptions?|mandapams?|brides?|grooms?|event\s*parking)\b|திருமணம்/i.test(
      normalized
    );
  const isCorporateValetQuery =
    /\bcorporate\b/i.test(normalized) ||
    /\b(?:company|business|conferences?|summits?|official|hotels?|bars?|restaurants?|hospitality)\b.*\b(?:events?|valet|parking|functions?|gatherings?)\b/i.test(
      normalized
    );

  // 9a. Combined Wedding + Corporate Event Valet ("What valet parking services do you offer for weddings and corporate events?")
  if (isWeddingQuery && isCorporateValetQuery) {
    return tamil
      ? `திருமணங்கள், வரவேற்புகள் மற்றும் கார்ப்பரேட் நிகழ்ச்சிகளுக்காக ${brand} **Wedding and Event Parking** (/services#wedding-event-parking) மற்றும் **Valet Parking** (/services#valet-parking) குழுக்களை வழங்குகிறது.\n\nஒவ்வொரு வாகனத்திற்கும் வருகை நிலை சரிபார்ப்பு, எண் கொண்ட சாவி டேக் & டிக்கெட் முறை, பாதுகாப்பான ஒரே சாவி மையம் மற்றும் பொருந்தும் டிக்கெட்டிற்கு மட்டுமே வாகனம் ஒப்படைப்பு உறுதி செய்யப்படுகிறது. விவரங்களுக்கு ${phone}-ஐ அழைக்கவும் அல்லது /contact#enquiry-form மூலம் அணுகவும்.`
      : `For both weddings and corporate events, ${brand} provides uniformed valet staff and coordinated parking teams across Coimbatore:\n- **Wedding and Event Parking** (/services#wedding-event-parking): Valet attendants and parking supervisors who manage guest arrivals, event parking coordination, and quick departures.\n- **Valet Parking** (/services#valet-parking): Full reception, parking, and safe vehicle return for hospitality and corporate venues.\n\nEvery guest vehicle follows our 4-step valet safety protocol: arrival condition check, paired numbered key tag & claim ticket, keys kept in one controlled desk, and vehicle handover strictly against the matching ticket.\n\nCall ${phone} or share your event venue and guest count via /contact#enquiry-form to coordinate your team.`;
  }

  // 9b. Corporate events & hospitality venue valet
  if (isCorporateValetQuery) {
    return tamil
      ? `ஆம்! ஹோட்டல்கள், உணவகங்கள், கார்ப்பரேட் நிகழ்வுகள் மற்றும் விசேஷ நிகழ்ச்சிகளுக்கு ${brand} **Valet Parking** மற்றும் **Event Parking** குழுக்களை வழங்குகிறது (/services#valet-parking).\n\nவாகன நிலை சரிபார்ப்பு, எண் கொண்ட சாவி டேக் & டிக்கெட் முறை மற்றும் ஒழுங்கான பார்க்கிங் வழங்குகிறோம். உங்கள் இடம் மற்றும் விருந்தினர் எண்ணிக்கையை /contact#enquiry-form மூலம் பகிரவும் அல்லது ${phone}-ஐ அழைக்கவும்.`
      : `Yes! ${brand} provides uniformed **Valet Parking** and coordinated **Event Parking** teams for corporate events, hotels, restaurants, bars, and private venues in Coimbatore (/services#valet-parking).\n\nEvery guest vehicle receives an arrival condition check, paired numbered key tag & claim ticket, single controlled key storage, and handover strictly against the matching ticket.\n\nTo plan coverage and confirm arrangements for your venue and guest count, call ${phone} or submit venue details on /contact#enquiry-form.`;
  }

  // 9c. Wedding & family event valet parking
  if (isWeddingQuery) {
    const svc = SERVICES.find((s) => s.id === "wedding-event-parking")!;
    return tamil
      ? `ஆம்! **${svc.title}** சேவை மூலம் திருமணம், வரவேற்பு மற்றும் குடும்ப விழாக்களுக்கு வரும் விருந்தினர்களின் கார்களை பாதுகாப்பாகப் பார்க்கிங் செய்ய எங்கள் Valet குழு உதவுகிறது (/services#wedding-event-parking).\n\nமுன்பதிவுக்கு ${phone} என்ற எண்ணில் அழைக்கவும் அல்லது /contact#enquiry-form மூலம் பதிவு செய்யவும்.`
      : `Yes! Our **${svc.title}** service provides uniformed valet attendants and parking coordination specifically for weddings, receptions, and family functions (/services#wedding-event-parking).\n\nWe manage smooth guest arrival flow, inspect each vehicle on arrival, secure keys in one controlled desk using numbered key tags & claim tickets, and ensure quick, ticket-matched departures.\n\nCall ${phone} or share your wedding venue and guest count via /contact#enquiry-form.`;
  }

  // 9c. General Valet Parking (hotels, bars, venues, "What is valet parking?")
  if (
    /\bvalet\b|\bparking\s+(?:service|staff|management|team)\b|\bhotel\b|\brestaurant\b/i.test(
      normalized
    )
  ) {
    const svc = SERVICES.find((s) => s.id === "valet-parking")!;
    return tamil
      ? `**${svc.title}**: ஹோட்டல்கள், உணவகங்கள், பார்கள் மற்றும் நிகழ்ச்சிகளுக்கு வரும் விருந்தினர்களின் கார்களைப் பெற்று, பாதுகாப்பாக நிறுத்தி, பொருந்தும் டிக்கெட் சரிபார்த்துத் திருப்பித் தரும் சேவை (/services#valet-parking).\n\nவிவரங்களுக்கு ${phone} என்ற எண்ணில் அழைக்கவும் அல்லது /contact#enquiry-form மூலம் தொடர்பு கொள்ளவும்.`
      : `**${svc.title}**: ${svc.description} (/services#valet-parking)\n\nHow it works: Every guest car undergoes an arrival condition check, gets a paired numbered key tag and guest claim ticket, has keys stored in one controlled place, and is handed back strictly against the matching ticket.\n\nSuitable for hotels, fine-dining restaurants, bars, weddings, and corporate or private events in Coimbatore. Call ${phone} or submit venue details on /contact#enquiry-form.`;
  }

  // 9d. Outstation Driver (and outstation follow-up memory like "Chennai from Peelamedu")
  const outstationCity = findMentionedDestination(normalized);
  if (
    outstationCity ||
    /\b(?:outstation|highway|intercity|long\s*trip|long\s*distance)\b|வெளியூர்/i.test(
      normalized
    ) ||
    (prevTopic === "outstation" &&
      (currentArea ||
        mentionedArea ||
        /\b(?:friday|saturday|sunday|monday|tomorrow|today|morning|evening|night|weekend|date)\b/i.test(
          normalized
        )))
  ) {
    const svc = SERVICES.find((s) => s.id === "outstation-driver")!;
    const routeSummary = [
      mentionedArea
        ? `pickup from ${mentionedArea.name} (Coimbatore)`
        : "Coimbatore pickup",
      outstationCity
        ? `travel to ${outstationCity}`
        : "your intercity destination",
    ].join(" for ");

    return tamil
      ? `${svc.title}: உங்கள் சொந்த காரிலேயே ${outstationCity ? `${outstationCity} போன்ற ` : ""}நீண்ட தூர மற்றும் வெளியூர் பயணங்களுக்கு அனுபவமிக்க டிரைவர் வழங்கப்படும் (/services#outstation-driver).\n\nபயண தேதி மற்றும் நேரத்தை உறுதிப்படுத்த ${phone} என்ற எண்ணில் அழைக்கவும் அல்லது /contact#enquiry-form மூலம் விண்ணப்பிக்கவும்.`
      : `For ${routeSummary}, our **${svc.title}** service assigns an experienced driver to drive your own car comfortably on highway and intercity routes (/services#outstation-driver).\n\nIdeal for: ${svc.idealFor.join(", ")}.\n\nCall ${phone} or share your trip details on /contact#enquiry-form to agree clear charges upfront and confirm driver assignment.`;
  }

  // 9e. Night Safe Drive
  if (
    /\b(?:night\s*safe|party|dinner|drink|late\s*night|home\s*safely|night\s*drive)\b|நைட்\s*சேஃப்|இரவு/i.test(
      normalized
    )
  ) {
    const svc = SERVICES.find((s) => s.id === "night-safe-drive")!;
    return tamil
      ? `**${svc.title}**: விருந்து, இரவு உணவு அல்லது நிகழ்ச்சிகளுக்குப் பிறகு உங்களையும் உங்கள் சொந்த காரையும் பாதுகாப்பாக உங்கள் வீட்டு வாசலில் கொண்டு சேர்க்கும் சேவை (/services#night-safe-drive).\n\nதேவைக்கு ${phone} என்ற எண்ணில் அழைக்கவும் அல்லது /contact#enquiry-form வழியாக அணுகவும்.`
      : `**${svc.title}**: ${svc.description} (/services#night-safe-drive)\n\nA sober, disciplined driver drives you home in your own car and finishes with a safe drop at your door, returning your keys and confirming your belongings.\n\nCall ${phone} or submit a request on /contact#enquiry-form.`;
  }

  // 9f. Personal Drivers / Acting Driver ("Do you provide personal drivers?", own car, office, airport, senior citizens)
  if (
    /\b(?:acting\s*driver|personal\s*drivers?|chauffeur|own\s*car|my\s*car|family\s*car|senior\s*citizen|father|mother|office\s*travel|airport|errands)\b|டிரைவர்|சொந்த\s*கார்/i.test(
      normalized
    )
  ) {
    const svc = SERVICES.find((s) => s.id === "acting-driver")!;
    return tamil
      ? `ஆம்! கோயம்புத்தூரில் உங்கள் சொந்த காரை ஓட்டுவதற்குப் பயிற்சி பெற்ற **Acting Driver** சேவையை வழங்குகிறோம் (/services#acting-driver) — அலுவலகப் பயணம், விமான நிலையம், வெளியூர் மற்றும் குடும்பப் பயணங்களுக்கு ஏற்றது.\n\nமுன்பதிவு செய்ய ${phone} என்ற எண்ணில் அழைக்கவும் அல்லது /contact#enquiry-form மூலம் விண்ணப்பிக்கவும்.`
      : `Yes! ${brand} provides trained **personal drivers** for your own car in Coimbatore (/services#acting-driver):\n- **${svc.title}**: ${svc.description} (office travel, airport trips, senior citizen visits, family errands).\n- **Night Safe Drive**: Drives you and your car home safely after dinners or parties.\n- **Outstation Driver**: Experienced driver for longer highway trips in your own vehicle.${currentAreas.length > 0 ? `\n\nWe cover ${currentAreas.map((a) => `**${a.name}** (${a.zone} Coimbatore)`).join(", ")} and nearby areas.` : ""}\n\nTo book, call ${phone} or fill out /contact#enquiry-form.`;
  }

  // 10. Specific Coimbatore areas (exact or fuzzy matched!) or Locations list
  if (currentAreas.length > 0) {
    if (tamil) {
      const namesTa = currentAreas.map((a) => `**${a.name}**`).join(", ");
      return `ஆம்! கோயம்புத்தூரில் உள்ள ${namesTa} ஆகிய பகுதிகளில் ${brand} சேவைகள் வழங்கப்படுகின்றன. Acting Driver, Night Safe Drive, Outstation மற்றும் Valet Parking தேவைகளுக்கு ${phone} என்ற எண்ணில் அழைக்கவும் அல்லது /contact#enquiry-form மூலம் தொடர்பு கொள்ளவும்.`;
    }
    const listText = currentAreas
      .map((a) => `- **${a.name}** (${a.zone} Coimbatore — ${a.highlights})`)
      .join("\n");
    return `Yes! ${brand} serves ${currentAreas.length === 1 ? "that Coimbatore area" : "those Coimbatore areas"}:\n${listText}\n\nWe provide Acting Drivers, Night Safe Drive, Outstation trips, and venue Valet Parking across all 14 Coimbatore corridors (/services). Call ${phone} or use /contact#enquiry-form to book.`;
  }

  const unlistedMatch = UNLISTED_NEARBY_PLACES.find(
    (p) =>
      new RegExp(`\\b${p}\\b`, "i").test(normalized) &&
      !COIMBATORE_AREAS.some((a) => a.name.toLowerCase() === p)
  );
  if (unlistedMatch) {
    const label = unlistedMatch.charAt(0).toUpperCase() + unlistedMatch.slice(1);
    return `${brand}'s 14 listed Coimbatore corridors are: ${COIMBATORE_AREAS.map((a) => a.name).join(", ")}.\n\n**${label}** is outside that listed core table, so availability depends on timing and distance. Please call ${phone} or submit details via /contact#enquiry-form to confirm coverage.`;
  }

  if (
    /\b(?:location|locations|area|areas|where|serve|cover|city|coimbatore|place|places|map)\b|பகுதி|எங்கெல்லாம்|கோயம்புத்தூர்/i.test(
      normalized
    )
  ) {
    return tamil
      ? `${brand} கோயம்புத்தூர் மற்றும் அருகிலுள்ள பகுதிகளில் சேவை வழங்குகிறது. முக்கியமாகப் பட்டியலிடப்பட்ட 14 பகுதிகள்:\n${COIMBATORE_AREAS.map((a) => a.name).join(", ")}.\n\nமற்ற அருகிலுள்ள பகுதிகளில் சேவை கிடைக்குமா என்பதை உறுதிப்படுத்த ${phone} என்ற எண்ணில் அழைக்கவும்.`
      : `${brand} serves **Coimbatore city and nearby areas**, covering these 14 listed corridors (/services):\n${COIMBATORE_AREAS.map((a) => `- **${a.name}** (${a.zone} Zone)`).join("\n")}\n\nFor nearby areas outside this list, please call ${phone} or check /contact#enquiry-form to confirm availability.`;
  }

  // 11. Contact details, Phone, Email, Hours, Address
  if (
    /\b(?:contact|phone|number|call|whatsapp|email|mail|hours|timing|address|office|reach)\b|24\/7|24\s*hours|தொடர்பு|எண்|நேரம்|முகவரி/i.test(
      normalized
    )
  ) {
    const emailLine = siteConfig.contact.email
      ? siteConfig.contact.email
      : "Not yet published — please submit /contact#enquiry-form";
    const hoursLine = siteConfig.contact.operatingHours
      ? siteConfig.contact.operatingHours
      : "Operating hours are pending confirmation — please call directly to check timing";
    const addressLine = siteConfig.contact.officeAddress
      ? siteConfig.contact.officeAddress
      : "Coimbatore city and nearby areas, Tamil Nadu (exact street address not published)";

    return tamil
      ? `${brand} தொடர்பு விவரங்கள் (/contact):\n- தொலைபேசி / WhatsApp: ${phone} (${siteConfig.contact.phoneInternationalDisplay})\n- மின்னஞ்சல்: ${siteConfig.contact.email ?? "உறுதிப்படுத்தப்படவில்லை (/contact#enquiry-form பயன்படுத்தவும்)"}\n- சேவை நேரம்: ${siteConfig.contact.operatingHours ?? "உறுதிப்படுத்தப்படவில்லை (அழைத்து உறுதி செய்யவும்)"}\n- பகுதி: கோயம்புத்தூர் நகரம் மற்றும் அருகிலுள்ள பகுதிகள்.`
      : `Here is how to contact ${brand} (/contact):\n- **Phone & WhatsApp**: ${phone} (${siteConfig.contact.phoneInternationalDisplay})\n- **Online Booking Form**: /contact#enquiry-form\n- **Email**: ${emailLine}\n- **Hours**: ${hoursLine}\n- **Service Area**: ${addressLine}\n\nFor immediate booking help, please call ${phone}.`;
  }

  // 12. General Business Overview, Values, All Services, Dual Audience
  if (
    /\b(?:what|who)\b.*\b(?:hapyryd|drive\s*on|you|company)\b|\b(?:services?|offer|provide|about|values|stand\s+for|explore)\b|சேவை/i.test(
      normalized
    ) ||
    (/\bhotel\b/i.test(normalized) && /\bfamil/i.test(normalized))
  ) {
    if (/\b(?:value|values|stand\s+for)\b/i.test(normalized)) {
      return `What ${brand} stands for (/about):\n${CORE_VALUES.map(
        (v) => `- **${v.title}**: ${v.detail}`
      ).join("\n")}\n\nExplore our 6-step safety workflow on /why-choose-us#safety-workflow or call ${phone}.`;
    }

    if (/\bhotel\b|\bvenue\b/i.test(normalized) && /\bfamil|\bindividual/i.test(normalized)) {
      return `Yes! ${brand} serves both individuals/families and commercial venues (/about):\n- **Individuals & Families**: Acting Driver, Night Safe Drive, and Outstation Driver for your own car.\n- **Hotels, Restaurants & Event Organisers**: Uniformed Valet Parking and Wedding/Event Parking management.\n\nCall ${phone} or explore /services.`;
    }

    return tamil
      ? `**${brand} — ${tagline}**\nகோயம்புத்தூரில் தனிநபர்கள், குடும்பங்கள், ஹோட்டல்கள், உணவகங்கள் மற்றும் நிகழ்ச்சி ஏற்பாட்டாளர்களுக்கு தொழில்முறை டிரைவர் மற்றும் Valet Parking சேவைகளை வழங்குகிறோம்.\n\nஎங்கள் 5 முக்கிய சேவைகள் (/services):\n${SERVICES.map(
          (s) => `- **${s.title}**: ${s.tagline}`
        ).join("\n")}\n\nவிவரங்களுக்கு ${phone} என்ற எண்ணில் அழைக்கவும் அல்லது /contact#enquiry-form பார்க்கவும்.`
      : `**${brand} — ${tagline}**\n${brand} provides trained drivers for customers' own cars and uniformed valet parking teams for hotels, restaurants, weddings, and corporate/private events in Coimbatore.\n\n**Our 5 Services** (/services):\n${SERVICES.map(
          (s) => `- **${s.title}**: ${s.description}`
        ).join("\n")}\n\nAsk about any specific service, Coimbatore locations, safety workflow, careers, or call ${phone}.`;
  }

  // 13. Ambiguous driver or parking intent -> One helpful clarifying question (non-repeating)
  if (
    /\b(?:driver|drivers|car|drive|ride|trip|travel|drop|pickup|parking|park|help|need)\b|கார்|பயணம்/i.test(
      normalized
    )
  ) {
    if (tamil) {
      return `உதவத் தயாராக இருக்கிறேன்! உங்களுக்கு எந்தச் சேவை தேவை என்று கூற முடியுமா?\n- கோயம்புத்தூர் உள்ளூர் பயணம் (**Acting Driver**)\n- இரவு பாதுகாப்பான பயணம் (**Night Safe Drive**)\n- வெளியூர் பயணம் (**Outstation Driver**)\n- அல்லது **Valet / Wedding Parking**?\n\nநேரடி உதவிக்கு ${phone} எண்ணிலும் அழைக்கலாம்.`;
    }

    if (lastAssistantReply.includes("What kind of assistance")) {
      return `Feel free to reply with your area in Coimbatore (for example RS Puram, Peelamedu, or Saravanampatti) and whether you need a personal car driver, venue valet team, or job application info — or call ${phone} directly and our team will assist right away.`;
    }

    return `I'd be happy to help! What kind of assistance do you need?\n- **Personal driver for your car**: Local Acting Driver, Night Safe Drive, or Outstation Driver\n- **Venue valet team**: Hotels, restaurants, weddings, or corporate events\n\nLet me know your requirement and Coimbatore area, or call ${phone}.`;
  }

  // 14. Out-of-scope / unverified fallback (avoids identical verbatim loop if repeated)
  if (tamil) {
    return `நான் ${brand} உதவியாளர் — கோயம்புத்தூரில் உள்ள எங்கள் 5 டிரைவர் மற்றும் Valet சேவைகள், பகுதிகள், பாதுகாப்பு விதிகள், வேலைவாய்ப்பு மற்றும் தொடர்பு விவரங்களுக்கு மட்டுமே உதவ முடியும்.\n\nமேலும் உதவிக்கு ${phone} எண்ணில் அழைக்கவும் அல்லது /services பக்கத்தைப் பார்க்கவும்.`;
  }

  if (lastAssistantReply.includes("dedicated to helping with")) {
    return `For any specific request or unconfirmed detail, our Coimbatore desk is available on ${phone} or via /contact#enquiry-form. You can also check /services, /why-choose-us, or /careers right here.`;
  }

  return `I'm the ${brand} Assistant, dedicated to helping with ${brand}'s driver and valet parking services in Coimbatore.\n\nI can answer questions about our services (/services), 14 Coimbatore coverage areas, safety workflow (/why-choose-us), careers (/careers), or booking details (/contact#enquiry-form / ${phone}). What would you like to ask about ${brand}?`;
}
