import dotenv from 'dotenv';
dotenv.config();

export const config = {
  port: process.env.PORT || 5000,
  nodeEnv: process.env.NODE_ENV || 'development',
  jwtSecret: process.env.JWT_SECRET || 'internsphere_super_secret_jwt_key_2026',
  jwtExpiresIn: '15m',
  refreshSecret: process.env.REFRESH_SECRET || 'internsphere_refresh_secret_key_2026',
  refreshExpiresIn: '7d',
  geminiApiKey: process.env.GEMINI_API_KEY || process.env.OPENAI_API_KEY || '',
  corsOrigin: process.env.CORS_ORIGIN || '*'
};
