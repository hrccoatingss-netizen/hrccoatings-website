"use server";

import { createContact, createOpportunity, flagRepeatLead } from "@/lib/ghl";

type FormData = {
  firstName: string;
  lastName: string;
  phone: string;
  email: string;
  service: string;
  timeline: string;
  bestTime?: string;
  message: string;
  source?: string;
};

export async function submitEstimateForm(data: FormData) {
  try {
    // 1. Create contact in GHL
    const contactRes = await createContact({
      firstName: data.firstName,
      lastName: data.lastName,
      phone: data.phone,
      email: data.email,
      source: data.source || "Website Form",
      service: data.service,
      timeline: data.timeline,
      bestTime: data.bestTime,
    });

    const contactId = contactRes.contact?.id;
    if (!contactId) {
      throw new Error("No contact ID returned from GHL");
    }

    // 2. Create opportunity in GHL pipeline
    const { duplicate } = await createOpportunity({
      contactId,
      name: `${data.firstName} ${data.lastName} - ${data.service}`,
      service: data.service,
      message: data.message,
      source: data.source,
    });

    // 3. Already in the pipeline: flag them so the alert server still texts Junior.
    if (duplicate) await flagRepeatLead(contactId, data.source || "Website Form");

    return { success: true };
  } catch (err) {
    console.error("Form submission error:", err);
    return {
      success: false,
      error: err instanceof Error ? err.message : "Something went wrong",
    };
  }
}
