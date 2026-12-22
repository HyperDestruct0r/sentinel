// Mock adapter. Replace when the backend API is ready. Request: { message, mode, files: [{ name, content }] }
export async function analyzeCode({ message, mode, files = [] }) {
  await new Promise((resolve) => setTimeout(resolve, 900));
  if (!files.length) return { message: 'Attach files or paste code to see a sample review.', findings: [] };
  const list = files.map((f) => `${f.name}${f.content.trim() ? '' : ' (empty)'}`).join(', ');
  const target = files.find((f) => f.content.trim());
  return {
    message: `Demonstration response: no model or scan has run. Files in this request: ${list}.`,
    findings: target ? [{
      id: 'demo-001', title: 'Sample: unsafe SQL query construction', severity: 'high', confidence: 0.91,
      file: target.name, lineStart: 12, lineEnd: 14,
      description: 'This sample shows how a finding will appear. It was not derived from your code.',
      evidence: 'query = "SELECT * FROM users WHERE name = \'" + username + "\'"',
      impact: 'Untrusted input in a concatenated query can alter the query.',
      remediation: 'Use parameterized queries.'
    }] : []
  };
}
