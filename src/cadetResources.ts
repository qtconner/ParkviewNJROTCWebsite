export type ResourceSection = {
  title: string
  text?: string
  list?: string[]
  numbered?: boolean
  columns?: boolean
}

type Resource = {
  slug: string
  title: string
  description: string
  sections: ResourceSection[]
  note?: string
}

export const resourceGroups: { title: string; pages: Resource[] }[] = [
  {
    title: 'Study guides',
    pages: [
      {
        slug: 'phonetic-alphabet',
        title: 'Phonetic Alphabet',
        description: 'Practice the standard code words used to spell letters clearly over the radio or phone.',
        sections: [{ title: 'A to Z', columns: true, list: [
          'A — Alfa (AL-fah)', 'B — Bravo (BRAH-voh)', 'C — Charlie (CHAR-lee)', 'D — Delta (DELL-tah)',
          'E — Echo (ECK-oh)', 'F — Foxtrot (FOKS-trot)', 'G — Golf (GOLF)', 'H — Hotel (hoh-TEL)',
          'I — India (IN-dee-ah)', 'J — Juliett (JEW-lee-ETT)', 'K — Kilo (KEY-loh)', 'L — Lima (LEE-mah)',
          'M — Mike (MIKE)', 'N — November (no-VEM-ber)', 'O — Oscar (OSS-cah)', 'P — Papa (pah-PAH)',
          'Q — Quebec (keh-BECK)', 'R — Romeo (ROH-me-oh)', 'S — Sierra (see-AIR-ah)', 'T — Tango (TANG-go)',
          'U — Uniform (YOU-nee-form)', 'V — Victor (VIK-tah)', 'W — Whiskey (WIS-key)', 'X — X-ray (ECKS-ray)',
          'Y — Yankee (YANG-kee)', 'Z — Zulu (ZOO-loo)',
        ] }],
      },
      {
        slug: 'general-orders',
        title: 'General Orders',
        description: 'Review the eleven General Orders of a Sentry from the cadet study guide.',
        sections: [{ title: 'The eleven orders', numbered: true, list: [
          'To take charge of this post and all government property in view.',
          'To walk my post in a military manner, keeping always on the alert and observing everything that takes place within sight or hearing.',
          'To report all violations of orders I am instructed to enforce.',
          'To repeat all calls from posts more distant from the guardhouse than my own.',
          'To quit my post only when properly relieved.',
          'To receive, obey, and pass on to the sentinel who relieves me all orders from the Commanding Officer, Command Duty Officer, Officer of the Deck, and Officers and Petty Officers of the Watch.',
          'To talk to no one except in the line of duty.',
          'To give the alarm in case of fire or disorder.',
          'To call the corporal of the guard in any case not covered by instructions.',
          'To salute all officers and all colors and standards not cased.',
          'To be especially watchful at night and during the time for challenging, to challenge all persons on or near my post, and to allow no one to pass without proper authority.',
        ] }],
      },
      {
        slug: 'leadership-traits',
        title: 'JJ DID TIE BUCKLE',
        description: 'Use this mnemonic to recall the fourteen leadership traits.',
        sections: [{ title: 'Leadership traits', columns: true, list: [
          'J — Justice', 'J — Judgment', 'D — Dependability', 'I — Initiative', 'D — Decisiveness',
          'T — Tact', 'I — Integrity', 'E — Enthusiasm', 'B — Bearing', 'U — Unselfishness',
          'C — Courage', 'K — Knowledge', 'L — Loyalty', 'E — Endurance',
        ] }],
      },
      {
        slug: 'uniform-layout',
        title: 'Uniform Layout Measurements',
        description: 'A quick reference for placing items on a Navy Service Uniform (NSU) shirt.',
        note: 'Use the current NJROTC Cadet Field Manual and your instructor’s guidance for inspections.',
        sections: [
          { title: 'Name tag and ribbons', list: [
            'Male cadet NSU shirt: Center the name tag ¼ inch above the right breast pocket seam and ribbons ¼ inch above the left breast pocket seam.',
            'Female cadet NSU shirt: Place the name tag 6¼ inches down from the right shoulder seam and ribbons 6¼ inches down from the left shoulder seam, centered on the front seams.',
          ] },
          { title: 'Collar insignia, stars, and medals', list: [
            'J-bar: 1⅞ inches from the left collar tip; the center of the “O” bisects the collar angle.',
            'Rank insignia: 1⅞ inches from the right collar tip, centered to bisect the collar angle.',
            'Service/year stars: Center ¼ inch above the top row of ribbons.',
            'Medals: Place ¼ inch below the bottom row of ribbons.',
          ] },
          { title: 'Presentation check', text: 'Keep the shirt opening, belt buckle edge, and trouser fly in a straight line (the gig line). Use a ruler or inspection measurement card to check placement.' },
        ],
      },
    ],
  },
  {
    title: 'Creeds & traditions',
    pages: [
      {
        slug: 'sailors-creed',
        title: 'Sailor’s Creed',
        description: 'Read and practice the United States Navy Sailor’s Creed.',
        sections: [{ title: 'The creed', text: 'I am a United States Sailor.\nI will support and defend the Constitution of the United States of America and I will obey the orders of those appointed over me.\nI represent the fighting spirit of the Navy and those who have gone before me to defend freedom and democracy around the world.\nI proudly serve my country’s Navy combat team with Honor, Courage, and Commitment.\nI am committed to excellence and the fair treatment of all.' }],
      },
      {
        slug: 'cadet-creed',
        title: 'Cadet Creed',
        description: 'Read the Parkview cadet study guide version of the Navy Junior ROTC Cadet Creed.',
        sections: [{ title: 'The creed', text: 'I am a Navy Junior ROTC Cadet. I strive to promote patriotism and become an informed and responsible citizen.\nI respect those in positions of authority. I support those who have defended freedom and democracy around the world. I proudly embrace the Navy’s core values of Honor, Courage, and Commitment. I am committed to excellence and the fair treatment of all.' }],
      },
      {
        slug: 'anchors-aweigh',
        title: 'Anchors Aweigh',
        description: 'Learn about the Navy’s fight song and its role in Navy traditions.',
        sections: [
          { title: 'About the song', text: '“Anchors Aweigh” began as a Naval Academy football song in 1906. Its title describes the moment an anchor lifts from the seabed as a ship gets underway. It is widely associated with the U.S. Navy and is performed at ceremonies and other events.' },
          { title: 'Practice verse', text: 'Anchors Aweigh, my boys,\nAnchors Aweigh.\nFarewell to foreign shores,\nWe sail at break of day-ay-ay-ay.\nThrough our last night ashore,\nDrink to the foam,\nUntil we meet once more.\nHere’s wishing you a happy voyage home.' },
        ],
      },
      {
        slug: 'core-values',
        title: 'Core Values',
        description: 'Honor, Courage, and Commitment are the Navy’s core values.',
        sections: [
          { title: 'Honor', text: 'Act with honesty and integrity, and take responsibility for your actions.' },
          { title: 'Courage', text: 'Do what is right even when it is difficult or unpopular.' },
          { title: 'Commitment', text: 'Follow through on your responsibilities to your team, your unit, and your community.' },
        ],
      },
    ],
  },
  {
    title: 'Program & leadership',
    pages: [
      {
        slug: 'unit-chain-of-command',
        title: 'Unit Chain of Command',
        description: 'See how Parkview’s cadet leadership and departments are organized.',
        note: 'Cadet assignments can change. Confirm the current roster with an instructor.',
        sections: [
          { title: 'Top four', list: ['Commanding Officer (CO) — Cadet Forrest', 'Executive Officer (XO) — Cadet Brown', 'Command Master Chief (CMC) — Cadet Bailey', 'Operations Officer (OPS) — Cadet Smith'] },
          { title: 'Department heads', columns: true, list: ['Training — Cadet Glass', 'Administration — Cadet Brisco', 'First Lieutenant — Cadet Smith', 'Ordnance — Cadet Karriem', 'Public Affairs — Cadet Hillmen', 'Recruiting — Cadet Harris', 'Supply — Cadet Davis'] },
        ],
      },
      {
        slug: 'navy-chain-of-command',
        title: 'Navy Chain of Command',
        description: 'Review the national, Navy, and local roles covered in Parkview’s study guide.',
        note: 'Officeholders change. Ask an instructor which names to study for the current term.',
        sections: [
          { title: 'National & Navy leadership', list: ['Commander in Chief', 'Vice President of the United States', 'Secretary of Defense', 'Secretary of the Navy', 'Chief of Naval Operations', 'Commander, Naval Service Training Command'] },
          { title: 'NJROTC & Parkview', list: ['NJROTC Area Manager', 'Senior Naval Science Instructor — Command Master Chief McFadden', 'Naval Science Instructor — Petty Officer Rice'] },
        ],
      },
      {
        slug: 'about-njrotc',
        title: 'More About NJROTC',
        description: 'Learn what Navy Junior ROTC is and what students can expect at Parkview.',
        sections: [
          { title: 'What is NJROTC?', text: 'The Navy Junior Reserve Officers Training Corps is a high school program that teaches citizenship, leadership, and personal responsibility. At Parkview, Naval Science is an academic pathway. Students do not have to join the military after high school.' },
          { title: 'What cadets do', text: 'Cadets study topics such as naval history and leadership, take on unit responsibilities, and represent Parkview through ceremonies, competitions, and volunteer projects.' },
          { title: 'A brief history', text: 'Congress authorized Navy JROTC in 1964. The program brings classroom instruction and hands-on leadership opportunities together in accredited secondary schools.' },
        ],
      },
    ],
  },
]

export const cadetResources = resourceGroups.flatMap(group => group.pages)
export const resourceHref = (slug: string) => `#resources/${slug}`
