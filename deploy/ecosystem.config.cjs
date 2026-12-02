module.exports = {
  apps: [
    {
      name: 'aahana-portfolio-api',
      cwd: '/var/www/aahana-portfolio/server',
      script: 'dist/index.js',
      instances: 1,
      exec_mode: 'fork',
      env: { NODE_ENV: 'production', PORT: 3000, TRUST_PROXY_HOPS: 1 },
      max_memory_restart: '256M',
      time: true,
    },
  ],
};
