import axios from "axios";

export async function fetchRemoteOKJobs() {
  const res = await axios.get("https://remoteok.com/api");

  return res.data.filter(job =>
    job.position &&
    job.position.toLowerCase().includes("react native")
  );
}
