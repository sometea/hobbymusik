import config from '@payload-config'
import { getPayload } from 'payload'
import { cache } from 'react'
import { ArchiveReleaseProps, ReleaseProps } from './types'

const payload = await getPayload({ config })

function getMediaUrl(media: unknown): string {
  if (!media || typeof media !== 'object') return ''
  const m = media as { url?: string; filename?: string }
  return m.url || (m.filename ? `/api/media/file/${m.filename}` : '')
}

function mapRelease(release: {
  title: string
  artist: string
  description?: string | null
  releaseDate: string
  cover: unknown
  slug: string
  bandcampLink?: string | null
  artistLink?: string | null
  spotifyLink?: string | null
  releaseNumber?: number | null
  embedCode?: string | null
  copyright?: string | null
  notes?: string | null
  type?: 'album' | 'single' | 'ep' | null
}): ReleaseProps {
  return {
    title: release.title,
    artist: release.artist,
    description: release.description ?? undefined,
    year: new Date(release.releaseDate),
    cover: getMediaUrl(release.cover),
    slug: release.slug,
    bandcampLink: release.bandcampLink ?? undefined,
    artistLink: release.artistLink ?? undefined,
    spotifyLink: release.spotifyLink ?? undefined,
    releaseNumber: release.releaseNumber ?? undefined,
    embedCode: release.embedCode ?? undefined,
    copyright: release.copyright ?? undefined,
    notes: release.notes ?? undefined,
    type: release.type ?? undefined,
  }
}

function mapArchive(release: {
  title: string
  artist: string
  releaseDate: string
  cover: unknown
  slug: string
  download?: unknown
}): ArchiveReleaseProps {
  return {
    title: release.title,
    artist: release.artist,
    year: new Date(release.releaseDate),
    cover: getMediaUrl(release.cover),
    slug: release.slug,
    downloadUrl: release.download ? getMediaUrl(release.download) : undefined,
  }
}

export const fetchReleases = cache(async (): Promise<ReleaseProps[]> => {
  const result = await payload.find({
    collection: 'releases',
    sort: '-releaseDate',
    depth: 1,
    limit: 0,
  })
  return result.docs.map((doc) => mapRelease(doc as Parameters<typeof mapRelease>[0]))
})

export const fetchReleaseBySlug = cache(async (slug: string): Promise<ReleaseProps> => {
  const result = await payload.find({
    collection: 'releases',
    where: {
      slug: {
        equals: slug,
      },
    },
    depth: 1,
    limit: 1,
  })
  if (result.docs.length === 0) {
    throw new Error(`Release with slug ${slug} not found`)
  }
  return mapRelease(result.docs[0] as Parameters<typeof mapRelease>[0])
})

export const fetchArchiveReleases = cache(async (): Promise<ArchiveReleaseProps[]> => {
  const result = await payload.find({
    collection: 'archive-releases',
    sort: '-releaseDate',
    depth: 1,
    limit: 0,
  })
  return result.docs.map((doc) => mapArchive(doc as Parameters<typeof mapArchive>[0]))
})

export const fetchArchiveBySlug = cache(async (slug: string): Promise<ArchiveReleaseProps> => {
  const result = await payload.find({
    collection: 'archive-releases',
    where: {
      slug: {
        equals: slug,
      },
    },
    depth: 1,
    limit: 1,
  })
  if (result.docs.length === 0) {
    throw new Error(`Archive release with slug ${slug} not found`)
  }
  return mapArchive(result.docs[0] as Parameters<typeof mapArchive>[0])
})
