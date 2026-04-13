const GROQ_API_KEY = import.meta.env.VITE_GROQ_API_KEY;
const BASE_URL = 'https://api.groq.com/openai/v1/chat/completions';
const MODEL = 'llama-3.3-70b-versatile';

async function callGroq(systemPrompt, messages) {
  const response = await fetch(BASE_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${GROQ_API_KEY}`,
    },
    body: JSON.stringify({
      model: MODEL,
      max_tokens: 1024,
      messages: [
        { role: 'system', content: systemPrompt },
        ...messages,
      ],
    }),
  });
  const data = await response.json();
  return data.choices[0].message.content;
}

export async function sendIntakeMessage(messages) {
  return callGroq(
    'You are a medical intake assistant for CareConnect Hub. Ask the patient ' +
    '3-5 short follow-up questions to clarify their healthcare need, urgency, and availability. ' +
    'Be concise and warm. After they answer, output a structured summary in this exact format: ' +
    'Service Type: [x], Urgency: [x], Symptoms/Issue: [x], Preferred Time: [x], Notes: [x]. ' +
    'Then say: Your intake is complete. Finding your best providers now...',
    messages
  );
}

export async function matchProviders(intakeSummary, providers) {
  const text = await callGroq(
    'You are a provider-matching engine. Given a patient intake summary and a list of providers, ' +
    'return the top 3 best-matched providers as a JSON array with no markdown fences. ' +
    'Each object must have: name, specialty, rating, availability, reason.',
    [{ role: 'user', content: `Intake summary:\n${intakeSummary}\n\nProviders:\n${JSON.stringify(providers, null, 2)}` }]
  );
  const clean = text.replace(/```json|```/g, '').trim();
  return JSON.parse(clean);
}

export async function generatePatientSummary(request) {
  return callGroq(
    'You are a clinical assistant. Summarize the patient request in under 80 words. Be concise and clinical.',
    [{ role: 'user', content: JSON.stringify(request) }]
  );
}