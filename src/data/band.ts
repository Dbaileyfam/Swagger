import { pastShowArchive } from './pastShowArchive'

export const band = {
  name: 'Swagger',
  tagline: 'Celtic Americana Rock',
  location: 'Park City, Utah',
  formed: 2007,
  email: 'texasrick63@msn.com',
  phone: '(801) 550-1140',
  social: {
    facebook: 'https://www.facebook.com/swaggertheband',
    instagram: 'https://www.instagram.com/rockwithswagger/',
    youtube: 'https://www.youtube.com/@SwaggerTheBand',
    spotify: 'https://open.spotify.com/artist/7tPoZvl7OYT2rQDdzCQpfR',
  },
  spotifyEmbed:
    'https://open.spotify.com/embed/artist/7tPoZvl7OYT2rQDdzCQpfR?utm_source=generator&theme=0&si=2bdf0432fd974ba9',
  featuredTrack: {
    title: "Morrison's Jig",
    src: 'media/morrisons-jig.mp3',
  },
  homePromoVideo: {
    src: 'media/swagger-promo-2026.mp4',
    poster: 'media/swagger-promo-2026.jpg',
    title: "Swagger Promo Video '26",
  },
  /** Paste a post/reel URL, caption, and optional photo. Leave `url` empty to hide. */
  homeFeaturedReel: {
    url: '',
    text: '',
    image: '',
  },
  albums: [
    { title: 'Trouble on the Green', year: 2008 },
    { title: 'The Grave', year: 2010 },
    { title: 'America Land', year: 2013 },
    { title: 'Gypsy Road', year: 2017 },
  ],
  members: [
    {
      name: 'Rick Butler',
      role: 'Manager, Lead Vocals, Guitar, Mandolin & Banjo',
      slug: 'rick',
      photo: 'members/rick/01.jpg',
      gallery: [
        'members/rick/02.jpg',
        'members/rick/03.jpg',
        'members/rick/04.jpg',
        'members/rick/05.jpg',
        'members/rick/06.jpg',
        'members/rick/07.jpg',
        'members/rick/08.jpg',
        'members/rick/09.jpg',
        'members/rick/10.jpg',
      ],
    },
    {
      name: 'Dennis Harrington',
      role: 'Fiddle & Vocals',
      slug: 'dennis',
      photo: 'members/dennis/01.jpg',
      gallery: [
        'members/dennis/02.jpg',
        'members/dennis/03.jpg',
        'members/dennis/04.jpg',
        'members/dennis/05.jpg',
        'members/dennis/06.jpg',
        'members/dennis/07.jpg',
        'members/dennis/08.jpg',
        'members/dennis/09.jpg',
      ],
    },
    {
      name: 'Trip Marshall',
      role: 'Lead Guitar & Mandolin',
      slug: 'trip',
      photo: 'members/trip/01.jpg',
      gallery: ['members/trip/02.jpg', 'members/trip/03.jpg'],
    },
    {
      name: 'Manny Slack',
      role: 'Bass & Vocals',
      slug: 'manny',
      photo: 'members/manny/01.jpg',
      gallery: [
        'members/manny/02.jpg',
        'members/manny/03.jpg',
        'members/manny/04.jpg',
        'members/manny/05.jpg',
      ],
    },
    {
      name: 'Mike Bailey',
      role: 'Drums',
      slug: 'mike',
      photo: 'members/mike/01.jpg',
      gallery: [
        'members/mike/02.jpg',
        'members/mike/03.jpg',
        'members/mike/04.jpg',
      ],
    },
    {
      name: 'Eric Slaymaker',
      role: 'Vocals, Tin Whistle & Mandolin',
      slug: 'eric',
      photo: 'members/eric/01.jpg',
      gallery: [
        'members/eric/02.jpg',
        'members/eric/03.jpg',
        'members/eric/04.jpg',
        'members/eric/05.jpg',
      ],
    },
  ],
  sharedStage: [
    'The Young Dubliners',
    'The English Beat',
    'The Clumsy Lovers',
    'Howard Jones',
    'Brother',
    'Albanach',
    'Andy Frasco',
  ],
  bio: `Swagger is a Premier Irish Rock band based out of Park City, Utah. The band has been honing their original brand of Celtic music at festivals and concert halls across the United States since 2007. Well known for their high-energy stage performances and catchy original lyrics, the band has amassed loyal fans eager to hear more. Swagger's music is the expected Irish celebration of drink, mischief, and music, which also dares to explore oppression and take an emigrant's perspective on the virtues and vices of the Irish-American culture.

Swagger has released 4 studio albums, Trouble on the Green (2008), The Grave (2010), America Land (2013) and Gypsy Road in (2017). The band has shared stages with The Young Dubliners, Brother, Carlos Jones, The English Beat, Andy Frasco, Eric Dodge and Howard Jones, just to name a few.

Swagger's line up is as varied in their influences as they are in their origins. Calling on their musical backgrounds in rock, ska, funk, jazz, classical, blues, and country, the band is constantly writing new material and changing up their offerings from festival to festival. Their songs depict the struggles of the Irish, Welsh, Scotts & Italian Gypsies who came to America to start a new life. Their musicianship and live performances give their audiences a truly complete entertaining experience to remember. Don't miss an opportunity to see this amazing band Live ! ! !`,
  shortBio: `High-energy Celtic rock from Park City — drink, mischief, and music with an emigrant's eye on Irish-American life.`,
  epkBio: `Swagger is a Celtic Americana rock band from Park City, Utah, formed in 2007 by Rick Butler and fiddler Dennis Harrington. Known for high-energy stage shows and original songs that celebrate Irish drink, mischief, and music — while taking an emigrant's view of Irish-American life. They've shared stages with The Young Dubliners, The English Beat, Howard Jones, Brother, and Andy Frasco, and have released four studio albums: Trouble on the Green, The Grave, America Land, and Gypsy Road.`,
  epkBlurb: `Swagger is a premier Irish rock band based out of Park City, Utah. Since 2007 they have brought high-energy Celtic Americana to festivals and concert halls across the United States. Their songs depict the struggles of the Irish, Welsh, Scots, and Italian Gypsies who came to America to start a new life.`,
  spotifyEmbedCompact:
    'https://open.spotify.com/embed/artist/7tPoZvl7OYT2rQDdzCQpfR?utm_source=generator&theme=0&si=2bdf0432fd974ba9',
}

