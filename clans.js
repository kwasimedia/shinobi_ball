const clans = [
  {
    "blurb": "A steady control clan. Strong at reading the field, guarding lanes and keeping teammates going, with one big stealth play.",
    "id": "kitabatake",
    "name": "Kitabatake",
    "skills": [
      [
        "Kita",
        "Compass sense: reveals the ball carrier"
      ],
      [
        "Seki",
        "Ward across a passing lane"
      ],
      [
        "Nagano",
        "Long dash that breaks the seal"
      ],
      [
        "Funakoshi",
        "Pass beyond sensing range"
      ],
      [
        "Ishida",
        "Heavy ground that slows opponents"
      ],
      [
        "Arai",
        "Refill a teammate's stamina"
      ],
      [
        "Yamauchi",
        "Melt into the terrain"
      ]
    ],
    "style": "Control"
  },
  {
    "blurb": "An aggressive, physical clan. Built around ambushes, heavy hits and a big finishing shot.",
    "id": "hirano",
    "name": "Hirano",
    "skills": [
      [
        "Kumagai",
        "Heavy shoulder charge"
      ],
      [
        "Nakagawa",
        "Pass that flows around cover"
      ],
      [
        "Akamatsu",
        "Red-pine sensing marker"
      ],
      [
        "Horiuchi",
        "Moat ring that staggers defenders"
      ],
      [
        "Fujisawa",
        "Wisteria haze blocks sensing"
      ],
      [
        "Mikami",
        "Rooftop drop that breaks the seal"
      ],
      [
        "Tamaki",
        "One perfectly steadied shot"
      ]
    ],
    "style": "Aggressive"
  },
  {
    "blurb": "A night trickster clan. Makes its own shadows, slips between them and wins with false passes and decoys.",
    "id": "toshima",
    "name": "Toshima",
    "skills": [
      [
        "Tsukishima",
        "Cast a pool of moonlit shadow"
      ],
      [
        "Natsume",
        "Heat-shimmer reveals hidden players"
      ],
      [
        "Iwata",
        "Stand like rock, immune to stagger"
      ],
      [
        "Ishiguro",
        "Step from shadow to shadow"
      ],
      [
        "Kawakami",
        "False pass that snaps back"
      ],
      [
        "Oda",
        "Decoy double with a fake ball"
      ],
      [
        "Mikawa",
        "Pass splits into three blurs"
      ]
    ],
    "style": "Night trickery"
  },
  {
    "blurb": "A guardian clan. Walls off lanes, shields teammates and holds the basket. Forgiving and straightforward.",
    "id": "akita",
    "name": "Akita",
    "skills": [
      [
        "Jinbo",
        "Ward a teammate from one shuriken"
      ],
      [
        "Ishiyama",
        "Raise a stone pillar"
      ],
      [
        "Chiba",
        "Leaf storm blocks sensing"
      ],
      [
        "Chinen",
        "Show likely passing lanes"
      ],
      [
        "Ukai",
        "Pull a loose ball in"
      ],
      [
        "Isobe",
        "Shockwave that breaks seals"
      ],
      [
        "Ishigami",
        "Immovable guardian at the basket"
      ]
    ],
    "style": "Guardian"
  },
  {
    "blurb": "A mobility clan. Leaps, wall-runs and tunnels across the village faster than anyone, and reaches spots no one else can.",
    "id": "kiryu",
    "name": "Kiryu",
    "skills": [
      [
        "Toriyama",
        "High leap and glide"
      ],
      [
        "Yokoyama",
        "Extended wall-run"
      ],
      [
        "Isogai",
        "Shell deflects shuriken"
      ],
      [
        "Yukawa",
        "Steam hides and saves stamina"
      ],
      [
        "Mizoguchi",
        "Trench that stumbles crossers"
      ],
      [
        "Tsutsui",
        "Drop into a well, rise at another"
      ],
      [
        "Onishi",
        "Stage-wide gust"
      ]
    ],
    "style": "Mobility"
  },
  {
    "blurb": "A teamwork clan. Links teammates, protects passing chains and finishes with team plays.",
    "id": "innoshima",
    "name": "Innoshima",
    "skills": [
      [
        "Asahi",
        "Flash that blinds and reveals"
      ],
      [
        "Shimamura",
        "Rally: slower stamina drain"
      ],
      [
        "Inagaki",
        "Rice-stalk fence"
      ],
      [
        "Hamasaki",
        "Sand kick that breaks the seal"
      ],
      [
        "Funabashi",
        "Linked passes cannot be intercepted"
      ],
      [
        "Muto",
        "Parry the next hit"
      ],
      [
        "Nakayama",
        "Alley-oop finish"
      ]
    ],
    "style": "Teamwork"
  },
  {
    "blurb": "A shrine-spirit clan. Sets paper wards and traps, marks and curses opponents, and cancels enemy magic.",
    "id": "tono",
    "name": "Tono",
    "skills": [
      [
        "Kusunoki",
        "Scent-mark an opponent"
      ],
      [
        "Torigoe",
        "Crow carries a lobbed pass"
      ],
      [
        "Kojima",
        "Sacred circle of safety"
      ],
      [
        "Miyashita",
        "Hidden paper ward trap"
      ],
      [
        "Hojo",
        "Cold wind wobbles shot arcs"
      ],
      [
        "Ito",
        "Purify enemy skill effects"
      ],
      [
        "Kamiya",
        "Silence opponent sensing"
      ]
    ],
    "style": "Shrine spirits"
  },
  {
    "blurb": "A sharpshooter clan. Scores from range, uses high ground and protects its shooters' arcs.",
    "id": "matsui",
    "name": "Matsui",
    "skills": [
      [
        "Hoshi",
        "Conjured star, costs mana"
      ],
      [
        "Tsuru",
        "Crane stance for the next shot"
      ],
      [
        "Kawabata",
        "Low skip pass"
      ],
      [
        "Mine",
        "Steady arcs from high ground"
      ],
      [
        "Takahara",
        "Sense every teammate"
      ],
      [
        "Sano",
        "Steady a teammate's next shot"
      ],
      [
        "Ohara",
        "Extreme-range shot"
      ]
    ],
    "style": "Sharpshooting"
  },
  {
    "blurb": "A weather clan. Bends rain, hail, wind, snow and moonlight to change the conditions of the match.",
    "id": "yuki",
    "name": "Yuki",
    "skills": [
      [
        "Shiratori",
        "Glide over water and ice"
      ],
      [
        "Minami",
        "South wind speeds dashes"
      ],
      [
        "Okabe",
        "Raise a snowdrift mound"
      ],
      [
        "Amamiya",
        "Rain slicks the ground"
      ],
      [
        "Ishizaki",
        "Hail staggers an area"
      ],
      [
        "Nijo",
        "Ghost copy of the last pass"
      ],
      [
        "Mochizuki",
        "Full-moon night"
      ]
    ],
    "style": "Weather"
  },
  {
    "blurb": "A smoke-and-ember clan. Applies fast pressure, ambushes ball carriers and hides its plays in smoke.",
    "id": "makino",
    "name": "Makino",
    "skills": [
      [
        "Kuroiwa",
        "Black smoke bomb"
      ],
      [
        "Aoba",
        "Leaf vanish and reappear ahead"
      ],
      [
        "Ogawa",
        "Pass even while staggered"
      ],
      [
        "Akabane",
        "Ember dash trail"
      ],
      [
        "Iwabuchi",
        "Ambush the next nearby carrier"
      ],
      [
        "Tsurumi",
        "Mark the ball carrier"
      ],
      [
        "Kinjo",
        "Fireworks around a basket"
      ]
    ],
    "style": "Smoke and embers"
  }
];
