// PM2 config for Nexture on EC2 (same box as InterviewAce, API port 5001).
// Assumes repo cloned at /home/ubuntu/nexture. Start from repo root:
//   pm2 start deploy/ecosystem.config.js && pm2 save
// Secrets live in each backend's .env file, never here.
module.exports = {
  apps: [
    {
      name: 'nexture-api',
      cwd: '/home/ubuntu/nexture/Nexture/Backend',
      script: 'server/Server.js',
      instances: 1,
      autorestart: true,
      max_memory_restart: '400M',
      env: {
        NODE_ENV: 'production',
        PORT: 6600,
      },
    },
    {
      name: 'nexture-admin-api',
      cwd: '/home/ubuntu/nexture/Admin Panel/Sem 49 - Copy/Sem 4/Node js',
      script: 'Server.js',
      instances: 1,
      autorestart: true,
      max_memory_restart: '400M',
      env: {
        NODE_ENV: 'production',
        PORT: 6500,
      },
    },
  ],
};