export type Show = {
  id: string
  event: string
  venue: string
  city: string
  state: string
  date: string
  time: string
  upcoming: boolean
  href?: string
  tickets?: string
  address?: string
  poster?: string
}

export const shows: Show[] = [
  {
    id: 'snowbasin-2026',
    event: 'Blues & Brews Concert Series',
    venue: 'Snow Basin Ski Resort',
    city: 'Ogden',
    state: 'Utah',
    date: '2026-08-08',
    time: '1:00pm',
    upcoming: false,
  },
  {
    id: 'heber-2026',
    event: 'Heber Concert Series',
    venue: 'Heber Valley Park',
    city: 'Heber',
    state: 'Utah',
    date: '2026-08-13',
    time: '6:00pm',
    upcoming: false,
  },
  {
    id: 'bitterroot-15-2026',
    event: 'Bitterroot Highland Games',
    venue: 'Daly Mansion',
    city: 'Hamilton',
    state: 'Montana',
    date: '2026-08-15',
    time: 'TBD',
    upcoming: false,
  },
  {
    id: 'bitterroot-16-2026',
    event: 'Bitterroot Highland Games',
    venue: 'Daly Mansion',
    city: 'Hamilton',
    state: 'Montana',
    date: '2026-08-16',
    time: 'TBD',
    upcoming: false,
  },
  {
    id: 'heber-09-2026',
    event: 'Heber Concert Series',
    venue: 'Heber City Main Street Park',
    city: 'Heber',
    state: 'Utah',
    date: '2026-09-05',
    time: '6:00pm',
    upcoming: false,
    href: 'https://hebermarket.com/saturday-sunset-music-series/',
    address: '250 S Main St, Heber City, UT 84032',
    poster: 'shows/heber-concert-series-2026-09-05.png',
  },
  {
    id: 'longs-peak-11-2026',
    event: 'Longs Peak Scottish Irish Highland Festival',
    venue: 'Estes Park Event Complex',
    city: 'Estes Park',
    state: 'Colorado',
    date: '2026-09-11',
    time: '9:00am – 5:00pm',
    upcoming: true,
    href: 'https://scotfest.com/',
    tickets:
      'https://longspeakscottishirishhighland.ticketspice.com/longs-peak-scottish-irish-highland-festival-2026',
    address: '1209 Manford Avenue, Estes Park, CO 80517',
  },
  {
    id: 'longs-peak-12-2026',
    event: 'Longs Peak Scottish Irish Highland Festival',
    venue: 'Estes Park Event Complex',
    city: 'Estes Park',
    state: 'Colorado',
    date: '2026-09-12',
    time: '9:00am – 5:00pm',
    upcoming: true,
    href: 'https://scotfest.com/',
    tickets:
      'https://longspeakscottishirishhighland.ticketspice.com/longs-peak-scottish-irish-highland-festival-2026',
    address: '1209 Manford Avenue, Estes Park, CO 80517',
  },
  {
    id: 'longs-peak-13-2026',
    event: 'Longs Peak Scottish Irish Highland Festival',
    venue: 'Estes Park Event Complex',
    city: 'Estes Park',
    state: 'Colorado',
    date: '2026-09-13',
    time: '9:00am – 5:00pm',
    upcoming: true,
    href: 'https://scotfest.com/',
    tickets:
      'https://longspeakscottishirishhighland.ticketspice.com/longs-peak-scottish-irish-highland-festival-2026',
    address: '1209 Manford Avenue, Estes Park, CO 80517',
  },
  {
    id: 'vegas-09-2026',
    event: 'Las Vegas Renaissance Fair',
    venue: 'Sunset Park',
    city: 'Las Vegas',
    state: 'Nevada',
    date: '2026-10-09',
    time: '6:00pm',
    upcoming: true,
    href: 'https://lvrenfair.com/',
    tickets:
      'https://wl.eventim.us/event/Age-of-Chivalry-Ren-Fair-2026/696836',
    address: '2601 E Sunset Road, Las Vegas, NV 89120',
  },
  {
    id: 'vegas-10-2026',
    event: 'Las Vegas Renaissance Fair',
    venue: 'Sunset Park',
    city: 'Las Vegas',
    state: 'Nevada',
    date: '2026-10-10',
    time: 'TBD',
    upcoming: true,
    href: 'https://lvrenfair.com/',
    tickets:
      'https://wl.eventim.us/event/Age-of-Chivalry-Ren-Fair-2026/696836',
    address: '2601 E Sunset Road, Las Vegas, NV 89120',
  },
  {
    id: 'vegas-11-2026',
    event: 'Las Vegas Renaissance Fair',
    venue: 'Sunset Park',
    city: 'Las Vegas',
    state: 'Nevada',
    date: '2026-10-11',
    time: '1:00pm',
    upcoming: true,
    href: 'https://lvrenfair.com/',
    tickets:
      'https://wl.eventim.us/event/Age-of-Chivalry-Ren-Fair-2026/696836',
    address: '2601 E Sunset Road, Las Vegas, NV 89120',
  },
  {
    id: 'tucson-23-2026',
    event: 'Tucson Celtic Festival',
    venue: 'Rillito Park Raceway',
    city: 'Tucson',
    state: 'Arizona',
    date: '2026-10-23',
    time: '5:00pm – 10:00pm',
    upcoming: true,
    href: 'https://tucsoncelticfestival.org/',
    tickets:
      'https://www.stridevents.com/events/40th-annual-tucson-celtic-festival-and-scottish-highland-games/2026/tickets',
    address: '4502 N 1st Avenue, Tucson, AZ 85718',
  },
  {
    id: 'tucson-24-2026',
    event: 'Tucson Celtic Festival',
    venue: 'Rillito Park Raceway',
    city: 'Tucson',
    state: 'Arizona',
    date: '2026-10-24',
    time: '8:00am – 10:00pm',
    upcoming: true,
    href: 'https://tucsoncelticfestival.org/',
    tickets:
      'https://www.stridevents.com/events/40th-annual-tucson-celtic-festival-and-scottish-highland-games/2026/tickets',
    address: '4502 N 1st Avenue, Tucson, AZ 85718',
  },
  {
    id: 'tucson-25-2026',
    event: 'Tucson Celtic Festival',
    venue: 'Rillito Park Raceway',
    city: 'Tucson',
    state: 'Arizona',
    date: '2026-10-25',
    time: '8:00am – 5:00pm',
    upcoming: true,
    href: 'https://tucsoncelticfestival.org/',
    tickets:
      'https://www.stridevents.com/events/40th-annual-tucson-celtic-festival-and-scottish-highland-games/2026/tickets',
    address: '4502 N 1st Avenue, Tucson, AZ 85718',
  },
  {
    id: 'redstone-09-2027',
    event: 'RedStone Highland Games',
    venue: 'Sandtown Park',
    city: 'St. George',
    state: 'Utah',
    date: '2027-04-09',
    time: '7:00pm',
    upcoming: true,
    href: 'https://redstonehighlandgames.com/',
    address: '600 N Bluff St, St. George, UT 84770',
  },
  {
    id: 'redstone-10-2027',
    event: 'RedStone Highland Games',
    venue: 'Sandtown Park',
    city: 'St. George',
    state: 'Utah',
    date: '2027-04-10',
    time: '9:00am – 6:00pm',
    upcoming: true,
    href: 'https://redstonehighlandgames.com/',
    address: '600 N Bluff St, St. George, UT 84770',
  },
  {
    id: 'soldotna-2027',
    event: 'Levitt AMP Soldotna Music Series',
    venue: 'Soldotna Creek Park',
    city: 'Soldotna',
    state: 'Alaska',
    date: '2027-06-23',
    time: '6:00pm – 9:00pm',
    upcoming: true,
    href: 'https://visionsoldotna.com/',
    address: '44790 Sterling Hwy, Soldotna, AK 99669',
  },
  {
    id: 'palmer-alehouse-2027',
    event: 'Palmer Alehouse',
    venue: 'Palmer Alehouse',
    city: 'Palmer',
    state: 'Alaska',
    date: '2027-06-25',
    time: 'TBD',
    upcoming: true,
    href: 'https://www.palmeralehouse.com/',
    address: '320 E Dahlia Ave, Palmer, AK 99645',
  },
  {
    id: 'alaska-26-2027',
    event: 'Alaska Scottish Highland Games',
    venue: 'Alaska State Fairgrounds',
    city: 'Palmer',
    state: 'Alaska',
    date: '2027-06-26',
    time: 'TBD',
    upcoming: true,
    href: 'https://www.alaskanscottish.org/ashg',
    address: '2075 Glenn Hwy, Palmer, AK 99645',
  },
  {
    id: 'alaska-27-2027',
    event: 'Alaska Scottish Highland Games',
    venue: 'Alaska State Fairgrounds',
    city: 'Palmer',
    state: 'Alaska',
    date: '2027-06-27',
    time: 'TBD',
    upcoming: true,
    href: 'https://www.alaskanscottish.org/ashg',
    address: '2075 Glenn Hwy, Palmer, AK 99645',
  },
  {
    id: 'park-silly-2027',
    event: 'Park Silly Sunday Market',
    venue: 'Historic Main Street',
    city: 'Park City',
    state: 'Utah',
    date: '2027-08-29',
    time: '3:00pm – 4:45pm',
    upcoming: true,
    href: 'https://parksillysundaymarket.com/',
    address: '9th and Main St, Park City, UT 84060',
  },
  {
    id: 'snowwiesn-2027',
    event: 'SnowWiesn Oktoberfest',
    venue: 'Snowbasin',
    city: 'Huntsville',
    state: 'Utah',
    date: '2027-09-25',
    time: '4:00pm – 6:00pm',
    upcoming: true,
    href: 'https://www.snowbasin.com/events/detail/snowwiesn',
    address: '3925 E Snowbasin Rd, Huntsville, UT 84317',
  },
  {
    id: 'wasatch-2026',
    event: 'Wasatch Music Festival',
    venue: 'Richard Erickson Ranch',
    city: 'Wallsburg',
    state: 'Utah',
    date: '2026-07-17',
    time: '8:00pm',
    upcoming: false,
  },
  {
    id: 'july4-2026',
    event: '4th of July Concert',
    venue: 'Park City Park',
    city: 'Park City',
    state: 'Utah',
    date: '2026-07-04',
    time: '12:30pm',
    upcoming: false,
  },
  {
    id: 'cortez-2026',
    event: 'Cortez Celtic Festival',
    venue: 'Parque de Vida',
    city: 'Cortez',
    state: 'Colorado',
    date: '2026-06-27',
    time: 'TBD',
    upcoming: false,
  },
  {
    id: 'stpatricks-2026',
    event: "St. Patrick's Day Concert",
    venue: 'Piper Down',
    city: 'Salt Lake City',
    state: 'Utah',
    date: '2026-03-17',
    time: '6:00pm',
    upcoming: false,
  },
  ...pastShowArchive,
]

