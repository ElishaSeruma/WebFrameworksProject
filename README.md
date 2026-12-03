# Manchester United 26/27 Stats Analyzr

A Web Frameworks coursework project for Manchester United fans to browse the squad, follow sample season statistics, and view the coaching staff. Built with Express, MongoDB, Angular, Pug, and Bootstrap.

[Live site](https://webframeworksproject-nqn2.onrender.com/) · [Releases](https://github.com/ElishaSeruma/WebFrameworksProject/releases) · [Local setup](#local-setup)

## Features

- Account registration, login, and logout using Passport sessions and hashed passwords.
- Squad statistics with position filters and individual player detail pages.
- Angular About and Data pages that load players and staff from the REST API.
- Responsive Pug and Bootstrap layouts.
- Player and staff API endpoints for creating, reading, updating, and deleting records.
- Local HTTPS support alongside the HTTP development server.

Statistics are sample values for coursework and demonstration purposes.

## Technology

| Area | Tools |
| --- | --- |
| Server | Node.js, Express, Pug |
| Angular pages | Angular, TypeScript, RxJS |
| Database | MongoDB Atlas, Mongoose |
| Authentication | Passport, passport-local-mongoose, express-session |
| Styling | Bootstrap, Font Awesome, custom CSS |
| Hosting | Render |

## Project structure

```text
manUtdAnalyzr/
  app_api/       REST API controllers, models, and routes
  app_server/    Express page controllers, routes, and Pug views
  app_public/    Compiled Angular files served by Express
  public/        Shared images, stylesheets, and browser scripts
  bin/www        HTTP and local HTTPS startup
manutd-public/
  src/app/       Angular components and API data service
  public/        Angular static assets
```

## Local setup

Use a Node.js version supported by the Angular dependencies in `manutd-public/package.json`, npm, and a MongoDB Atlas database.

### 1. Install dependencies

From the repository root:

```bash
cd manUtdAnalyzr
npm ci
cd ../manutd-public
npm ci
```

### 2. Configure MongoDB

Create `manUtdAnalyzr/.env` with your own Atlas credentials:

```dotenv
DB_USER=your_database_username
DB_PASS=your_database_password
DB_HOST=your_cluster_hostname
```

The connection uses the `manUtdAnalyzr` database. The squad and staff pages need records in the database; no automatic seed script is included. Keep credentials out of Git.

### 3. Provide local HTTPS files

For development, place a localhost certificate and its private key at:

```text
manUtdAnalyzr/sslcert/cert.pem
manUtdAnalyzr/sslcert/key.pem
```

The development startup requires both files and binds HTTPS to port **443**. Your operating system must permit binding that port, and your browser must trust the certificate to avoid a certificate warning. The `sslcert/` folder is ignored by Git.

### 4. Start Express

Run from the server directory so `.env` and certificate paths resolve correctly:

```bash
cd manUtdAnalyzr
npm start
```

- HTTP: `http://localhost:3000`
- HTTPS: `https://localhost`
- Angular development server: run `npm start` in `manutd-public` for `http://localhost:4200`.

Express defaults to port **3000**. Its server-side API clients and the Angular data service also use port 3000 locally; changing only `PORT` does not update those clients. With `NODE_ENV=production`, the local HTTPS listener is skipped and Render handles HTTPS.

## Main pages and API

| Page | Path |
| --- | --- |
| Login | `/` or `/login` |
| Register | `/register` |
| Squad statistics | `/stats` |
| Player detail | `/stats/:playerid` |
| Angular About | `/about` |
| Angular squad data | `/data` |
| Logout | `/logout` |

| Method | API path | Purpose |
| --- | --- | --- |
| POST | `/api/users/register` | Register a user |
| POST | `/api/users/login` | Check user credentials |
| GET, POST | `/api/players` | List or create players |
| GET, PUT, DELETE | `/api/players/:playerid` | Read, update, or delete a player |
| GET, POST | `/api/staff` | List or create staff |
| GET, PUT, DELETE | `/api/staff/:staffid` | Read, update, or delete a staff member |

## Angular build and tests

```bash
cd manutd-public
npm run build
npm test -- --watch=false
```

The build is written to `manutd-public/dist/manutd-public/`. Express serves the checked-in copy under `manUtdAnalyzr/app_public/build/browser/`. After rebuilding, copy the new browser output there and update the hashed script filenames in the About and Data Pug views.

## Coursework scope

This is a development milestone. Sessions use the default in-memory store and a development session secret. Page and API routes do not yet enforce access control. Production hardening and authorization remain future work.
