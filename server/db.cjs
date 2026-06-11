const { Pool } = require('pg');

const pool = new Pool({
  connectionString: 'postgresql://postgres:6v6wjdkh@kechengziyuanguanlipingtai-postgresql.ns-kdhdfihn.svc:5432/jianzhi_platform',
  max: 10,
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 5000
});

module.exports = pool;