export type MediaItem = {
  id: string
  type: 'video' | 'photo' | 'music'
  title: string
  description: string
  youtubeId?: string
  image?: string
  year?: string
  face?: boolean
  featured?: boolean
  /** Logo overlays of existing shots — EPK featured only, not Media. */
  epkOnly?: boolean
}

/**
 * Press photos kept on the EPK. The rest of `epkPhotos` stay on Media.
 * Lineup headshots are separate and are not in this list.
 */
export const epkKeptPressIds = new Set([
  'epk-walking',
  'epk-barn',
  'epk-kilt-brick-group',
  'epk-fireplace',
  'epk-folk-jam-logo',
  'epk-kilt-mountain',
  'epk-walking-logo',
])

/** Press photos from https://swaggertheband.com/epk-files/ */
export const epkPhotos: MediaItem[] = [
  {
    id: 'epk-kilt-brick-group',
    type: 'photo',
    title: 'Kilts — Brick Wall',
    description: 'Official press photo',
    image: 'epk/kilt-brick-group.jpg',
    featured: true,
  },
  {
    id: 'epk-kilt-brick-lineup',
    type: 'photo',
    title: 'Kilts — Brick Lineup',
    description: 'Official press photo',
    image: 'epk/kilt-brick-lineup.jpg',
    featured: true,
  },
  {
    id: 'epk-kilt-marquee',
    type: 'photo',
    title: 'Kilts — Marquee',
    description: 'Official press photo',
    image: 'epk/kilt-marquee.jpg',
    featured: true,
  },
  {
    id: 'epk-casual',
    type: 'photo',
    title: 'Band Portrait — Casual',
    description: 'Official press photo',
    image: 'epk/band-portrait-casual.jpg',
    featured: true,
  },
  {
    id: 'epk-barn',
    type: 'photo',
    title: 'Band Portrait — Barn',
    description: 'Official press photo',
    image: 'epk/band-portrait-barn.jpg',
    featured: true,
  },
  {
    id: 'epk-kilt-walk-logo',
    type: 'photo',
    title: 'Kilts — Swagger',
    description: 'Official press photo',
    image: 'epk/kilt-walk-logo.jpg',
    featured: true,
  },
  {
    id: 'epk-kilt-walk-4',
    type: 'photo',
    title: 'Kilts — Meadow Walk',
    description: 'Official press photo',
    image: 'epk/kilt-walk-4.jpg',
    featured: true,
  },
  {
    id: 'epk-kilt-stone',
    type: 'photo',
    title: 'Kilts — Stone Wall',
    description: 'Official press photo',
    image: 'epk/kilt-stone.jpg',
  },
  {
    id: 'epk-kilt-meadow',
    type: 'photo',
    title: 'Kilts — Meadow',
    description: 'Official press photo',
    image: 'epk/kilt-meadow.jpg',
  },
  {
    id: 'epk-kilt-mountain',
    type: 'photo',
    title: 'Kilts — Mountain',
    description: 'Official press photo',
    image: 'epk/kilt-mountain.jpg',
  },
  {
    id: 'epk-kilt-walk-1',
    type: 'photo',
    title: 'Kilts — Walk',
    description: 'Official press photo',
    image: 'epk/kilt-walk-1.jpg',
  },
  {
    id: 'epk-kilt-walk-2',
    type: 'photo',
    title: 'Kilts — Stride',
    description: 'Official press photo',
    image: 'epk/kilt-walk-2.jpg',
  },
  {
    id: 'epk-kilt-walk-3',
    type: 'photo',
    title: 'Kilts — On the Move',
    description: 'Official press photo',
    image: 'epk/kilt-walk-3.jpg',
  },
  {
    id: 'epk-folk-jam-logo',
    type: 'photo',
    title: 'Band Portrait — Folk Jam Logo',
    description: 'Official press photo',
    image: 'epk/band-portrait-folk-jam-logo.jpg',
    epkOnly: true,
  },
  {
    id: 'epk-walking-logo',
    type: 'photo',
    title: 'Band Portrait — Celtic Rock',
    description: 'Official press photo',
    image: 'epk/band-portrait-walking-logo.jpg',
    epkOnly: true,
  },
  {
    id: 'epk-casual-six-logo',
    type: 'photo',
    title: 'Band Portrait — Six Piece Logo',
    description: 'Official press photo',
    image: 'epk/band-portrait-casual-six-logo.jpg',
    epkOnly: true,
  },
  {
    id: 'epk-heber',
    type: 'photo',
    title: 'Band Portrait — Heber City',
    description: 'Official press photo',
    image: 'epk/band-portrait-heber.jpg',
  },
  {
    id: 'epk-offset',
    type: 'photo',
    title: 'Band Portrait — Offset',
    description: 'Official press photo',
    image: 'epk/band-portrait-offset.jpg',
  },
  {
    id: 'epk-relaxing',
    type: 'photo',
    title: 'Band Portrait — Park Chairs',
    description: 'Official press photo',
    image: 'epk/band-portrait-relaxing.jpg',
  },
  {
    id: 'epk-folk-jam',
    type: 'photo',
    title: 'Band Portrait — Folk Jam',
    description: 'Official press photo',
    image: 'epk/band-portrait-folk-jam.jpg',
  },
  {
    id: 'epk-sitting',
    type: 'photo',
    title: 'Band Portrait — Lawn Chairs',
    description: 'Official press photo',
    image: 'epk/band-portrait-sitting.jpg',
  },
  {
    id: 'epk-serious',
    type: 'photo',
    title: 'Band Portrait — Barn Wall',
    description: 'Official press photo',
    image: 'epk/band-portrait-serious.jpg',
  },
  {
    id: 'epk-casual-six',
    type: 'photo',
    title: 'Band Portrait — Six Piece Casual',
    description: 'Official press photo',
    image: 'epk/band-portrait-casual-six.jpg',
  },
  {
    id: 'epk-smiling',
    type: 'photo',
    title: 'Band Portrait — Six Piece',
    description: 'Official press photo',
    image: 'epk/band-portrait-smiling.jpg',
  },
  {
    id: 'epk-brewery',
    type: 'photo',
    title: 'Band Portrait — Heber Valley Brewing',
    description: 'Official press photo',
    image: 'epk/band-portrait-brewery.jpg',
  },
  {
    id: 'epk-walk',
    type: 'photo',
    title: 'Band Portrait — Heber Walk',
    description: 'Official press photo',
    image: 'epk/band-portrait-walk.jpg',
  },
  {
    id: 'epk-walking',
    type: 'photo',
    title: 'Band Portrait — Main Street',
    description: 'Official press photo',
    image: 'epk/band-portrait-walking.jpg',
  },
  {
    id: 'epk-seven',
    type: 'photo',
    title: 'Band Portrait — Seven Piece',
    description: 'Official press photo',
    image: 'epk/band-portrait-seven.jpg',
  },
  {
    id: 'epk-slainte',
    type: 'photo',
    title: "Sláinte",
    description: 'Official press photo',
    image: 'epk/band-portrait-slainte.jpg',
  },
  {
    id: 'epk-slainte-toast',
    type: 'photo',
    title: "Sláinte — Toast",
    description: 'Official press photo',
    image: 'epk/band-portrait-slainte-toast.jpg',
  },
  {
    id: 'epk-fireplace',
    type: 'photo',
    title: 'Band Portrait — Fireplace',
    description: 'Official press photo',
    image: 'epk/band-portrait-fireplace.png',
  },
  {
    id: 'epk-4',
    type: 'photo',
    title: 'Band Portrait — Hearth',
    description: 'Official press photo',
    image: 'epk/epk-4.png',
  },
  {
    id: 'epk-1',
    type: 'photo',
    title: 'Band Portrait',
    description: 'Official press photo',
    image: 'epk/epk-1.jpg',
  },
  {
    id: 'epk-2',
    type: 'photo',
    title: 'Stage Ready',
    description: 'Official press photo',
    image: 'epk/epk-2.jpg',
  },
  {
    id: 'epk-3',
    type: 'photo',
    title: 'Live Energy',
    description: 'Official press photo',
    image: 'epk/epk-3.jpg',
  },
  {
    id: 'epk-rick',
    type: 'photo',
    title: 'Rick Butler',
    description: 'Manager, Lead Vocals, Guitar, Mandolin & Banjo',
    image: 'epk/rick-butler.jpg',
    face: true,
  },
  {
    id: 'epk-dennis',
    type: 'photo',
    title: 'Dennis Harrington',
    description: 'Fiddle & Vocals',
    image: 'epk/dennis-harrington.jpg',
    face: true,
  },
  {
    id: 'epk-trip',
    type: 'photo',
    title: 'Trip Marshall',
    description: 'Lead Guitar & Mandolin',
    image: 'epk/trip-marshall.jpg',
    face: true,
  },
  {
    id: 'epk-manny',
    type: 'photo',
    title: 'Manny Slack',
    description: 'Bass & Vocals',
    image: 'epk/manny-slack.jpg',
    face: true,
  },
  {
    id: 'epk-mike',
    type: 'photo',
    title: 'Mike Bailey',
    description: 'Drums',
    image: 'epk/mike-bailey.jpg',
    face: true,
  },
  {
    id: 'epk-eric',
    type: 'photo',
    title: 'Eric Slaymaker',
    description: 'Vocals, Tin Whistle & Mandolin',
    image: 'epk/eric-slaymaker.jpg',
    face: true,
  },
]

