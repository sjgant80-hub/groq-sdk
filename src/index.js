/**
 * groq-sdk · sovereign wrapper for Groq
 * AI/LLM
 *
 * Auto-generated from target docs · 2026-07-09
 * generic HTTP client
 *
 * Docs (upstream): https://console.groq.com/docs/quickstart
 * Homepage: https://groq.com
 */

export class Groq {
  constructor({ apiKey, baseURL = 'https://groq.com', headers = {} } = {}) {
    this.apiKey = apiKey;
    this.baseURL = baseURL;
    this.headers = {
      'Authorization': apiKey ? 'Bearer ' + apiKey : '',
      
      ...headers
    };
  }

  /** Not yet implemented — this API's OpenAPI spec was not machine-parseable. Use fetch() directly against https://console.groq.com/docs/quickstart. */
  async request(path, opts = {}) {
    const res = await fetch(this.baseURL + path, { ...opts, headers: { ...this.headers, ...opts.headers } });
    if (!res.ok) throw new Error('groq ' + res.status);
    return res.json();
  }
}

export default Groq;

// Metadata
export const meta = {
  "name": "Groq",
  "category": "AI/LLM",
  "homepage": "https://groq.com",
  "docs_url": "https://console.groq.com/docs/quickstart",
  "endpoints_count": 0
};
