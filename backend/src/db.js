import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const dataDir = path.join(__dirname, "..", "data");
const filePath = process.env.DB_PATH
  ? path.resolve(process.env.DB_PATH)
  : path.join(dataDir, "subscribers.json");

if (!fs.existsSync(path.dirname(filePath))) {
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
}
if (!fs.existsSync(filePath)) {
  fs.writeFileSync(filePath, JSON.stringify({ subscribers: [] }, null, 2));
}

function read() {
  try {
    return JSON.parse(fs.readFileSync(filePath, "utf-8"));
  } catch {
    return { subscribers: [] };
  }
}

function write(data) {
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
}

export function addSubscriber(email) {
  const data = read();
  if (data.subscribers.some((s) => s.email === email)) {
    return false;
  }
  data.subscribers.push({ email, createdAt: new Date().toISOString() });
  write(data);
  return true;
}

export function subscriberCount() {
  return read().subscribers.length;
}