/** Brand / logo assets that say Swagger — for EPK downloads & press use */
export const epkLogos = [
  {
    id: 'mark-v3',
    title: 'Swagger Wordmark',
    description: 'Primary logo with Celtic knotwork',
    image: 'swagger-mark-crest-v3.png',
  },
  {
    id: 'crest',
    title: 'Swagger Crest',
    description: 'Standalone crest mark',
    image: 'swagger-crest.png',
  },
  {
    id: 'cross',
    title: 'Swagger Celtic Cross',
    description: 'Cross mark used in navigation',
    image: 'swagger-cross.png',
  },
] as const

export type StageInput = {
  ch: number
  source: string
  micDi: string
  stand: string
  notes: string
}

export type StagePlot = {
  id: string
  title: string
  pieces: string
  description: string
  file: string
  notes: string[]
  inputs: StageInput[]
}

/** Stage plots + input lists derived from Swagger Stage Plot PDFs */
export const stagePlots: StagePlot[] = [
  {
    id: 'plot-5',
    title: 'Stage Plot 5',
    pieces: '5-piece',
    description: 'Rick, Dennis, Trip, Manny & Mike',
    file: 'epk/swagger-stage-plot-5.pdf',
    notes: [
      'Drums: Kick, Snare, 2 rack toms, 1 floor tom, hi-hats, ride & 5 cymbals',
      'Mike IEM via Mackie 5 — needs one male XLR input',
      'Contact: Rick Butler · (801) 550-1140 · texasrick63@msn.com',
    ],
    inputs: [
      { ch: 1, source: 'Kick', micDi: 'Mic', stand: 'Short', notes: 'Mike — drums' },
      { ch: 2, source: 'Snare', micDi: 'Mic', stand: 'Short', notes: '' },
      { ch: 3, source: 'Rack Tom 1', micDi: 'Mic', stand: 'Clip / short', notes: '' },
      { ch: 4, source: 'Rack Tom 2', micDi: 'Mic', stand: 'Clip / short', notes: '' },
      { ch: 5, source: 'Floor Tom', micDi: 'Mic', stand: 'Short', notes: '' },
      { ch: 6, source: 'Hi-Hat', micDi: 'Mic', stand: 'Short boom', notes: '' },
      { ch: 7, source: 'Ride / OH', micDi: 'Mic', stand: 'Boom', notes: 'Covers ride & cymbals' },
      { ch: 8, source: 'Overhead', micDi: 'Mic', stand: 'Boom', notes: '5 cymbals' },
      { ch: 9, source: 'Bass Amp', micDi: 'Mic / DI', stand: 'Short', notes: 'Manny' },
      { ch: 10, source: 'Bass Vocal', micDi: 'Mic', stand: 'Straight', notes: 'Manny — 2 XLR total' },
      { ch: 11, source: 'Lead Guitar Amp', micDi: 'Mic', stand: 'Short', notes: 'Trip' },
      { ch: 12, source: 'Banjo', micDi: 'DI / Mic', stand: '—', notes: 'Trip — 2 XLR total' },
      { ch: 13, source: 'Acoustic Guitar', micDi: 'DI', stand: '—', notes: 'Rick' },
      { ch: 14, source: 'Mandolin', micDi: 'DI', stand: '—', notes: 'Rick' },
      { ch: 15, source: 'Lead Vocal', micDi: 'Mic', stand: 'Straight', notes: 'Rick — 3 XLR total' },
      { ch: 16, source: 'Fiddle', micDi: 'DI / Mic', stand: '—', notes: 'Dennis' },
      { ch: 17, source: 'Fiddle Vocal', micDi: 'Mic', stand: 'Straight', notes: 'Dennis — 2 XLR total' },
      { ch: 18, source: 'Drum IEM Return', micDi: 'Male XLR', stand: '—', notes: 'To Mike Mackie 5' },
    ],
  },
  {
    id: 'plot-6',
    title: 'Stage Plot 6',
    pieces: '6-piece',
    description: 'Adds Eric — Mandolin 2 & vocals',
    file: 'epk/swagger-stage-plot-6.pdf',
    notes: [
      'Drums: Kick, Snare, 2 rack toms, 1 floor tom, hi-hats, ride & 5 cymbals',
      'Mike IEM via Mackie 5 — needs one male XLR input',
      'Contact: Rick Butler · (801) 550-1140 · texasrick63@msn.com',
    ],
    inputs: [
      { ch: 1, source: 'Kick', micDi: 'Mic', stand: 'Short', notes: 'Mike — drums' },
      { ch: 2, source: 'Snare', micDi: 'Mic', stand: 'Short', notes: '' },
      { ch: 3, source: 'Rack Tom 1', micDi: 'Mic', stand: 'Clip / short', notes: '' },
      { ch: 4, source: 'Rack Tom 2', micDi: 'Mic', stand: 'Clip / short', notes: '' },
      { ch: 5, source: 'Floor Tom', micDi: 'Mic', stand: 'Short', notes: '' },
      { ch: 6, source: 'Hi-Hat', micDi: 'Mic', stand: 'Short boom', notes: '' },
      { ch: 7, source: 'Ride / OH', micDi: 'Mic', stand: 'Boom', notes: 'Covers ride & cymbals' },
      { ch: 8, source: 'Overhead', micDi: 'Mic', stand: 'Boom', notes: '5 cymbals' },
      { ch: 9, source: 'Bass Amp', micDi: 'Mic / DI', stand: 'Short', notes: 'Manny' },
      { ch: 10, source: 'Bass Vocal', micDi: 'Mic', stand: 'Straight', notes: 'Manny — 2 XLR total' },
      { ch: 11, source: 'Lead Guitar Amp', micDi: 'Mic', stand: 'Short', notes: 'Trip' },
      { ch: 12, source: 'Banjo', micDi: 'DI / Mic', stand: '—', notes: 'Trip — 2 XLR total' },
      { ch: 13, source: 'Guitar / Mandolin 1', micDi: 'DI / Mic', stand: '—', notes: 'Rick' },
      { ch: 14, source: 'Mandolin 1', micDi: 'DI', stand: '—', notes: 'Rick' },
      { ch: 15, source: 'Lead Vocal', micDi: 'Mic', stand: 'Straight', notes: 'Rick — 3 XLR total' },
      { ch: 16, source: 'Fiddle', micDi: 'DI / Mic', stand: '—', notes: 'Dennis' },
      { ch: 17, source: 'Fiddle Vocal', micDi: 'Mic', stand: 'Straight', notes: 'Dennis — 2 XLR total' },
      { ch: 18, source: 'Mandolin 2', micDi: 'DI', stand: '—', notes: 'Eric' },
      { ch: 19, source: 'Mandolin Vocal', micDi: 'Mic', stand: 'Straight', notes: 'Eric — 2 XLR total' },
      { ch: 20, source: 'Drum IEM Return', micDi: 'Male XLR', stand: '—', notes: 'To Mike Mackie 5' },
    ],
  },
  {
    id: 'plot-7',
    title: 'Stage Plot 7',
    pieces: '7-piece',
    description: 'Adds Brian — Mandolin 3',
    file: 'epk/swagger-stage-plot-7.pdf',
    notes: [
      'Drums: Kick, Snare, 2 rack toms, 1 floor tom, hi-hats, ride & 5 cymbals',
      'Mike IEM via Mackie 5 — needs one male XLR input',
      'Contact: Rick Butler · (801) 550-1140 · texasrick63@msn.com',
    ],
    inputs: [
      { ch: 1, source: 'Kick', micDi: 'Mic', stand: 'Short', notes: 'Mike — drums' },
      { ch: 2, source: 'Snare', micDi: 'Mic', stand: 'Short', notes: '' },
      { ch: 3, source: 'Rack Tom 1', micDi: 'Mic', stand: 'Clip / short', notes: '' },
      { ch: 4, source: 'Rack Tom 2', micDi: 'Mic', stand: 'Clip / short', notes: '' },
      { ch: 5, source: 'Floor Tom', micDi: 'Mic', stand: 'Short', notes: '' },
      { ch: 6, source: 'Hi-Hat', micDi: 'Mic', stand: 'Short boom', notes: '' },
      { ch: 7, source: 'Ride / OH', micDi: 'Mic', stand: 'Boom', notes: 'Covers ride & cymbals' },
      { ch: 8, source: 'Overhead', micDi: 'Mic', stand: 'Boom', notes: '5 cymbals' },
      { ch: 9, source: 'Bass Amp', micDi: 'Mic / DI', stand: 'Short', notes: 'Manny' },
      { ch: 10, source: 'Bass Vocal', micDi: 'Mic', stand: 'Straight', notes: 'Manny — 2 XLR total' },
      { ch: 11, source: 'Lead Guitar Amp', micDi: 'Mic', stand: 'Short', notes: 'Trip' },
      { ch: 12, source: 'Banjo', micDi: 'DI / Mic', stand: '—', notes: 'Trip — 2 XLR total' },
      { ch: 13, source: 'Guitar / Mandolin 1', micDi: 'DI / Mic', stand: '—', notes: 'Rick' },
      { ch: 14, source: 'Mandolin 1', micDi: 'DI', stand: '—', notes: 'Rick' },
      { ch: 15, source: 'Lead Vocal', micDi: 'Mic', stand: 'Straight', notes: 'Rick — 3 XLR total' },
      { ch: 16, source: 'Fiddle', micDi: 'DI / Mic', stand: '—', notes: 'Dennis' },
      { ch: 17, source: 'Fiddle Vocal', micDi: 'Mic', stand: 'Straight', notes: 'Dennis — 2 XLR total' },
      { ch: 18, source: 'Mandolin 2', micDi: 'DI', stand: '—', notes: 'Eric' },
      { ch: 19, source: 'Mandolin Vocal', micDi: 'Mic', stand: 'Straight', notes: 'Eric — 2 XLR total' },
      { ch: 20, source: 'Mandolin 3', micDi: 'DI', stand: '—', notes: 'Brian — 1 XLR' },
      { ch: 21, source: 'Drum IEM Return', micDi: 'Male XLR', stand: '—', notes: 'To Mike Mackie 5' },
    ],
  },
]

