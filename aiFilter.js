import OpenAI from "openai";
import { getSpendData, updateSpend, disableGPT } from "./spendTracker.js";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_KEY
});

const INR_PER_1K_TOKENS = 0.07; // conservative

export async function aiFilterJobs(jobs) {
  const spend = getSpendData();

  if (spend.disabled) {
    console.log("🚫 GPT disabled (monthly limit reached)");
    return null;
  }

  const MAX_TOKENS = Number(process.env.GPT_MAX_TOKENS_PER_RUN);
  const MAX_MONTHLY_TOKENS = Number(process.env.GPT_MAX_TOKENS_PER_MONTH);
  const MAX_MONTHLY_COST = Number(process.env.GPT_MAX_MONTHLY_COST_INR);

  if (spend.tokensUsed >= MAX_MONTHLY_TOKENS) {
    console.log("🚫 Monthly token cap reached");
    disableGPT();
    return null;
  }

  const prompt = `
Filter ONLY Senior React Native jobs.
Remote OR Ahmedabad, Gujarat, India.
Return JSON only.
Jobs:
${JSON.stringify(jobs.slice(0, 20))}
`;

  const response = await openai.chat.completions.create({
    model: "gpt-4o-mini",
    temperature: 0,
    max_tokens: MAX_TOKENS,
    messages: [{ role: "user", content: prompt }]
  });

  const usage = response.usage.total_tokens;
  updateSpend(usage);

  const estimatedCost =
    (spend.tokensUsed / 1000) * INR_PER_1K_TOKENS;

  if (estimatedCost >= MAX_MONTHLY_COST) {
    console.log("🚫 Monthly cost guard hit");
    disableGPT();
  }

  return JSON.parse(response.choices[0].message.content);
}
