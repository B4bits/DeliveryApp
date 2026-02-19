const API_BASE_URL = 'https://mocki.io/v1';
const API_TOKEN = 'demo-readonly-token';

export async function secureGet<T>(endpoint: string): Promise<T> {
  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${API_TOKEN}`,
      'X-App-Client': 'mini-delivery-app',
    },
  });

  if (!response.ok) {
    throw new Error(`GET ${endpoint} failed with status ${response.status}`);
  }

  return response.json() as Promise<T>;
}
