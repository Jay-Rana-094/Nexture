# Nexture

![Nexture logo](Nexture/Frontend/demo/src/Assets/Nexture_logo.png)

Nexture is a gaming-accessories e-commerce project with a customer storefront
and a separate admin panel. Each side has its own React frontend and its own
Node/Express backend, sharing a MongoDB database and a RabbitMQ order-email
pipeline.

## Architecture

| App | Folder | Stack | Default port |
| --- | --- | --- | --- |
| Storefront frontend | `Nexture/Frontend/demo` | React (Create React App), React Router, Apollo/GraphQL, Tailwind CSS, Framer Motion | 3000 |
| Storefront backend | `Nexture/Backend` (entry: `server/Server.js`) | Express, Mongoose, GraphQL, Passport (Google OAuth), JWT, RabbitMQ, Nodemailer | 6600 |
| Admin frontend | `Admin Panel/Sem 49 - Copy/Sem 4/React Js/demo` | React (Create React App), React Router, Tailwind CSS, React Toastify | 3000 |
| Admin backend | `Admin Panel/Sem 49 - Copy/Sem 4/Node js` (entry: `Server.js`) | Express, Mongoose, Passport (Google OAuth), JWT, RabbitMQ, Nodemailer, Docker | 5000 (set `PORT=6500` to match the frontends' API calls) |

Features include product and blog listings, cart and checkout, order history,
game suggestions, an admin dashboard with orders/reports/product and blog
management, Google sign-in, and order-confirmation emails sent through a
RabbitMQ worker.

> **Status:** work in progress. The payment gateway is **not yet integrated** —
> checkout currently posts the order to the backend without online payment.
> Frontend API URLs are hard-coded to `localhost` ports, so this runs locally
> as-is and needs env-based API URLs before any public deployment.

## Prerequisites

- Node.js and npm
- MongoDB running locally (or a `MONGO_URI` pointing elsewhere)
- RabbitMQ running locally (order-email pipeline; the admin backend also
  ships a `docker-compose.yml` that brings up MongoDB, RabbitMQ, the API and
  the email worker)

## Setup

Install dependencies in each app folder. A few dependencies live in the
parent folders (`Nexture/Frontend`, `Admin Panel/.../React Js`), so install
there too:

```bash
# Storefront
cd Nexture/Backend && npm install
cd ../Frontend && npm install
cd demo && npm install

# Admin panel
cd "Admin Panel/Sem 49 - Copy/Sem 4/Node js" && npm install
cd "../React Js" && npm install
cd demo && npm install
```

Note: `package.json` files were pruned of unused dependencies during a
cleanup; run `npm install` in each folder once to resync the lockfiles.

## Environment variables

Copy each backend's `.env.example` to `.env` and fill in real values.
Never commit `.env`.

Storefront backend (`Nexture/Backend/server/.env`):
`PORT`, `MONGO_URI`, `RABBITMQ_URL`, `JWT_SECRET`, `SESSION_SECRET`,
`EMAIL_USER`, `EMAIL_PASS`, `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`

Admin backend (`Admin Panel/Sem 49 - Copy/Sem 4/Node js/.env`):
`MONGO_URI`, `RABBITMQ_URL`, `ORDER_EMAIL_QUEUE`, `SMTP_HOST`, `SMTP_PORT`,
`SMTP_USER`, `SMTP_PASS`, `SMTP_SECURE`, `EMAIL_FROM`, `EMAIL_MAX_RETRIES`,
`PORT`, `SESSION_SECRET`, `JWT_SECRET`, `ADMIN_EMAIL`, `GOOGLE_CLIENT_ID`,
`GOOGLE_CLIENT_SECRET`, `GOOGLE_OAUTH_SUCCESS_REDIRECT`

Use a long random value for `JWT_SECRET` and `SESSION_SECRET` in each
backend, and a Gmail app password (not your account password) for
`EMAIL_PASS` if you send mail through Gmail.

## Run

```bash
# Storefront backend (port 6600)
cd Nexture/Backend && npm start

# Admin backend (set PORT=6500 in its .env to match frontend calls)
cd "Admin Panel/Sem 49 - Copy/Sem 4/Node js" && npm start
npm run worker   # order-email worker (separate terminal)
npm run seed     # optional: seed sample products

# Frontends (run one at a time, or set PORT for the second)
cd Nexture/Frontend/demo && npm start
cd "Admin Panel/Sem 49 - Copy/Sem 4/React Js/demo" && npm start
```

Or bring up the admin backend stack with Docker:

```bash
cd "Admin Panel/Sem 49 - Copy/Sem 4/Node js"
docker compose up --build
```

## Deployment

EC2 deployment (subpaths of an existing nginx domain, PM2 backends) is documented
in [deploy/DEPLOY.md](deploy/DEPLOY.md), with `deploy/ecosystem.config.js` and
`deploy/nginx-nexture.conf`.
