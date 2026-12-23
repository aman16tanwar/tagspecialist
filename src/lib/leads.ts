// Delivers a lead to the business inbox through Web3Forms. The access key is public by
// design: it only allows sending to the inbox it was issued for.
const ENDPOINT = 'https://api.web3forms.com/submit';
const ACCESS_KEY = '281edfc6-1b7f-429f-a500-da5b83ede63e';

export interface Lead {
  email: string;
  subject: string;
  message: string;
  /** Honeypot. People never see it, so any value means a bot. */
  botcheck?: string;
}

/** Resolves once the lead is accepted. Throws on network failure or rejection. */
export async function submitLead(lead: Lead): Promise<void> {
  const response = await fetch(ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({ access_key: ACCESS_KEY, botcheck: '', ...lead }),
  });
  const data = await response.json();
  if (!response.ok || !data.success) throw new Error(data.message || 'Submission was rejected');
}
