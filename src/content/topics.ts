export const topics = [
  { value: "rate-card", label: "Request Partner Rate Card" },
  { value: "go-live", label: "Upcoming Customer Go-Live" },
  { value: "retainer", label: "Fractional Retainer" },
  { value: "enablement", label: "Partner Team Enablement / Train-the-Trainer" },
  { value: "general", label: "General Enquiry" },
] as const;

export type Topic = (typeof topics)[number]["value"];

export function isTopic(value: string | undefined): value is Topic {
  return topics.some((topic) => topic.value === value);
}