/** Drum-only plot — same kit for every lineup. */
export const drumSetup: StagePlot = {
  id: 'drums',
  title: 'Drum Setup',
  pieces: 'Mike Bailey',
  description: 'Traditional right-hand kit — stage plot & input list',
  file: 'epk/swagger-drum-setup.pdf',
  notes: [
    'Traditional right-hand setup. Drummer’s left / right as shown on the PDF.',
    'Cymbals: Crash 1 left of Tom 1 · Trash crash above Tom 2 / ride · Crash 2 right of floor tom.',
    'IEMs — one male XLR into Mike’s Mackie Mix 5.',
  ],
  inputs: [
    { ch: 1, source: 'Kick 22"', micDi: 'Mic', stand: 'Short', notes: 'Mike — drums' },
    { ch: 2, source: 'Snare 14"', micDi: 'Mic', stand: 'Short', notes: '' },
    { ch: 3, source: 'Rack Tom 1 — 10"', micDi: 'Mic', stand: 'Clip / short', notes: '' },
    { ch: 4, source: 'Rack Tom 2 — 12"', micDi: 'Mic', stand: 'Clip / short', notes: '' },
    { ch: 5, source: 'Floor Tom 14"', micDi: 'Mic', stand: 'Short', notes: '' },
    { ch: 6, source: 'Hi-Hat', micDi: 'Mic', stand: 'Short boom', notes: 'Left of snare' },
    { ch: 7, source: 'Ride', micDi: 'Mic', stand: 'Boom', notes: 'Right of Tom 2' },
    { ch: 8, source: 'Overheads', micDi: 'Mic', stand: 'Boom', notes: 'Crash 1, trash crash, Crash 2' },
    { ch: 9, source: 'Drum IEM Return', micDi: 'Male XLR', stand: '—', notes: 'Into Mackie Mix 5' },
  ],
}

