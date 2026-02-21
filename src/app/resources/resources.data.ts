export type ResourceLink = { label: string; href: string };
export type ResourceSection = { title: string; links: ResourceLink[] };

export const RESOURCES: readonly ResourceSection[] = [
  {
    title: 'Production Companies',
    links: [
      { label: 'Relentless Beats', href: 'https://relentlessbeats.com/events/' },
      { label: 'Insomniac Events', href: 'https://www.insomniac.com/events/' },
      { label: 'The Desert Runners (FB)', href: 'https://www.facebook.com/TheDesertRunners' },
      { label: 'The Desert Runners (IG)', href: 'https://www.instagram.com/desertrunnersofficial/' },
      { label: 'Terror Trade Events (IG)', href: 'https://www.instagram.com/terrortraderevents/' },
      { label: 'Dream State USA (IG)', href: 'https://www.instagram.com/dreamstateusa/' },
      { label: 'Techno Snobs AZ (IG)', href: 'https://www.instagram.com/technosnobsaz/' },
      { label: 'Psyko Steve (IG)', href: 'https://www.instagram.com/psykosteve/' },
      { label: 'Nite Call Presents (IG)', href: 'https://www.instagram.com/nitecallpresents/' },
      { label: 'Pale Rabbit Events (IG)', href: 'https://www.instagram.com/palerabbit.events/' },
      { label: 'Fraktured Phoenix (IG)', href: 'https://www.instagram.com/frakturedphoenix/' }
    ]
  },
  {
    title: 'Venues',
    links: [
      { label: 'Sunbar Tempe', href: 'https://www.sunbaraz.com/events' },
      { label: 'The Coven Phoenix (IG)', href: 'https://www.instagram.com/thecovenphoenix/' },
      { label: 'The Beast Lounge Tempe (IG)', href: 'https://www.instagram.com/thebeastloungetempe/' },
      { label: 'Linger Longer AZ (IG)', href: 'https://www.instagram.com/lingerlongeraz/' },
      { label: 'Phoenix Warehouse Project (IG)', href: 'https://www.instagram.com/phoenixwarehouseproject/' },
      { label: 'Club Contact (IG)', href: 'https://www.instagram.com/clubcontact_/' },
      { label: 'Club Contact (Website)', href: 'https://club-contact.com/events/' },
      { label: 'Valley Bar Phoenix (IG)', href: 'https://www.instagram.com/valleybarphx/' },
      { label: 'Rips Bar Phoenix (IG)', href: 'https://www.instagram.com/ripsbarphx/' },
      { label: "Gracie's Tax Bar (IG)", href: 'https://www.instagram.com/graciestaxbar/' },
      { label: 'Central Records (IG)', href: 'https://www.instagram.com/central.records/' },
      { label: 'Yucca Tap Room (IG)', href: 'https://www.instagram.com/yuccataproom/' },
      { label: 'The Nile Theater (Website)', href: 'https://www.theniletheater.com/shows' },
      { label: 'Crescent Phoenix (IG)', href: 'https://www.instagram.com/crescentphx/' },
      { label: 'Marquee Theatre AZ (Website)', href: 'https://www.marqueetheatreaz.com' },
      { label: 'The Van Buren Phoenix (Website)', href: 'https://www.thevanburenphx.com/shows' },
      { label: 'Walter Studios Phoenix (IG)', href: 'https://www.instagram.com/walterstudiosphx/' },
      { label: 'Walter Where?house (Website)', href: 'https://walterwherehouse.com/' },
      { label: '9th & Jackson Phoenix (Website)', href: 'https://9thandjacksonphx.com/' },
      { label: 'The Fillmore Phoenix (Website)', href: 'https://fillmorephx.com/' },
      { label: 'The Rosetta Room Phoenix (IG)', href: 'https://www.instagram.com/therosettaroom/' },
      { label: 'The Enclave Phoenix (IG)', href: 'https://www.instagram.com/the.official.enclave/' },
      { label: 'The Drop Phoenix (IG)', href: 'https://www.instagram.com/thedrop.phx/' },
      { label: 'Thems Phoenix (IG)', href: 'https://www.instagram.com/thems.phx/' },
      { label: 'Hi Score Club (IG)', href: 'https://www.instagram.com/hi_score_club/' },
      { label: 'The Rebel Phoenix (IG)', href: 'https://www.instagram.com/therebelphx/' },
      { label: 'Thunderbird Lounge Phoenix (IG)', href: 'https://www.instagram.com/thunderbirdloungephx/' },
      { label: 'The Royal Room Tucson (IG)', href: 'https://www.instagram.com/theroyalroomtucson/' },
      { label: 'Rialto Theatre (Website)', href: 'https://www.rialtotheatre.com/tm-venue/191-toole/' },
      { label: 'Club Congress (IG)', href: 'https://www.instagram.com/clubcongress/' },
      { label: 'Solar Culture (Website)', href: 'https://solarculture.org/schedule/index.php' },
      { label: 'The Hive Flagstaff (IG)', href: 'https://www.instagram.com/thehiveflg/' },
      { label: 'Club Gothica Las Vegas (IG)', href: 'https://www.instagram.com/clubgothica/' }
    ]
  },
  {
    title: 'DJs/Performers',
    links: [
      { label: 'Bella Luna Music (IG)', href: 'https://www.instagram.com/bellalunemusic/' },
      { label: 'Obzen Vanitas (IG)', href: 'https://www.instagram.com/obzenvanitas/' },
      { label: 'Apollynon (IG)', href: 'https://www.instagram.com/apollynon/' },
      { label: 'Ben Browning - The Emptied (IG)', href: 'https://www.instagram.com/theemptied/' },
      { label: 'D Void Beats (IG)', href: 'https://www.instagram.com/d_voidbeats/' },
      { label: 'Tammageddon (IG)', href: 'https://www.instagram.com/tammageddon/' },
      { label: 'Trip VVire (IG)', href: 'https://www.instagram.com/djtripvvire/' },
      { label: 'Nekomancer (IG)', href: 'https://www.instagram.com/djnekomancer/' },
      { label: 'Heretic (IG)', href: 'https://www.instagram.com/heretic_g/' },
      { label: 'MIJITO (IG)', href: 'https://www.instagram.com/mijito_dj/' },
      { label: 'Awfully Sinister (IG)', href: 'https://www.instagram.com/awfully_sinister/' },
      { label: 'Hexmaschine (IG)', href: 'https://www.instagram.com/hexmaschine/' },
      { label: '//SHE// (IG)', href: 'https://www.instagram.com/ucircumflex/' },
      { label: 'KITTY - Goth DJ (IG)', href: 'https://www.instagram.com/gothdj/' },
      { label: 'Beautiful John (IG)', href: 'https://www.instagram.com/djbeautifuljohn/' },
      { label: 'PHX MARQ (IG)', href: 'https://www.instagram.com/phxmarq/' },
      { label: 'D Syfer It (IG)', href: 'https://www.instagram.com/d_syfer_it/' },
      { label: 'Alice Valkyrie (IG)', href: 'https://www.instagram.com/alicevalkyrie/' },
      { label: 'May Winterhalt (IG)', href: 'https://www.instagram.com/maywinterhalt/' },
      { label: '0_sxter_0 (IG)', href: 'https://www.instagram.com/0_sxter_0/' },
      { label: 'Noble Nova (IG)', href: 'https://www.instagram.com/noblenova777/' },
      { label: 'Sidney Slaughter (IG)', href: 'https://www.instagram.com/sidney_slaughter/' },
      { label: 'Painproof Punks (IG)', href: 'https://www.instagram.com/painproofpunks/' },
      { label: 'Runaway Rusty (IG)', href: 'https://www.instagram.com/runaway_rusty/' },
      { label: 'Echo Echo Deathdoll (IG)', href: 'https://www.instagram.com/echoechodeathdoll/' }
    ]
  },
  {
    title: 'Recurring Events',
    links: [
      { label: 'Dark Velvet Phoenix (IG)', href: 'https://www.instagram.com/darkvelvet.phx/' },
      { label: 'Latino Pride Tucson (IG)', href: 'https://www.instagram.com/latino_pride_tucson/' },
      { label: 'Bats in the Attic Goth Nite (IG)', href: 'https://www.instagram.com/batsintheatticgothnite/' },
      { label: '6 Feet Under Phoenix (IG)', href: 'https://www.instagram.com/6feetunderphx/' },
      { label: 'Queer Goth Nite (IG)', href: 'https://www.instagram.com/queergothnite/' },
      { label: 'Possession Phoenix (IG)', href: 'https://www.instagram.com/possessionphx/' },
      { label: 'Dark Rave (IG)', href: 'https://www.instagram.com/dark____rave/' },
      { label: 'Milkshake Ball (IG)', href: 'https://www.instagram.com/milkshakeball/' },
      { label: 'Club Lumen AZ (IG)', href: 'https://www.instagram.com/clublumen.az/' },
      { label: 'Tekknoir (IG)', href: 'https://www.instagram.com/tekknoirofficial/' },
      { label: 'Sub Goth Radio (Twitch)', href: 'https://www.twitch.tv/subgothradio' },
      { label: 'Lesbian Goth Night (IG)', href: 'https://www.instagram.com/lesbiangothnight/' },
      { label: 'Gathering of the Ghouls (IG)', href: 'https://www.instagram.com/gatheringoftheghouls/' }
    ]
  },
  {
    title: 'Vendors',
    links: [
      { label: 'Bridt Ellyse Design (IG)', href: 'https://www.instagram.com/bridt.ellyse.design/' },
      { label: 'Eternal Noir Jewelry (IG)', href: 'https://www.instagram.com/stories/eternalnoirjewelry/' },
      { label: 'Rocket A Gogo (IG)', href: 'https://www.instagram.com/rocket_a_gogo/' },
      { label: 'Lipservice 1985 (IG)', href: 'https://www.instagram.com/lipservice1985/' },
      { label: 'NXOEED (IG)', href: 'https://www.instagram.com/nxoeed/' },
      { label: 'Terror Trader (IG)', href: 'https://www.instagram.com/terrortrader/' },
      { label: 'TripShipFashion', href: 'https://tripshipfashion.com/' }   
    ]
  },
  {
    title: 'Calendars',
    links: [
      { label: 'Desert Noise News (IG)', href: 'https://www.instagram.com/desertnoisenews/' },
      { label: 'Goth Events AZ (IG)', href: 'https://www.instagram.com/gotheventsaz/' },
      { label: 'Desert Goth Club (IG)', href: 'https://www.instagram.com/desertgothclub/' },
      { label: 'AZ Alt Events (IG)', href: 'https://www.instagram.com/azaltevents/' }
    ]
  },
  {
    title: 'Publications',
    links: [
      { label: 'Goth Events AZ (IG)', href: 'https://www.instagram.com/gotheventsaz/' },
      { label: 'ION Arizona (IG)', href: 'https://www.instagram.com/ion_arizona/' }
    ]
  }
] as const satisfies readonly ResourceSection[];