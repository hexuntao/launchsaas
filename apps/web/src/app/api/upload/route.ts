import { plannedApiResponse } from "@/lib/api/planned-response";

const methods = ["GET", "POST"] as const;
const surface = "Upload API";

export function GET() {
  return plannedApiResponse({ methods, surface });
}

export function POST() {
  return plannedApiResponse({ methods, surface });
}
