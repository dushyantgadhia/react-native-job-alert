export function filterJobs(jobs) {
  return jobs.filter(job => {
    const title = job.position.toLowerCase();
    const location = (job.location || "").toLowerCase();

    const seniorMatch =
      title.includes("senior") ||
      title.includes("lead") ||
      title.includes("staff") ||
      title.includes("principal");

    const locationMatch =
      location.includes("remote") ||
      location.includes("india") ||
      location.includes("ahmedabad") ||
      location.includes("gujarat");

    return seniorMatch && locationMatch;
  });
}
