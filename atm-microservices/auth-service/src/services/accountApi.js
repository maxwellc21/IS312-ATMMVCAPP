export const createAccountForUser = async (userId, name) => {
  const baseUrl = process.env.ACCOUNT_SERVICE_URL || 'http://localhost:4002';
  const accountNumber = `AC${Date.now().toString().slice(-8)}`;

  const response = await fetch(`${baseUrl}/accounts`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ userId, accountNumber, holderName: name })
  });

  if (!response.ok) {
    const data = await response.json().catch(() => ({}));
    throw new Error(data.message || 'Failed to create account');
  }

  return response.json();
};