/** Live performance photos for the Media gallery */
export const livePhotos: MediaItem[] = [
  {
    id: 'live-01',
    type: 'photo',
    title: 'Live on Stage',
    description: 'Live performance photo',
    image: 'media/live-01.png',
  },
  {
    id: 'live-02',
    type: 'photo',
    title: 'Live on Stage',
    description: 'Live performance photo',
    image: 'media/live-02.png',
  },
  {
    id: 'live-03',
    type: 'photo',
    title: 'Live on Stage',
    description: 'Live performance photo',
    image: 'media/live-03.png',
  },
  {
    id: 'live-04',
    type: 'photo',
    title: 'Live on Stage',
    description: 'Live performance photo',
    image: 'media/live-04.png',
  },
  {
    id: 'live-05',
    type: 'photo',
    title: 'Brewery Arts Center',
    description: 'Live performance photo',
    image: 'media/live-05.png',
  },
  {
    id: 'live-06',
    type: 'photo',
    title: 'Fiddle & Guitar',
    description: 'Live performance photo',
    image: 'media/live-06.png',
  },
  {
    id: 'live-07',
    type: 'photo',
    title: 'On Stage Duo',
    description: 'Live performance photo',
    image: 'media/live-07.png',
  },
  {
    id: 'live-08',
    type: 'photo',
    title: 'Full Band Live',
    description: 'Live performance photo',
    image: 'media/live-08.png',
  },
  {
    id: 'live-09',
    type: 'photo',
    title: 'Purple Stage Lights',
    description: 'Live performance photo',
    image: 'media/live-09.png',
  },
  {
    id: 'live-10',
    type: 'photo',
    title: 'Live Under Blue Lights',
    description: 'Live performance photo',
    image: 'media/live-10.png',
  },
  {
    id: 'live-11',
    type: 'photo',
    title: 'Banjo & Fiddle',
    description: 'Live performance photo',
    image: 'media/live-11.png',
  },
  {
    id: 'live-12',
    type: 'photo',
    title: 'Fiddle & Bass',
    description: 'Live performance photo',
    image: 'media/live-12.png',
  },
  {
    id: 'live-13',
    type: 'photo',
    title: 'Whistle & Strings',
    description: 'Live performance photo',
    image: 'media/live-13.png',
  },
  {
    id: 'live-14',
    type: 'photo',
    title: 'Lead Vocals',
    description: 'Live performance photo',
    image: 'media/live-14.png',
  },
  {
    id: 'live-15',
    type: 'photo',
    title: 'Full Band Live',
    description: 'Live performance photo',
    image: 'media/live-15.png',
  },
  {
    id: 'live-16',
    type: 'photo',
    title: 'Mandolin & Guitar',
    description: 'Live performance photo',
    image: 'media/live-16.png',
  },
  {
    id: 'live-17',
    type: 'photo',
    title: 'Guitar Duo',
    description: 'Live performance photo',
    image: 'media/live-17.png',
  },
  {
    id: 'live-18',
    type: 'photo',
    title: 'Deer Valley 2014',
    description: 'Outdoor festival performance',
    image: 'media/live-18.png',
    year: '2014',
  },
  {
    id: 'live-19',
    type: 'photo',
    title: 'Street Festival',
    description: 'Live performance photo',
    image: 'media/live-19.png',
  },
  {
    id: 'live-20',
    type: 'photo',
    title: 'The Depot 2013',
    description: 'Live performance photo',
    image: 'media/live-20.png',
    year: '2013',
  },
]

