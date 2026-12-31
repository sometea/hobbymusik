This is a [Next.js](https://nextjs.org/) project bootstrapped with [`create-next-app`](https://github.com/vercel/next.js/tree/canary/packages/create-next-app), with [Payload CMS](https://payloadcms.com/) integrated for content management.

## Getting Started

### 1. Configure environment variables

Copy `.env.example` to `.env` and fill in your values:

```bash
cp .env.example .env
```

Required variables:

| Variable | Description |
|----------|-------------|
| `PAYLOAD_SECRET` | Random string (32+ chars) used to sign Payload tokens |
| `DATABASE_URL` | libSQL database URL. Use `file:./payload.db` for local SQLite, or `libsql://your-database.turso.io` for a remote libSQL/Turso database |
| `DATABASE_AUTH_TOKEN` | Auth token for remote libSQL databases (leave empty for local `file:` URLs) |

### 2. Start the development server

```bash
npm run dev
```

On first start, Payload automatically pushes the database schema. Then open [http://localhost:3000/admin](http://localhost:3000/admin) to create your first admin user.

The frontend is available at [http://localhost:3000](http://localhost:3000).

### 3. Add content

Log in to the admin panel at `/admin` and create entries in the **Releases** and **Archive Releases** collections. Upload cover images and download files via the **Media** collection.

## File Storage

By default, uploads are stored on the local filesystem in `./media/`. For production, S3-compatible object storage (tested with **Bunny Storage**) is supported via the `@payloadcms/storage-s3` plugin.

To enable S3 storage, set these additional environment variables:

| Variable | Description |
|----------|-------------|
| `S3_BUCKET` | Bunny Storage zone name (setting this enables S3 storage) |
| `S3_ACCESS_KEY_ID` | Bunny Storage access key |
| `S3_SECRET_ACCESS_KEY` | Bunny Storage secret key |
| `S3_ENDPOINT` | S3 API endpoint (default: `https://storage.bunnycdn.com`) |
| `S3_REGION` | Region (default: `auto` for Bunny) |
| `S3_PUBLIC_URL` | CDN pull zone URL for serving files (e.g. `https://your-zone.b-cdn.net`) |

When `S3_BUCKET` is set, files are uploaded to S3 instead of the local filesystem, and `S3_PUBLIC_URL` is used to generate the public file URLs stored in the database. Without `S3_BUCKET`, local storage in `./media/` is used (useful for development).

> **Note:** Existing files in `./media/` are not automatically migrated. Re-upload them through the admin panel after enabling S3.

## Payload CMS

- Admin panel: `/admin`
- REST API: `/api/*` (e.g. `/api/releases`, `/api/archive-releases`)
- GraphQL: `/api/graphql`
- GraphQL playground: `/api/graphql-playground`

Collection definitions live in `src/collections/`, the Payload config in `src/payload.config.ts`. After changing collections, regenerate types and the import map:

```bash
npm run generate:types
npm run generate:importmap
```

Frontend data fetching uses the Payload Local API in `src/app/data/releases-payload.ts`.

## Docker

Build the image (pass database and S3 vars as build args for static page generation):

```bash
docker build \
  --build-arg DATABASE_URL=libsql://your-database.turso.io \
  --build-arg DATABASE_AUTH_TOKEN=your-token \
  --build-arg S3_BUCKET=your-zone \
  --build-arg S3_ACCESS_KEY_ID=your-key \
  --build-arg S3_SECRET_ACCESS_KEY=your-secret \
  --build-arg S3_PUBLIC_URL=https://your-zone.b-cdn.net \
  -t hobbymusik .
```

Secrets are **not** baked into the image. Pass them at container runtime:

```bash
docker run -p 3000:3000 \
  -e PAYLOAD_SECRET=your-secret \
  -e DATABASE_URL=libsql://your-database.turso.io \
  -e DATABASE_AUTH_TOKEN=your-token \
  -e S3_BUCKET=your-zone \
  -e S3_ACCESS_KEY_ID=your-key \
  -e S3_SECRET_ACCESS_KEY=your-secret \
  -e S3_ENDPOINT=https://storage.bunnycdn.com \
  -e S3_REGION=auto \
  -e S3_PUBLIC_URL=https://your-zone.b-cdn.net \
  hobbymusik
```

> **Note:** `DATABASE_URL`, `DATABASE_AUTH_TOKEN`, and the S3 variables are needed at build time as well (for static page generation and schema consistency), so pass them as build args too. `PAYLOAD_SECRET` is only required at runtime.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.
- [Payload CMS Documentation](https://payloadcms.com/docs) - learn about Payload CMS.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js/) - your feedback and contributions are welcome!
