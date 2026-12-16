// Mock adapter. Replace this implementation when the backend API is ready.
// Keep the request/response contract stable so the UI does not depend on model internals.

export async function analyzeCode({ message, code, filename = 'pasted-code.txt' }) {
  await new Promise((resolve) => setTimeout(resolve, 900));

  if (!code.trim()) {
    return {
      message: "I can help review code for potential security issues. Paste a code snippet or describe the area you'd like reviewed.",
      findings: []
    };
  }

  return {
    message: "This is a demonstration response from the frontend mock service. No real model or security scan has run. The example below illustrates how backend findings will appear once connected.",
    findings: [
      {
        id: 'demo-001',
        title: 'Potential unsafe SQL query construction',
        severity: 'high',
        confidence: 0.91,
        file: filename,
        lineStart: 12,
        lineEnd: 14,
        description: 'The query appears to combine SQL syntax with a value that may be influenced by external input. Confirm how the value is sourced before treating this as a vulnerability.',
        evidence: 'query = "SELECT * FROM users WHERE name = '" + username + "'"',
        impact: 'If untrusted input reaches this query without safe parameter binding, it may alter the intended query.',
        remediation: 'Use parameterized queries or the database library’s safe query-binding interface. Validate the expected input type as an additional control.'
      }
    ]
  };
}
