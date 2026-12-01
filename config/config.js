require('dotenv').config({ silent: true });

const sslOptions = {
  dialect: 'postgres',
  dialectOptions: {
    ssl: {
      require: true,
      rejectUnauthorized: false,
    },
  },
};

const envConfig = process.env.DATABASE_URL
  ? {
      ...sslOptions,
      use_env_variable: 'DATABASE_URL',
    }
  : {
      ...sslOptions,
      username: process.env.DB_USER || 'postgres',
      password: process.env.DB_PASSWORD || '',
      database: process.env.DB_NAME || 'postgres',
      host: process.env.DB_HOST || 'localhost',
      port: Number(process.env.DB_PORT) || 5432,
    };

module.exports = {
  development: envConfig,
  test: envConfig,
  production: envConfig,
};
