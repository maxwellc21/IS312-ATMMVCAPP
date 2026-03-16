export const getAccountByUserId = async (userId) => {
  const baseUrl = process.env.ACCOUNT_SERVICE_URL || 'http://localhost:4002';
  const response = await fetch(`${baseUrl}/accounts/user/${userId}`);

  if (!response.ok) {
    const data = await response.json().catch(() => ({}));
    throw new Error(data.message || 'Failed to fetch account');
  }

  return response.json();
};

export const changeBalance = async (accountId, type, amount) => {
  const baseUrl = process.env.ACCOUNT_SERVICE_URL || 'http://localhost:4002';
  const response = await fetch(`${baseUrl}/accounts/${accountId}/balance`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ type, amount })
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(data.message || 'Failed to update balance');
  }

  return data;
};
