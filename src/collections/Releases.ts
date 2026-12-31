import type { CollectionConfig } from 'payload'

export const Releases: CollectionConfig = {
  slug: 'releases',
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'artist', 'releaseDate', 'type', 'releaseNumber'],
  },
  access: {
    read: () => true,
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
    },
    {
      name: 'artist',
      type: 'text',
      required: true,
    },
    {
      name: 'description',
      type: 'textarea',
    },
    {
      name: 'releaseDate',
      type: 'date',
      required: true,
      admin: {
        date: {
          pickerAppearance: 'dayOnly',
        },
      },
    },
    {
      name: 'cover',
      type: 'upload',
      relationTo: 'media',
      required: true,
    },
    {
      name: 'slug',
      type: 'text',
      required: true,
      unique: true,
      admin: {
        position: 'sidebar',
      },
    },
    {
      name: 'type',
      type: 'select',
      options: [
        { label: 'Album', value: 'album' },
        { label: 'Single', value: 'single' },
        { label: 'EP', value: 'ep' },
      ],
      admin: {
        position: 'sidebar',
      },
    },
    {
      name: 'releaseNumber',
      type: 'number',
      admin: {
        position: 'sidebar',
        description: 'Label release number (e.g. HOBBY001)',
      },
    },
    {
      name: 'bandcampLink',
      type: 'text',
      admin: {
        position: 'sidebar',
      },
    },
    {
      name: 'artistLink',
      type: 'text',
      admin: {
        position: 'sidebar',
      },
    },
    {
      name: 'spotifyLink',
      type: 'text',
      admin: {
        position: 'sidebar',
      },
    },
    {
      name: 'embedCode',
      type: 'textarea',
      admin: {
        description: 'Bandcamp player embed code',
      },
    },
    {
      name: 'copyright',
      type: 'text',
    },
    {
      name: 'notes',
      type: 'textarea',
    },
  ],
}
