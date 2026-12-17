const GHL_API_BASE = process.env.GHL_API_BASE_URL || "https://services.leadconnectorhq.com";
const GHL_TOKEN = process.env.GHL_API_TOKEN!;
const GHL_LOCATION_ID = process.env.GHL_LOCATION_ID!;
const GHL_PIPELINE_ID = process.env.GHL_PIPELINE_ID!;
const GHL_STAGE_ID = process.env.GHL_STAGE_ID!;

const headers = {
  Authorization: `Bearer ${GHL_TOKEN}`,
  "Content-Type": "application/json",
  Accept: "application/json",
  Version: "2021-07-28",
};

// GHL contact custom field id for "What service are you interested in".
// This is the SAME field the Meta lead form populates and the "Lead notification"
// workflow reads ({{contact.what_service_are_you_interested_in}}), so website leads
// must write here too or the alert text shows a blank service.
const GHL_SERVICE_FIELD_ID = "dZECwMBp6X6UNl1B0q2m";
// "When are you looking to start?" — same field the Meta form + lead-alert use.
const GHL_TIMELINE_FIELD_ID = "9A5t7LBVpkbriKPYPOjQ";
// "Best time to call", the same contact field the Meta lead form answer uses.
const GHL_BEST_TIME_FIELD_ID = "npkImAxD90eA4Dy4Bs6u";

function duplicateContactId(body: string): string | null {
  try {
    return JSON.parse(body)?.meta?.contactId ?? null;
  } catch {
    return null;
  }
}

// New leads are texted to Junior by web-leads.mjs on the alert server, which looks
// for new opportunities. Someone who already has one never shows up there, so tag
// them. The server texts Junior for this tag, then removes it.
export async function flagRepeatLead(contactId: string, source: string) {
  const res = await fetch(`${GHL_API_BASE}/contacts/${contactId}/tags`, {
    method: "POST",
    headers,
    body: JSON.stringify({
      tags: [`form-resubmit-${source.toLowerCase().replace(/[^a-z]+/g, "-")}`],
    }),
  });
  if (!res.ok) throw new Error(`Repeat lead tag failed: ${res.status} ${await res.text()}`);
}

export async function createContact(data: {
  firstName: string;
  lastName: string;
  phone: string;
  email: string;
  source: string;
  service?: string;
  timeline?: string;
  bestTime?: string;
}) {
  const customFields = [
    ...(data.service ? [{ id: GHL_SERVICE_FIELD_ID, field_value: data.service }] : []),
    ...(data.timeline ? [{ id: GHL_TIMELINE_FIELD_ID, field_value: data.timeline }] : []),
    ...(data.bestTime ? [{ id: GHL_BEST_TIME_FIELD_ID, field_value: data.bestTime }] : []),
  ];
  const res = await fetch(`${GHL_API_BASE}/contacts/`, {
    method: "POST",
    headers,
    body: JSON.stringify({
      locationId: GHL_LOCATION_ID,
      firstName: data.firstName,
      lastName: data.lastName,
      phone: data.phone,
      // GHL rejects the whole lead (422) if email is sent blank, so leave it out.
      ...(data.email ? { email: data.email } : {}),
      source: data.source,
      tags: ["website-lead"],
      ...(customFields.length ? { customFields } : {}),
    }),
  });

  if (!res.ok) {
    const err = await res.text();
    // This location blocks duplicate phone numbers, so a past lead or customer
    // comes back as a 400 with their existing id. Use that contact, and save the
    // new answers on it, instead of showing them an error and losing the lead.
    const existingId = res.status === 400 ? duplicateContactId(err) : null;
    if (!existingId) {
      throw new Error(`GHL create contact failed: ${res.status} ${err}`);
    }
    if (customFields.length) {
      const upd = await fetch(`${GHL_API_BASE}/contacts/${existingId}`, {
        method: "PUT",
        headers,
        body: JSON.stringify({ customFields }),
      });
      if (!upd.ok) console.error("GHL update contact failed:", upd.status, await upd.text());
    }
    return { contact: { id: existingId } };
  }

  return res.json();
}

export async function createOpportunity(data: {
  contactId: string;
  name: string;
  service: string;
  message: string;
  source?: string;
}): Promise<{ duplicate: boolean }> {
  const res = await fetch(`${GHL_API_BASE}/opportunities/`, {
    method: "POST",
    headers,
    body: JSON.stringify({
      pipelineId: GHL_PIPELINE_ID,
      pipelineStageId: GHL_STAGE_ID,
      locationId: GHL_LOCATION_ID,
      contactId: data.contactId,
      name: data.name,
      status: "open",
      source: data.source || "Website Form",
      customFields: [
        { key: "service_requested", field_value: data.service },
      ],
    }),
  });

  if (!res.ok) {
    const err = await res.text();
    if (res.status === 400 && /duplicate/i.test(err)) return { duplicate: true };
    throw new Error(`GHL create opportunity failed: ${res.status} ${err}`);
  }

  return { duplicate: false };
}
