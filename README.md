# WebServicers (TypeScript)

A Next.js 15 + TypeScript + Prisma + Tailwind CSS v4 platform built for cPanel / CloudLinux / LiteSpeed (Phusion Passenger) deployment as well as local development.

## Tech Stack

- **Framework:** Next.js 15 (App Router, React 19, TypeScript)
- **Database & ORM:** Prisma (`@prisma/client`) — MySQL / MariaDB (with SQLite support for local dev)
- **Styling:** Tailwind CSS v4
- **Authentication & Security:** `jose` (JWT), `bcryptjs`, `qrcode` (2FA)
- **Validation:** `zod`
- **Icons:** `lucide-react`

---

## cPanel Installation (Direct Deployment)

1. **Create a MySQL / MariaDB Database in cPanel**
   - Open **MySQL® Databases** in cPanel, create a database and user, and grant **ALL PRIVILEGES** to the user on that database.
2. **Clone or Upload the Project**
   - Clone this repository or upload the project files into your cPanel application root directory (e.g. `/home/<user>/<your-domain>`).
3. **Configure Node.js App in cPanel**
   - Open **Setup Node.js App** in cPanel and click **Create Application**:
     - **Node.js version:** `20.x` or `22.x`
     - **Application mode:** `Production`
     - **Application root:** `<your-domain-folder>`
     - **Application URL:** `<your-domain>`
     - **Application startup file:** `server.js` (or `app.js`)
   - Run **NPM Install** from the cPanel Node.js App UI (this also runs `prisma generate` via `postinstall`), then run `npm run build` via SSH or cPanel terminal if `.next` is not already present.
   - Click **Restart**.
4. **Run the Browser Auto-Installer**
   - Visit `https://<your-domain>/install` in your browser.
   - Verify system requirements, enter your MySQL/MariaDB database credentials, create the Super Admin account, and click **Lock Installer & Launch Website**.
   - Restart the Node.js App in cPanel so it loads the generated `.env`.
5. **Configure Cron Job (Optional / Recommended)**
   - Add a per-minute cron job in cPanel:
     ```bash
     * * * * * /usr/local/bin/node /home/<user>/<your-domain>/scripts/cpanel-cron.mjs >/dev/null 2>&1
     ```

For detailed deployment and automated updater instructions, see [CPANEL_INSTALL_GUIDE.md](./CPANEL_INSTALL_GUIDE.md) and [CPANEL_UPDATER_INSTALLATION.md](./CPANEL_UPDATER_INSTALLATION.md).

---

## Local Development

```bash
# 1. Install dependencies (automatically runs prisma generate)
npm install

# 2. Configure environment variables
cp .env.example .env
# Edit .env with your DATABASE_URL and secrets

# 3. Push schema & start dev server
npm run db:push
npm run dev
```

### Useful Scripts

| Script | Description |
| --- | --- |
| `npm run dev` | Start Next.js development server with Turbopack |
| `npm run build` | Create production `.next` build |
| `npm run start` | Start Next.js production server |
| `npm run lint` | Run ESLint |
| `npm run db:generate` | Generate Prisma Client |
| `npm run db:push` | Push Prisma schema to database |
| `npm run db:migrate` | Run Prisma migrations in dev |
| `npm run db:seed` | Seed database using `prisma/seed.ts` |
