# Sales Insight Automator

Quick-response prototype to upload sales CSV/XLSX, generate AI summary, and email to recipient.

## Features

- SPA frontend built with React and TailwindCSS for a responsive, animated UI
- Modular components with hover effects, transitions, and history list
- Node/Express backend with validation, rate limiting, and Swagger docs
- MongoDB persistence of uploads and AI summaries (via Mongoose)
- LLM integration (OpenAI stubbed) and email delivery via Nodemailer
- Inline summary display plus email delivery
- Optional Docker support (services defined) but can run natively
- CI pipeline via GitHub Actions

## Setup

1. Copy `.env.example` to `.env` in `backend/` and fill values (SMTP, LLM key, optionally `MONGO_URI`).
   - **MongoDB**: either run a local instance (`mongod` on port 27017) or create a free cluster on MongoDB Atlas. Set `MONGO_URI` accordingly (e.g. `mongodb://localhost:27017/sales_insight` or your atlas connection string like `mongodb+srv://sanyamgarg32223_db_user:rabitaiSam@cluster0.hc0dfik.mongodb.net/`). If you don't supply a URI the server will still run but uploads won't be persisted.

### Running locally without Docker

- **Backend** requires Node 18+ and a MongoDB instance (local or Atlas).
  ```sh
  cd backend
  npm install
  # set MONGO_URI in .env or leave blank to skip DB
  npm run dev        # starts on port 4000 by default
  ```

- **Frontend** is a React/Tailwind app.  It uses a proxy so that `/api/*` calls are forwarded to the backend.
  ```sh
  cd frontend
  npm install        # pulls in new Tailwind and animation deps
  npm start          # launches dev server on port 3000; use Ctrl+C then rerun after installing
  ```
  > If you modify `tailwind.config.js` or `src/index.css`, restart the dev server to rebuild styles.

The API still exposes Swagger docs at `/api-docs`.

(Containers are optional – the previous docker-compose section can still be used if Docker becomes available.)

## Security

- **Rate limiting** via `express-rate-limit` to prevent abuse.
- **Helmet** adds common security headers.
- **CORS** enabled, adjust origin as needed.
- File uploads are stored temporarily and not executed.

## Deployment

Frontend can be deployed to Vercel/Netlify by pointing to `frontend` directory. Backend deployable to Render or any container provider using provided Dockerfile.

## Environment Variables

See `backend/.env.example` for required keys.

## Sample Data

Use `sales_q1_2026.csv` provided in repository for quick testing.
