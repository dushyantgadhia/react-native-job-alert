import { fetchRemoteOKJobs } from "./jobs/remoteok.js";
import { filterJobs } from "./filter.js";
import { qualityFilter } from "./qualityFilter.js";
import { aiFilterJobs } from "./aiFilter.js";
import { sendEmail } from "./email.js";

async function run() {
  const jobs = await fetchRemoteOKJobs();

  const base = filterJobs(jobs).map(j => ({
    title: j.position,
    company: j.company,
    location: j.location || "Remote",
    link: j.url
  }));

  let finalJobs = await aiFilterJobs(base);

  if (!finalJobs) {
    console.log("⚠ Using FREE quality filter");
    finalJobs = qualityFilter(base);
  }

  if (!finalJobs.length) return;

  await sendEmail(finalJobs);
}

run();
