/**
 * groq-sdk TypeScript declarations
 */
export interface GroqOptions {
  apiKey?: string;
  baseURL?: string;
  headers?: Record<string, string>;
}

export class Groq {
  constructor(options?: GroqOptions);
  request(path: string, opts?: RequestInit): Promise<any>;
}

export default Groq;

export const meta: {
  name: string;
  category: string;
  homepage: string;
  docs_url: string;
  endpoints_count: number;
};
