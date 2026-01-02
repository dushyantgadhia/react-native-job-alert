export function qualityFilter(jobs) {
  return jobs.filter(job => {
    const text = `
      ${job.title}
      ${job.company}
      ${job.location}
    `.toLowerCase();

    // 1️⃣ Must be React Native explicitly
    if (!text.includes("react native")) return false;

    // 2️⃣ Seniority (at least one)
    const seniorSignals = [
      "senior",
      "lead",
      "staff",
      "principal",
      "architect"
    ];
    if (!seniorSignals.some(k => text.includes(k))) return false;

    // 3️⃣ Mobile signals (at least one)
    const mobileSignals = [
      "mobile",
      "ios",
      "android",
      "cross-platform",
      "app development"
    ];
    if (!mobileSignals.some(k => text.includes(k))) return false;

    // 4️⃣ Reject web-only roles
    const rejectSignals = [
      "react.js",
      "reactjs",
      "next.js",
      "nextjs",
      "frontend",
      "front-end",
      "web developer"
    ];
    if (rejectSignals.some(k => text.includes(k))) return false;

    // 5️⃣ Reject junior roles
    const juniorSignals = [
      "junior",
      "intern",
      "trainee",
      "entry level"
    ];
    if (juniorSignals.some(k => text.includes(k))) return false;

    // 6️⃣ Reject contract / freelance
    const contractSignals = [
      "contract",
      "freelance",
      "part-time",
      "temporary"
    ];
    if (contractSignals.some(k => text.includes(k))) return false;

    // 7️⃣ Location enforcement
    const locationSignals = [
      "remote",
      "ahmedabad",
      "gujarat",
      "india"
    ];
    if (!locationSignals.some(k => text.includes(k))) return false;

    return true;
  });
}
