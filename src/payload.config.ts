import path from 'path'
import { fileURLToPath } from 'url'
import { buildConfig } from 'payload'
import { sqliteAdapter } from '@payloadcms/db-sqlite'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import { s3Storage } from '@payloadcms/storage-s3'
import sharp from 'sharp'

import { Users } from './collections/Users'
import { Media } from './collections/Media'
import { Releases } from './collections/Releases'
import { ArchiveReleases } from './collections/ArchiveReleases'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

// S3-compatible storage (e.g. Bunny Storage) is enabled when S3_BUCKET is set.
// Without it, uploads fall back to local filesystem storage in ./media.
const s3Enabled = Boolean(process.env.S3_BUCKET)

export default buildConfig({
  admin: {
    user: Users.slug,
    importMap: {
      baseDir: path.resolve(dirname),
    },
  },
  collections: [Users, Media, Releases, ArchiveReleases],
  editor: lexicalEditor(),
  secret: process.env.PAYLOAD_SECRET || '',
  typescript: {
    outputFile: path.resolve(dirname, 'payload-types.ts'),
  },
  db: sqliteAdapter({
    client: {
      url: process.env.DATABASE_URL || 'file:./payload.db',
      authToken: process.env.DATABASE_AUTH_TOKEN || '',
    },
  }),
  sharp,
  plugins: [
    s3Storage({
      enabled: s3Enabled,
      collections: {
        media: {
          // Serve files via the CDN pull zone URL (e.g. https://zone.b-cdn.net)
          // instead of the S3 API endpoint, which is not publicly accessible.
          generateFileURL: ({ filename, prefix }) => {
            const publicUrl = process.env.S3_PUBLIC_URL || ''
            const base = publicUrl || `${process.env.S3_ENDPOINT}/${process.env.S3_BUCKET}`
            return `${base}/${prefix ? `${prefix}/` : ''}${filename}`
          },
        },
      },
      bucket: process.env.S3_BUCKET || '',
      config: {
        credentials: {
          accessKeyId: process.env.S3_ACCESS_KEY_ID || '',
          secretAccessKey: process.env.S3_SECRET_ACCESS_KEY || '',
        },
        region: process.env.S3_REGION || 'auto',
        endpoint: process.env.S3_ENDPOINT || 'https://storage.bunnycdn.com',
        forcePathStyle: true,
      },
    }),
  ],
})
