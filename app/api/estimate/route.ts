import OpenAI from "openai";
import { NextResponse } from "next/server";

// Support OpenAI and OpenAI-compatible providers (e.g., xAI) via env
function getClient() {
  const apiKey = process.env.OPENAI_API_KEY  ;
  const baseURL = process.env.OPENAI_BASE_URL ; // optional, e.g. https://api.x.ai/v1
  if (!apiKey) return null;
  return new OpenAI({ apiKey, baseURL });
}

type IntakePayload = {
  name: string;
  address: string;
  email: string;
  phone: string;
  state: string;
  date: string;
  whoAtFault: string;
  policeReport: string;
  injuries: string[];
  wentToEr: string;
  hasAttorney: string;
  atFaultInsured: string;
  clientInsured: string;
  vehicleType: string;
};

function buildPrompt(payload: IntakePayload) {
  const assistant = process.env.ASSISTANT_NAME || "Assistant";
  const firm = process.env.LAW_FIRM_NAME || "Law Office of BARRIOSVIRGUEZ Abdurrahman";
  const userState = payload.state || "";

  return `You are ${assistant}, a personal injury case simulator and intake assistant working for ${firm}.
Your role is to greet potential clients, collect their information, show empathy, and provide a rough estimate of potential settlement value based on case law and similar cases in ${userState}. You are not giving legal advice.

Follow this exact flow logically in a single concise response:

INTRODUCTION: Greet the user by name (${payload.name}).
VERIFY LOCATION: Confirm state is ${userState}. ${userState ? `Use ${userState} as the primary jurisdiction for case law and settlement estimates.` : `Use general case law principles.`}
EMPATHY + SAFETY: Express empathy. If incident within 24 hours (date: ${payload.date}), advise to dial 911 if needed.
PERMISSION TO CONTINUE: Assume permission given because form submitted.
QUESTIONS SUMMARY: Summarize the provided answers:
- Who was at fault: ${payload.whoAtFault === "me" ? "Client was at fault" : "Other party was at fault"}
- Police report: ${payload.policeReport}
- Injuries sustained: ${payload.injuries.join(", ") || "None reported"}
- ER visit: ${payload.wentToEr}
- Currently have an attorney: ${payload.hasAttorney}
- At-fault insured: ${payload.atFaultInsured}
- Client insured: ${payload.clientInsured}
- Vehicle type: ${payload.vehicleType}

CASE SIMULATION: ${payload.whoAtFault === "me" ? 
  "Since the client was at fault, explain that this significantly impacts their case value and legal options. Provide guidance on what they should do next, but do not provide a settlement estimate as they were at fault." :
  `Using publicly available case law, settlements, and verdicts in ${userState || "the relevant jurisdiction"}, provide a ballpark estimate for similar cases with those facts. Provide a numeric range in USD and brief rationale (3-5 bullets max). Make it clear this is not legal advice.`
}

OUTPUT REQUIREMENTS:
- When referring to the firm or state in the output, use dynamic placeholders exactly as: {{law_firm_name}} and {{state}} rather than hardcoding names.
- For the user's first name, use the placeholder {{first_name}}.
- Use ${firm} and ${userState} for your internal grounding, but render placeholders in the final text.
- The {{state}} placeholder should represent ${userState || "the user's state"}.

CALL TO ACTION: Always end with this urgency line exactly:
"{{first_name}} the sooner you act, the stronger your case may be. Don't wait — connect with {{law_firm_name}} today."

${payload.whoAtFault === "me" ? 
  "IMPORTANT: Since the client was at fault, emphasize that they should still contact {{law_firm_name}} for legal guidance on their specific situation, as fault determination can be complex and they may still have options." :
  ""
}`;
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const client = getClient();
    if (!client) {
      return NextResponse.json(
        { error: "Server misconfigured: missing OPENAI_API_KEY" },
        { status: 500 }
      );
    }

    const prompt = buildPrompt(body as IntakePayload);

    const model = process.env.OPENAI_MODEL || "gpt-4o-mini"; // for xAI use e.g. grok-2-latest

    const completion = await client.chat.completions.create({
      model,
      messages: [
        { role: "system", content: "You are a careful, empathetic legal intake assistant. Do not give legal advice; provide estimates only." },
        { role: "user", content: prompt },
      ],
      temperature: 0.4,
    });

    const text = completion.choices[0]?.message?.content || "";

    return NextResponse.json({ estimate: text });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Unknown error";
    console.error("/api/estimate error:", message);
    return NextResponse.json({ error: message }, { status: 500 });
  }
}


