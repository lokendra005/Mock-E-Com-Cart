/**
 * Application Configuration
 * Centralized configuration management
 */

export const config = {
  port: process.env.PORT || 4000,
  nodeEnv: process.env.NODE_ENV || 'development',
  corsOrigin: process.env.CORS_ORIGIN || 'http://localhost:5173',
  sessionSecret: process.env.SESSION_SECRET || 'dev_session_secret',
  persistenceMode: (process.env.PERSISTENCE || 'mongo').toLowerCase(),
  useFakeAPI: process.env.USE_FAKE_API === 'true',
  sessionCookie: {
    httpOnly: true,
    maxAge: 1000 * 60 * 60 * 24 * 7, // 7 days
    rememberMeMaxAge: 1000 * 60 * 60 * 24 * 30, // 30 days
  },
};

