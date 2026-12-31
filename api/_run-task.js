// Shared secure provider adapter. Tool routes remain separate.
const TASKS = {
  writing: 'Help with writing. Improve clarity, grammar and structure while preserving the user meaning. Follow the requested task.',
  study: 'Act as a supportive study tutor. Explain accurately at an accessible level. Use clear sections and examples. Help the learner understand.',
  career: 'Give age-appropriate career and learning guidance. Do not invent qualifications or experience. Use placeholders where information is missing. Do not request private contact details.'
};
module.exports = async function runTask(req, res, task) {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Use POST.' });
  }
  // Each tool has its own server-side configuration variables.
  const prefix = task.toUpperCase();
  const accountId = process.env[`${prefix}_CF_ACCOUNT_ID`];
  const apiToken = process.env[`${prefix}_CF_API_TOKEN`];
  const model = process.env[`${prefix}_CF_MODEL`] || '@cf/meta/llama-3.1-8b-instruct';
  if (!accountId || !apiToken) {
    return res.status(503).json({ error: `${task[0].toUpperCase()+task.slice(1)} AI service is not configured yet.` });
  }
  const body = req.body || {};
  const prompt = String(body.prompt || '').trim();
  if (!prompt || prompt.length > 6000) {
    return res.status(400).json({ error: 'Enter text (maximum 6,000 characters).' });
  }
  try {
    const upstream = await fetch(`https://api.cloudflare.com/client/v4/accounts/${encodeURIComponent(accountId)}/ai/run/${encodeURIComponent(model)}`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${apiToken}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ messages: [
        { role: 'system', content: TASKS[task] + ' Never request passwords, authentication codes, payment details, or sensitive personal information.' },
        { role: 'user', content: prompt }
      ], max_tokens: 900 })
    });
    const data = await upstream.json().catch(() => ({}));
    if (!upstream.ok || data.success === false) return res.status(502).json({ error: 'The AI provider could not complete this request. Please try again later.' });
    const result = data.result?.response || data.result?.output || data.result?.text;
    if (typeof result !== 'string' || !result.trim()) return res.status(502).json({ error: 'The AI provider returned an empty response.' });
    return res.status(200).json({ result: result.trim() });
  } catch {
    return res.status(502).json({ error: 'Could not reach the AI service. Please try again later.' });
  }
};
