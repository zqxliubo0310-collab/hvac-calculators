import { appendFile, mkdir } from "node:fs/promises";
import path from "node:path";
import type { CleanLead } from "./schema";

export type StoredLead = CleanLead & {
  receivedAt: string;
  ipHash: string;
};

function leadEmailHtml(lead: StoredLead): string {
  const rows = [
    ["Received", lead.receivedAt],
    ["Name", lead.name],
    ["ZIP", lead.zip],
    ["Phone", lead.phone || "—"],
    ["Email", lead.email || "—"],
    ["Job type", lead.jobType],
    ["Source path", lead.sourcePath],
    ["Calculator context", lead.context || "—"],
    ["IP hash", lead.ipHash],
  ];
  return `<h1>New HVAC quote lead</h1><table>${rows
    .map(([k, v]) => `<tr><th align="left">${k}</th><td>${String(v).replace(/</g, "&lt;")}</td></tr>`)
    .join("")}</table>`;
}

function leadEmailText(lead: StoredLead): string {
  return [
    "New HVAC quote lead",
    `Received: ${lead.receivedAt}`,
    `Name: ${lead.name}`,
    `ZIP: ${lead.zip}`,
    `Phone: ${lead.phone || "—"}`,
    `Email: ${lead.email || "—"}`,
    `Job type: ${lead.jobType}`,
    `Source path: ${lead.sourcePath}`,
    `Calculator context: ${lead.context || "—"}`,
    `IP hash: ${lead.ipHash}`,
  ].join("\n");
}

async function emailLead(lead: StoredLead): Promise<void> {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  const to = (process.env.LEAD_NOTIFY_EMAIL || "zqx0310liubo@gmail.com").trim();
  const from = process.env.LEAD_FROM_EMAIL?.trim();
  if (!apiKey || !from) {
    if (!apiKey) console.warn("Lead email skipped: RESEND_API_KEY is not set");
    if (!from) console.warn("Lead email skipped: LEAD_FROM_EMAIL is not set");
    return;
  }

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "content-type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [to],
        subject: `HVAC quote lead — ${lead.zip} — ${lead.jobType}`,
        text: leadEmailText(lead),
        html: leadEmailHtml(lead),
      }),
      signal: AbortSignal.timeout(8000),
    });
    if (!response.ok) {
      const body = await response.text();
      console.error("Lead email failed", response.status, body.slice(0, 500));
    }
  } catch (error) {
    console.error("Lead email failed", error instanceof Error ? error.message : "unknown error");
  }
}

async function webhookLead(lead: StoredLead): Promise<void> {
  const webhook = process.env.LEAD_WEBHOOK_URL?.trim();
  if (!webhook) return;

  try {
    const response = await fetch(webhook, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ ...lead, notifyEmail: process.env.LEAD_NOTIFY_EMAIL || "zqx0310liubo@gmail.com" }),
      signal: AbortSignal.timeout(4000),
    });
    if (!response.ok) {
      console.error("Lead webhook returned", response.status);
    }
  } catch (error) {
    console.error("Lead webhook failed", error instanceof Error ? error.message : "unknown error");
  }
}

export async function storeLead(lead: StoredLead): Promise<void> {
  const line = `${JSON.stringify(lead)}\n`;
  console.log(`LEAD ${line.trim()}`);

  const directories = [path.join(process.cwd(), "data"), path.join("/tmp", "hvac-sizing-tools")];
  for (const directory of directories) {
    try {
      await mkdir(directory, { recursive: true });
      await appendFile(path.join(directory, "leads.jsonl"), line, "utf8");
      break;
    } catch (error) {
      console.error("Lead file write failed", directory, error instanceof Error ? error.message : "unknown error");
    }
  }

  await Promise.all([emailLead(lead), webhookLead(lead)]);
}
