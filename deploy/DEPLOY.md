# Nexture on EC2 — deploy runbook

Same EC2 box as InterviewAce (API port 5001, nginx, `interviewace-ai.duckdns.org`).
Nexture is served under subpaths of that domain — no new DNS, no new cert:

| Piece | URL | Runs on |
|---|---|---|
| Storefront frontend | `https://interviewace-ai.duckdns.org/nexture/` | nginx static (CRA build) |
| Admin frontend | `https://interviewace-ai.duckdns.org/nexture-admin/` | nginx static (CRA build) |
| Storefront API (auth, GraphQL) | `/nexture-api/` | PM2 `nexture-api`, port 6600 |
| Admin API (products, blogs, orders) | `/nexture-admin-api/` | PM2 `nexture-admin-api`, port 6500 |

Note: the storefront calls **both** APIs (auth/GraphQL on 6600, products/blogs/orders
on 6500), which is why its build takes two API URL variables.

## Before you start

1. **MongoDB Atlas**: whitelist the EC2 public IP (Atlas → Network Access → Add IP
   Address). Without this both backends fail to connect. Decide one Atlas cluster/DB
   per backend or share — each backend takes its own `MONGO_URI`.
2. **Gmail app password**: create a **fresh** one (myaccount.google.com/apppasswords,
   work Gmail) for Nexture mail. It goes only into `.env` files on EC2.
3. **Google OAuth** (only if you want Google login live): add authorized redirect URIs
   in Google Cloud Console:
   - `https://interviewace-ai.duckdns.org/nexture-api/api/auth/google/callback`
   - `https://interviewace-ai.duckdns.org/nexture-admin-api/auth/google/callback`
4. RabbitMQ is optional: both backends log a warning and keep running without it;
   order/email queue features stay off until `RABBITMQ_URL` points at a broker.

## 1. Clone

```bash
cd /home/ubuntu
git clone https://github.com/Jay-Rana-094/Nexture.git nexture
cd nexture
```

## 2. Install dependencies (6 folders — parent folders hold shared deps)

```bash
cd "/home/ubuntu/nexture/Nexture/Backend" && npm install --omit=dev
cd "/home/ubuntu/nexture/Nexture/Frontend" && npm install
cd "/home/ubuntu/nexture/Nexture/Frontend/demo" && npm install
cd "/home/ubuntu/nexture/Admin Panel/Sem 49 - Copy/Sem 4/Node js" && npm install --omit=dev
cd "/home/ubuntu/nexture/Admin Panel/Sem 49 - Copy/Sem 4/React Js" && npm install
cd "/home/ubuntu/nexture/Admin Panel/Sem 49 - Copy/Sem 4/React Js/demo" && npm install
```

Lockfiles may be out of sync after the cleanup dependency pruning — the first
`npm install` in each folder resyncs them; that's expected.

## 3. Backend `.env` files (variable names only — fill real values on EC2)

Storefront backend — `/home/ubuntu/nexture/Nexture/Backend/server/.env`
(copy from `.env.example` next to it):

```
PORT=6600
MONGO_URI=<Atlas connection string>
RABBITMQ_URL=amqp://localhost
JWT_SECRET=<long random string>
SESSION_SECRET=<long random string>
EMAIL_USER=<work Gmail>
EMAIL_PASS=<fresh Gmail app password>
GOOGLE_CLIENT_ID=<...>
GOOGLE_CLIENT_SECRET=<...>
FRONTEND_URL=https://interviewace-ai.duckdns.org
COOKIE_SECURE=true
COOKIE_SAMESITE=lax
GOOGLE_CALLBACK_URL=https://interviewace-ai.duckdns.org/nexture-api/api/auth/google/callback
GOOGLE_OAUTH_SUCCESS_REDIRECT=https://interviewace-ai.duckdns.org/nexture/products
```

Admin backend — `/home/ubuntu/nexture/Admin Panel/Sem 49 - Copy/Sem 4/Node js/.env`
(copy from `.env.example` next to it):

```
PORT=6500
MONGO_URI=<Atlas connection string>
RABBITMQ_URL=amqp://localhost
ORDER_EMAIL_QUEUE=order_email_queue
JWT_SECRET=<long random string>
SESSION_SECRET=<long random string>
ADMIN_EMAIL=<admin Google account email>
GOOGLE_CLIENT_ID=<...>
GOOGLE_CLIENT_SECRET=<...>
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=<work Gmail>
SMTP_PASS=<fresh Gmail app password>
SMTP_SECURE=false
EMAIL_FROM=<work Gmail>
EMAIL_MAX_RETRIES=3
FRONTEND_URL=https://interviewace-ai.duckdns.org
COOKIE_SECURE=true
COOKIE_SAMESITE=lax
GOOGLE_OAUTH_SUCCESS_REDIRECT=https://interviewace-ai.duckdns.org/nexture-admin/Dashboard
```

Generate secrets with `openssl rand -hex 32`. Never commit `.env` (already gitignored).

## 4. Build frontends (subpath + API URLs baked in at build time)

```bash
cd "/home/ubuntu/nexture/Nexture/Frontend/demo"
PUBLIC_URL=/nexture REACT_APP_API_URL=/nexture-api REACT_APP_ADMIN_API_URL=/nexture-admin-api npm run build

cd "/home/ubuntu/nexture/Admin Panel/Sem 49 - Copy/Sem 4/React Js/demo"
PUBLIC_URL=/nexture-admin REACT_APP_API_URL=/nexture-admin-api npm run build
```

`PUBLIC_URL` sets asset paths and the React Router basename; the API URLs are
same-origin relative paths, so browser calls need no CORS.

## 5. Start backends with PM2

```bash
cd /home/ubuntu/nexture
pm2 start deploy/ecosystem.config.js
pm2 save
pm2 status
curl -s http://127.0.0.1:6600/api/products | head -c 200; echo
curl -s http://127.0.0.1:6500/api/products | head -c 200; echo
```

## 6. nginx

Add one line inside the existing `interviewace-ai.duckdns.org` server block
(usually `/etc/nginx/sites-available/default` or the InterviewAce site file):

```nginx
include /home/ubuntu/nexture/deploy/nginx-nexture.conf;
```

```bash
sudo nginx -t && sudo systemctl reload nginx
```

No certbot change needed — same domain, existing certificate covers subpaths.

## 7. Verify live

```bash
curl -sI https://interviewace-ai.duckdns.org/nexture/ | head -3
curl -sI https://interviewace-ai.duckdns.org/nexture-admin/ | head -3
curl -s https://interviewace-ai.duckdns.org/nexture-admin-api/api/products | head -c 200; echo
curl -s https://interviewace-ai.duckdns.org/nexture-api/api/products | head -c 200; echo
```

Then open both URLs in a browser: storefront products load, admin login page loads,
deep-link refresh (e.g. `/nexture/products`) works.

## Updating later

```bash
cd /home/ubuntu/nexture && git pull
# reinstall + rebuild only what changed, then:
pm2 restart nexture-api nexture-admin-api
```

## Rollback / remove

```bash
pm2 delete nexture-api nexture-admin-api && pm2 save
# remove the include line from the nginx server block, then:
sudo nginx -t && sudo systemctl reload nginx
```

InterviewAce (port 5001, `/`) is untouched by all of the above.

## Known limits

- Payment gateway is not integrated; checkout places orders via the admin API only.
- Without RabbitMQ, queued order emails don't send (servers still run).
- Free-tier EC2 memory: two extra Node processes + CRA builds; if `npm run build`
  runs out of memory, build with `NODE_OPTIONS=--max-old-space-size=512` or build
  locally and copy `build/` folders up.
