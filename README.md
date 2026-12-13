# Travel Planner API

RESTful API for planning and managing trips, itineraries, and activities, built with Node.js, TypeScript, Express, PostgreSQL, and Prisma ORM.

## Tech Stack

- **Runtime & Language:** Node.js, TypeScript
- **Web Framework:** Express
- **Database & ORM:** PostgreSQL, Prisma ORM
- **Authentication & Security:** JWT, Bcrypt, Helmet, CORS
- **Testing:** Jest, Supertest
- **Documentation:** Swagger / OpenAPI
- **Code Quality & Infrastructure:** ESLint, Prettier, Docker, Docker Compose, GitHub Actions

## Project Structure

```text
├── prisma/
│   └── schema.prisma           # Database schema and configuration
├── src/
│   ├── middlewares/
│   │   └── errorHandler.ts     # Global error handling middleware
│   ├── routes/
│   │   └── health.routes.ts    # API health check endpoint
│   ├── app.ts                  # Express instance and middleware setup
│   └── server.ts               # HTTP server initialization
├── .env.example                # Environment variables template
├── docker-compose.yml          # PostgreSQL container for local development
├── eslint.config.mjs           # ESLint configuration
├── package.json
└── tsconfig.json               # TypeScript compiler configuration
```

## Prerequisites

- [Node.js](https://nodejs.org/) (v20+)
- [Docker](https://www.docker.com/) and Docker Compose

## Getting Started

1. **Clone the repository and install dependencies:**
   ```bash
   git clone https://github.com/mfeeee/travel-planner-api.git
   cd travel-planner-api
   npm install

2. **Set up environment variables:**
   ```bash
   cp .env.example .env
   ```

3. **Start the PostgreSQL database via Docker:**
   ```bash
   docker compose up -d
   ```

4. **Generate the Prisma Client and start the development server:**
   ```bash
   npx prisma generate
   npm run dev
   ```

The API will be available at `http://localhost:3333`.

## Available Endpoints

### Health Check
- **GET** `/api/v1/health` — Checks the application status and PostgreSQL database connection.

### Trips
- **POST** `/api/v1/trips` — Creates a new trip, enriching it with country metadata (ISO code, region, currency), geographic coordinates, hemisphere, and season.

  **Request Body:**
  ```json
  {
    "destination": "Rio de Janeiro",
    "country": "Brazil",
    "startDate": "2027-07-15",
    "endDate": "2027-07-22"
  }
## Useful Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Starts the development server with hot-reload (`tsx`) |
| `npm run build` | Compiles TypeScript code into JavaScript in `dist/` |
| `npm start` | Runs the compiled production build |
| `npm run lint` | Runs static code analysis with ESLint |
| `npm run format` | Formats `.ts` files with Prettier |