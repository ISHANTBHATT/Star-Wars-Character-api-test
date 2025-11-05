const MOCK_TOKEN_EXPIRY = 3600000;

const VALID_CREDENTIALS = {
  email: "user@starwars.com",
  password: "password123",
};

export const mockLogin = (email, password) => {
  if (
    email === VALID_CREDENTIALS.email &&
    password === VALID_CREDENTIALS.password
  ) {
    const token = Buffer.from(
      JSON.stringify({ email, iat: Date.now() })
    ).toString("base64");
    return {
      token,
      expiresAt: Date.now() + MOCK_TOKEN_EXPIRY,
      user: { id: "1", email },
    };
  }
  return null;
};

export const mockRefreshToken = (token) => {
  try {
    const decoded = JSON.parse(Buffer.from(token, "base64").toString());
    const newToken = Buffer.from(
      JSON.stringify({ ...decoded, iat: Date.now() })
    ).toString("base64");
    return {
      token: newToken,
      expiresAt: Date.now() + MOCK_TOKEN_EXPIRY,
      user: { id: "1", email: decoded.email },
    };
  } catch {
    return null;
  }
};

export const isTokenExpired = (expiresAt) => {
  return Date.now() > expiresAt;
};
