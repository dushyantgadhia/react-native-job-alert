import fs from "fs";

const FILE = "./spend.json";

const DEFAULT_DATA = {
  month: new Date().getMonth(),
  year: new Date().getFullYear(),
  tokensUsed: 0,
  disabled: false
};

export function getSpendData() {
  if (!fs.existsSync(FILE)) {
    fs.writeFileSync(FILE, JSON.stringify(DEFAULT_DATA, null, 2));
    return DEFAULT_DATA;
  }

  const data = JSON.parse(fs.readFileSync(FILE));

  // Reset on new month
  const now = new Date();
  if (data.month !== now.getMonth() || data.year !== now.getFullYear()) {
    return resetSpend();
  }

  return data;
}

export function updateSpend(tokens) {
  const data = getSpendData();
  data.tokensUsed += tokens;
  fs.writeFileSync(FILE, JSON.stringify(data, null, 2));
}

export function disableGPT() {
  const data = getSpendData();
  data.disabled = true;
  fs.writeFileSync(FILE, JSON.stringify(data, null, 2));
}

function resetSpend() {
  fs.writeFileSync(FILE, JSON.stringify(DEFAULT_DATA, null, 2));
  return DEFAULT_DATA;
}
