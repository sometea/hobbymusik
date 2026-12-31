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

Build the image:

```bash
docker build -t hobbymusik .
```

The Payload secrets are **not** baked into the image. Pass them at container runtime:

```bash
docker run -p 3000:3000 \
  -e PAYLOAD_SECRET=your-secret \
  -e DATABASE_URL=libsql://your-database.turso.io \
  -e DATABASE_AUTH_TOKEN=your-token \
  hobbymusik
```

> **Note:** `DATABASE_URL` and `DATABASE_AUTH_TOKEN` are needed at build time as well (for static page generation), so pass them as build args too:
>
> ```bash
> docker build \
>   --build-arg DATABASE_URL=libsql://your-database.turso.io \
>   --build-arg DATABASE_AUTH_TOKEN=your-token \
>   -t hobbymusik .
> ```
>
> `PAYLOAD_SECRET` is only required at runtime.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.
- [Payload CMS Documentation](https://payloadcms.com/docs) - learn about Payload CMS.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js/) - your feedback and contributions are welcome!