/** Videos from https://www.youtube.com/@SwaggerTheBand */
export const mediaItems: MediaItem[] = [
  ...epkPhotos.filter((photo) => !photo.epkOnly),
  ...livePhotos,
  {
    id: '4Wi3yPjNMbc',
    type: 'video',
    title: "Morrison's Jig — Live",
    description: 'Live in Bozeman, Montana · Summer 2023',
    youtubeId: '4Wi3yPjNMbc',
    year: '2023',
  },
  {
    id: 'BBxbUU0Ui88',
    type: 'video',
    title: 'Bodhran Reel',
    description: 'A reel passed down through generations — with a kick for the dancers.',
    youtubeId: 'BBxbUU0Ui88',
    year: '2017',
  },
  {
    id: 'K7Xb96TnAz0',
    type: 'video',
    title: 'Moonshiner',
    description: 'Originally a waltz — given a Hazard County backwoods twist.',
    youtubeId: 'K7Xb96TnAz0',
    year: '2017',
  },
  {
    id: 'Xz3NpGktfc4',
    type: 'video',
    title: 'Americaland',
    description: 'Irish rock from the Western US.',
    youtubeId: 'Xz3NpGktfc4',
    year: '2017',
  },
  {
    id: 'KiTtR-ytr04',
    type: 'video',
    title: 'Bodie McGee',
    description: 'Irish rock from the Western US.',
    youtubeId: 'KiTtR-ytr04',
    year: '2017',
  },
  {
    id: '5dynW18TBDM',
    type: 'video',
    title: 'Galway Girl',
    description: 'Irish rock from the Western US.',
    youtubeId: '5dynW18TBDM',
    year: '2017',
  },
  {
    id: 'U5_uF97dK8s',
    type: 'video',
    title: 'Kesh Jig',
    description: 'Irish rock from the Western US.',
    youtubeId: 'U5_uF97dK8s',
    year: '2017',
  },
  {
    id: 'LTZGmeRHnuQ',
    type: 'video',
    title: 'Mary Mac',
    description: 'Irish rock from the Western US.',
    youtubeId: 'LTZGmeRHnuQ',
    year: '2017',
  },
  {
    id: 'CuLVKqk1xWQ',
    type: 'video',
    title: 'Piper Down',
    description: 'The song that lit the match at Salt Lake City’s Piper Down.',
    youtubeId: 'CuLVKqk1xWQ',
    year: '2017',
  },
  {
    id: '3YN4kfas5ms',
    type: 'video',
    title: 'Raggle Taggle',
    description: 'Irish rock from the Western US.',
    youtubeId: '3YN4kfas5ms',
    year: '2017',
  },
  {
    id: 'BeDm98fbst4',
    type: 'video',
    title: "Morrison's Jig",
    description: 'Irish rock from the Western US.',
    youtubeId: 'BeDm98fbst4',
    year: '2015',
  },
  {
    id: 'o2Ss1P0o71U',
    type: 'video',
    title: "Mrs Myrtle's Daughter",
    description: 'Music video · Copyright 2010',
    youtubeId: 'o2Ss1P0o71U',
    year: '2011',
  },
  {
    id: 'YPAPdKObol0',
    type: 'video',
    title: "Paddy's in America",
    description: 'Live at The Depot, Salt Lake City — opening for The Young Dubliners.',
    youtubeId: 'YPAPdKObol0',
    year: '2011',
  },
  {
    id: 'EgmyGZJvVsI',
    type: 'video',
    title: 'Tito',
    description: 'Live at The Depot, Salt Lake City — opening for The Young Dubliners.',
    youtubeId: 'EgmyGZJvVsI',
    year: '2011',
  },
  {
    id: 'Q3KP2z3uTd8',
    type: 'video',
    title: "Myrtle's Daughter — Live",
    description: 'Live at The Depot, Salt Lake City.',
    youtubeId: 'Q3KP2z3uTd8',
    year: '2011',
  },
]

export function formatShowDate(iso: string) {
  const date = new Date(`${iso}T12:00:00`)
  return date.toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  })
}

function localTodayIso() {
  const now = new Date()
  const month = String(now.getMonth() + 1).padStart(2, '0')
  const day = String(now.getDate()).padStart(2, '0')
  return `${now.getFullYear()}-${month}-${day}`
}

export function upcomingShows() {
  const today = localTodayIso()
  return [...shows]
    .filter((s) => s.upcoming && s.date >= today)
    .sort((a, b) => a.date.localeCompare(b.date))
}

export function showMapQuery(show: Show) {
  return encodeURIComponent(
    show.address || `${show.venue}, ${show.city}, ${show.state}`,
  )
}

export function showMapEmbedSrc(show: Show) {
  return `https://maps.google.com/maps?hl=en&q=${showMapQuery(show)}&z=15&output=embed`
}

export function showDirectionsHref(show: Show) {
  return `https://www.google.com/maps/dir/?api=1&destination=${showMapQuery(show)}`
}

export function pastShows() {
  const today = localTodayIso()
  return [...shows]
    .filter((s) => !s.upcoming || s.date < today)
    .sort((a, b) => b.date.localeCompare(a.date))
}
