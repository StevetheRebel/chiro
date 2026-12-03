// Stops the app at startup when JWT_SECRET is missing, instead of letting it
// start and fail at the first login.
export function getJwtSecret(): string {
  const secret = process.env.JWT_SECRET;
  if (!secret) {
    throw new Error('JWT_SECRET is not set');
  }
  return secret;
}
