const DEFAULT_API_URL = 'https://zenith-enquiry-api.abdulalsudais.workers.dev';
const REQUEST_TIMEOUT_MS = 12_000;

export type EnquiryPayload = Record<string, string | boolean>;

type EnquiryApiResponse = {
  success?: boolean;
  status?: string;
  message?: string;
  received?: boolean;
};

export class EnquiryApiError extends Error {
  constructor(message: string, readonly code: string, readonly status?: number) {
    super(message);
    this.name = 'EnquiryApiError';
  }
}

const apiBaseUrl = (import.meta.env.VITE_ENQUIRY_API_URL || DEFAULT_API_URL).replace(/\/+$/, '');

async function request(path: string, init: RequestInit): Promise<Response> {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

  try {
    return await fetch(`${apiBaseUrl}${path}`, { ...init, signal: controller.signal });
  } catch (error) {
    if (controller.signal.aborted) {
      console.warn('[enquiry-api] Request timed out', { path });
      throw new EnquiryApiError('The enquiry service took too long to respond. You can still continue in WhatsApp.', 'timeout');
    }
    console.warn('[enquiry-api] Network request failed', { path, reason: error instanceof Error ? error.name : 'unknown' });
    throw new EnquiryApiError('Could not connect to the enquiry service. You can still continue in WhatsApp.', 'network');
  } finally {
    clearTimeout(timeout);
  }
}

async function readJson(response: Response): Promise<EnquiryApiResponse | null> {
  try {
    const data: unknown = await response.json();
    return data && typeof data === 'object' ? data as EnquiryApiResponse : null;
  } catch {
    return null;
  }
}

function responseError(status: number): EnquiryApiError {
  let error: EnquiryApiError;
  switch (status) {
    case 400: error = new EnquiryApiError('The enquiry details could not be validated. Please review the form and try again.', 'invalid-enquiry', status); break;
    case 403: error = new EnquiryApiError('This website is not currently allowed to contact the enquiry service. Please send your request in WhatsApp.', 'origin-rejected', status); break;
    case 413: error = new EnquiryApiError('The enquiry is too large to send. Please shorten the notes and try again.', 'payload-too-large', status); break;
    case 429: error = new EnquiryApiError('The enquiry service is receiving too many requests. Please wait a moment and try again.', 'rate-limited', status); break;
    case 503: error = new EnquiryApiError('The enquiry service is temporarily unavailable. Please send your request in WhatsApp.', 'service-unavailable', status); break;
    default: error = new EnquiryApiError('The enquiry service could not confirm this request. Please continue in WhatsApp.', 'request-failed', status);
  }
  console.warn('[enquiry-api] Worker returned an error', { status, code: error.code });
  return error;
}

export async function checkEnquiryApiHealth(): Promise<EnquiryApiResponse> {
  const response = await request('/', { method: 'GET', headers: { Accept: 'application/json' } });
  const data = await readJson(response);
  if (!response.ok) throw responseError(response.status);
  if (!data?.success || data.status !== 'healthy') {
    throw new EnquiryApiError('The enquiry service did not return a healthy status.', 'unhealthy-response', response.status);
  }
  return data;
}

export async function submitEnquiry(payload: EnquiryPayload): Promise<EnquiryApiResponse> {
  const response = await request('/api/enquiries', {
    method: 'POST',
    headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  const data = await readJson(response);
  if (!response.ok) throw responseError(response.status);
  if (response.status !== 202 || !data?.success || data.received !== true) {
    throw new EnquiryApiError('The enquiry service returned an unexpected acknowledgement. Please continue in WhatsApp.', 'unexpected-response', response.status);
  }
  return data;
}
