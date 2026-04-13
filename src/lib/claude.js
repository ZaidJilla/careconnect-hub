import Anthropic from '@anthropic-ai/sdk';

const client = new Anthropic({
  apiKey: import.meta.env.VITE_ANTHROPIC_API_KEY,
  dangerouslyAllowBrowser: true,
});

const MODEL = 'claude-sonnet-4-20250514';

/**
 * Send a message to the intake chatbot and return the assistant's reply.
 * @param {Array<{role: string, content: string}>} messages - full conversation history
 * @returns {Promise<string>} assistant message text
 */
export async function sendIntakeMessage(messages) {
  const response = await client.messages.create({
    model: MODEL,
    max_tokens: 1024,
    system:
      'You are a medical intake assistant for CareConnect Hub. Ask the patient ' +
      '3-5 short follow-up questions to clarify their healthcare need, urgency, and availability. ' +
      'Be concise and warm. After they answer, output a structured summary in this exact format: ' +
      'Service Type: [x], Urgency: [x], Symptoms/Issue: [x], Preferred Time: [x], Notes: [x]. ' +
      'Then say: Your intake is complete. Finding your best providers now...',
    messages,
  });
  return response.content[0].text;
}

/**
 * Match a patient intake summary against mock providers and return top 3.
 * @param {string} intakeSummary - structured summary from the chatbot
 * @param {Array} providers - hardcoded provider list
 * @returns {Promise<Array<{name, specialty, rating, availability, reason}>>}
 */
export async function matchProviders(intakeSummary, providers) {
  const response = await client.messages.create({
    model: MODEL,
    max_tokens: 1024,
    system:
      'You are a provider-matching engine. Given a patient intake summary and a list of providers, ' +
      'return the top 3 best-matched providers as a JSON array with no markdown fences. ' +
      'Each object must have: name, specialty, rating, availability, reason.',
    messages: [
      {
        role: 'user',
        content: `Intake summary:\n${intakeSummary}\n\nProviders:\n${JSON.stringify(providers, null, 2)}`,
      },
    ],
  });
  return JSON.parse(response.content[0].text);
}

/**
 * Generate a brief clinical patient summary for a provider.
 * @param {Object} request - the patient's service request object
 * @returns {Promise<string>} summary text (under 80 words)
 */
export async function generatePatientSummary(request) {
  const response = await client.messages.create({
    model: MODEL,
    max_tokens: 256,
    system:
      'You are a clinical assistant. Summarize the patient request in under 80 words. ' +
      'Be concise and clinical.',
    messages: [
      {
        role: 'user',
        content: JSON.stringify(request),
      },
    ],
  });
  return response.content[0].text;
}
