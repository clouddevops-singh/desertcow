// Keep production canonical URLs and allowed origins together during domain moves.
export function authDomainConfig(env) {
  if (env.VERCEL_ENV === 'production') return {
    baseURL: 'https://desertcow.in',
    trustedOrigins: [
      'https://desertcow.in',
      'https://www.desertcow.in',
      'https://desertcow.driftdrape.com',
      'https://desertcow.vercel.app',
    ],
  };
  return {
    baseURL: env.BETTER_AUTH_URL || (env.VERCEL_URL ? `https://${env.VERCEL_URL}` : `http://127.0.0.1:${env.PORT || 4173}`),
    trustedOrigins: undefined,
  };
}
