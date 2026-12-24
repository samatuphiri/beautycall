const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL;
const SUPABASE_ANON_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY;

export async function saveEventEnquiry(enquiry) {
  if (!SUPABASE_URL || !SUPABASE_ANON_KEY) {
    throw new Error("Event enquiry storage is not configured.");
  }

  const response = await fetch(SUPABASE_URL.replace(/\/$/, "") + "/rest/v1/event_enquiries", {
    method: "POST",
    headers: {
      apikey: SUPABASE_ANON_KEY,
      Authorization: "Bearer " + SUPABASE_ANON_KEY,
      "Content-Type": "application/json",
      Prefer: "return=minimal",
    },
    body: JSON.stringify({ payload: enquiry }),
  });

  if (!response.ok) {
    const detail = await response.text();
    throw new Error("Event enquiry save failed (" + response.status + "): " + detail);
  }
}
