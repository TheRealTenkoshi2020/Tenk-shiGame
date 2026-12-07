// @ts-nocheck
export const chapters = ["The City That Watches", "Glass Above the Rust", "What the City Buried", "The Sanctum", "The Signal Beneath the Signal", "Beyond the Thirteenth Dawn"];
const baseLevels = [
  {
    "id": "L01",
    "chapter": 1,
    "title": "The City That Watches",
    "biome": "street",
    "mode": "route",
    "objective": "Reach the shuttered transit gate.",
    "description": "Rain gathers in oily puddles beneath rusted gantries and broken signals. A familiar maintenance street becomes unfamiliar when a hologram reflects a face it should not contain. Low awnings, utility bridges and the first patrol make a forgiving movement tutorial.",
    "story": "Establish Neo-Elysium before explaining it. Samira detects a signal; a brief family message grounds the danger in ordinary life.",
    "dialogue": [
      "Samira: That signal wasn’t meant for us.",
      "Tenkōshi: Then why did it answer?"
    ],
    "artBrief": "Low-angle derelict street; hydraulic pipes; cyan advertisements; dark teal skyline; warm apartment windows.",
    "audioBrief": "Rain, distant machinery, intermittent radio static.",
    "width": 3000,
    "height": 540,
    "spawn": [
      95,
      380
    ],
    "floor": [
      [
        0,
        440,
        950,
        100
      ],
      [
        1035,
        440,
        865,
        100
      ],
      [
        1985,
        440,
        1015,
        100
      ]
    ],
    "platforms": [
      [
        380,
        375,
        180,
        15
      ],
      [
        820,
        332,
        230,
        15
      ],
      [
        1260,
        375,
        180,
        15
      ],
      [
        1700,
        332,
        230,
        15
      ],
      [
        2140,
        375,
        180,
        15
      ]
    ],
    "hazards": [
      {
        "x": 1250,
        "w": 75,
        "kind": "steam",
        "phase": 0
      },
      {
        "x": 2400,
        "w": 70,
        "kind": "arc",
        "phase": 1
      }
    ],
    "enemies": [
      {
        "type": "drone",
        "x": 650,
        "y": 335
      },
      {
        "type": "enforcer",
        "x": 1430,
        "y": 400
      },
      {
        "type": "drone",
        "x": 2260,
        "y": 335
      }
    ],
    "checkpoint": 1550,
    "stations": [],
    "clue": {
      "x": 1720,
      "text": "Establish Neo-Elysium before explaining it. Samira detects a signal; a brief family message grounds the danger in ordinary life."
    },
    "exit": 2895,
    "palette": [
      "#071419",
      "#143039",
      "#23414a",
      "#55cbd1",
      "#25383d"
    ],
    "background": "assets/backgrounds/L01-far.svg",
    "midground": "assets/backgrounds/L01-mid.svg",
    "foreground": "assets/backgrounds/L01-fore.svg"
  },
  {
    "id": "L02",
    "chapter": 1,
    "title": "Rustline Crossing",
    "biome": "rail",
    "mode": "switch",
    "objective": "Activate two rail-control relays and cross the service line.",
    "description": "An elevated freight route cuts through old tenements. Narrow inspection ledges run above stopped transport cars; steam releases and patrol drones interrupt the rhythm. Two control relays restore access to the far gate.",
    "story": "A worker’s discarded shift log contrasts official prosperity with the lived city. Tenkōshi chooses to keep the evidence.",
    "dialogue": [
      "Samira: The maintenance records disagree with the broadcast.",
      "Tenkōshi: Keep a copy."
    ],
    "artBrief": "Parallel rail lines, orange inspection lamps, dangling cables, wet steel.",
    "audioBrief": "Rail resonance and rhythmic pneumatic releases.",
    "width": 3280,
    "height": 540,
    "spawn": [
      95,
      380
    ],
    "floor": [
      [
        0,
        440,
        1035,
        100
      ],
      [
        1132,
        440,
        823,
        100
      ],
      [
        2052,
        440,
        1228,
        100
      ]
    ],
    "platforms": [
      [
        415,
        370,
        180,
        15
      ],
      [
        911,
        328,
        230,
        15
      ],
      [
        1407,
        286,
        180,
        15
      ],
      [
        1903,
        370,
        230,
        15
      ],
      [
        2399,
        328,
        180,
        15
      ]
    ],
    "hazards": [
      {
        "x": 1300,
        "w": 75,
        "kind": "arc",
        "phase": 1
      },
      {
        "x": 2680,
        "w": 70,
        "kind": "arc",
        "phase": 1
      }
    ],
    "enemies": [
      {
        "type": "drone",
        "x": 650,
        "y": 335
      },
      {
        "type": "enforcer",
        "x": 1430,
        "y": 400
      },
      {
        "type": "drone",
        "x": 2260,
        "y": 335
      }
    ],
    "checkpoint": 1550,
    "stations": [
      {
        "x": 540,
        "label": "Relay A"
      },
      {
        "x": 2850,
        "label": "Relay B"
      }
    ],
    "clue": {
      "x": 1860,
      "text": "A worker’s discarded shift log contrasts official prosperity with the lived city. Tenkōshi chooses to keep the evidence."
    },
    "exit": 3175,
    "palette": [
      "#12191e",
      "#293039",
      "#43444c",
      "#eaa45e",
      "#404347"
    ],
    "background": "assets/backgrounds/L02-far.svg",
    "midground": "assets/backgrounds/L02-mid.svg",
    "foreground": "assets/backgrounds/L02-fore.svg"
  },
  {
    "id": "L03",
    "chapter": 1,
    "title": "Above the Blind Spots",
    "biome": "roof",
    "mode": "route",
    "objective": "Cross the rooftops and reach the lookout.",
    "description": "Fire escapes and rooftop machinery create a rising route through low cloud. Players learn to double jump over modest gaps and use elevated paths to avoid ground patrols. The city’s massive corporate towers become visible.",
    "story": "A brief quiet lookout establishes the scale of surveillance. An optional clue is a remembered drawing, not a revelation about the Sparks.",
    "dialogue": [
      "Tenkōshi: From here, it almost looks peaceful.",
      "Samira: Distance can conceal a great deal."
    ],
    "artBrief": "Rooftop vents, staggered buildings, distant searchlights, violet haze.",
    "audioBrief": "Wind against metal and restrained pulse.",
    "width": 3560,
    "height": 540,
    "spawn": [
      95,
      380
    ],
    "floor": [
      [
        0,
        440,
        1120,
        100
      ],
      [
        1229,
        440,
        781,
        100
      ],
      [
        2119,
        440,
        1441,
        100
      ]
    ],
    "platforms": [
      [
        450,
        370,
        180,
        15
      ],
      [
        1002,
        328,
        230,
        15
      ],
      [
        1554,
        286,
        180,
        15
      ],
      [
        2106,
        370,
        230,
        15
      ],
      [
        2658,
        328,
        180,
        15
      ]
    ],
    "hazards": [
      {
        "x": 1350,
        "w": 75,
        "kind": "steam",
        "phase": 2
      },
      {
        "x": 2960,
        "w": 70,
        "kind": "arc",
        "phase": 1
      }
    ],
    "enemies": [
      {
        "type": "drone",
        "x": 650,
        "y": 335
      },
      {
        "type": "enforcer",
        "x": 1430,
        "y": 335
      },
      {
        "type": "drone",
        "x": 2260,
        "y": 335
      }
    ],
    "checkpoint": 1550,
    "stations": [],
    "clue": {
      "x": 2000,
      "text": "A brief quiet lookout establishes the scale of surveillance. An optional clue is a remembered drawing, not a revelation about the Sparks."
    },
    "exit": 3455,
    "palette": [
      "#101224",
      "#252d47",
      "#3e455f",
      "#a4a4f0",
      "#424a56"
    ],
    "background": "assets/backgrounds/L03-far.svg",
    "midground": "assets/backgrounds/L03-mid.svg",
    "foreground": "assets/backgrounds/L03-fore.svg"
  },
  {
    "id": "L04",
    "chapter": 1,
    "title": "Checkpoint Nine",
    "biome": "checkpoint",
    "mode": "boss",
    "objective": "Disable the heavy security unit and leave the district.",
    "description": "A fortified transfer gate opens into a broad loading arena. A heavy security machine alternates telegraphed lunges with vulnerable recovery; the approach has a safe checkpoint. The player can practice guard and dodge before the encounter.",
    "story": "The patrol treats ordinary citizens as inventory. Tenkōshi crosses without declaring a rebellion or introducing an unconfirmed villain.",
    "dialogue": [
      "Samira: Wait for the recovery.",
      "Tenkōshi: I see it."
    ],
    "artBrief": "Armored barrier, amber warning stripes, loading cranes, floodlights.",
    "audioBrief": "Sparse percussion and hydraulic clanks.",
    "width": 3480,
    "height": 540,
    "spawn": [
      95,
      380
    ],
    "floor": [
      [
        0,
        440,
        3480,
        100
      ]
    ],
    "platforms": [
      [
        380,
        375,
        180,
        15
      ],
      [
        916,
        332,
        230,
        15
      ],
      [
        1452,
        375,
        180,
        15
      ],
      [
        1988,
        332,
        230,
        15
      ],
      [
        2524,
        375,
        180,
        15
      ]
    ],
    "hazards": [],
    "enemies": [
      {
        "type": "drone",
        "x": 650,
        "y": 335
      },
      {
        "type": "enforcer",
        "x": 1430,
        "y": 400
      },
      {
        "type": "heavy",
        "x": 2880,
        "y": 358
      }
    ],
    "checkpoint": 1550,
    "stations": [],
    "clue": {
      "x": 1850,
      "text": "The patrol treats ordinary citizens as inventory. Tenkōshi crosses without declaring a rebellion or introducing an unconfirmed villain."
    },
    "exit": 3375,
    "palette": [
      "#16191e",
      "#2f3137",
      "#4b5057",
      "#efb354",
      "#45494e"
    ],
    "background": "assets/backgrounds/L04-far.svg",
    "midground": "assets/backgrounds/L04-mid.svg",
    "foreground": "assets/backgrounds/L04-fore.svg"
  },
  {
    "id": "L05",
    "chapter": 2,
    "title": "Glass Above the Rust",
    "biome": "corporate",
    "mode": "route",
    "objective": "Reach the upper pedestrian concourse.",
    "description": "Polished steel and glass towers rise over older infrastructure. Clean pedestrian bridges and rigid security drones reveal a more affluent face of the same city. Elevated optional routes expose the contrast between public and restricted space.",
    "story": "Corporate slogans obscure the underlying reality. Samira notes differences between what is shown and what is measured.",
    "dialogue": [
      "Samira: The public map omits these floors.",
      "Tenkōshi: Of course it does."
    ],
    "artBrief": "Pale blue glass, broad plazas, geometric steel, immaculate sign panels.",
    "audioBrief": "Filtered lobby ambience and low synth.",
    "width": 3000,
    "height": 540,
    "spawn": [
      95,
      380
    ],
    "floor": [
      [
        0,
        440,
        1035,
        100
      ],
      [
        1120,
        440,
        780,
        100
      ],
      [
        1985,
        440,
        1015,
        100
      ]
    ],
    "platforms": [
      [
        415,
        370,
        180,
        15
      ],
      [
        855,
        328,
        230,
        15
      ],
      [
        1295,
        286,
        180,
        15
      ],
      [
        1735,
        370,
        230,
        15
      ],
      [
        2175,
        328,
        180,
        15
      ]
    ],
    "hazards": [
      {
        "x": 1300,
        "w": 75,
        "kind": "steam",
        "phase": 1
      },
      {
        "x": 2400,
        "w": 70,
        "kind": "arc",
        "phase": 1
      }
    ],
    "enemies": [
      {
        "type": "enforcer",
        "x": 650,
        "y": 400
      },
      {
        "type": "turret",
        "x": 1430,
        "y": 400
      },
      {
        "type": "drone",
        "x": 2260,
        "y": 335
      }
    ],
    "checkpoint": 1550,
    "stations": [],
    "clue": {
      "x": 1720,
      "text": "Corporate slogans obscure the underlying reality. Samira notes differences between what is shown and what is measured."
    },
    "exit": 2895,
    "palette": [
      "#111e2a",
      "#344e62",
      "#56758a",
      "#8cdbff",
      "#526b77"
    ],
    "background": "assets/backgrounds/L05-far.svg",
    "midground": "assets/backgrounds/L05-mid.svg",
    "foreground": "assets/backgrounds/L05-fore.svg"
  },
  {
    "id": "L06",
    "chapter": 2,
    "title": "The Weight of Compliance",
    "biome": "office",
    "mode": "switch",
    "objective": "Restore access through two authentication terminals.",
    "description": "A vertical records annex is threaded with scanning corridors, offices and public waiting areas. Short relay paths lead to accessible terminals while security devices punish rushing rather than careful observation.",
    "story": "An optional worker testimony shows why compliance is often survival, not allegiance. No faction identity is confirmed.",
    "dialogue": [
      "Tenkōshi: A signature shouldn’t decide who gets to breathe.",
      "Samira: Here, it decides who gets through a door."
    ],
    "artBrief": "Stacked offices, translucent partitions, fluorescent strips, red scanner lines.",
    "audioBrief": "Air filtration and printer-like ticks.",
    "width": 3280,
    "height": 540,
    "spawn": [
      95,
      380
    ],
    "floor": [
      [
        0,
        440,
        1120,
        100
      ],
      [
        1217,
        440,
        738,
        100
      ],
      [
        2052,
        440,
        1228,
        100
      ]
    ],
    "platforms": [
      [
        450,
        370,
        180,
        15
      ],
      [
        946,
        328,
        230,
        15
      ],
      [
        1442,
        286,
        180,
        15
      ],
      [
        1938,
        370,
        230,
        15
      ],
      [
        2434,
        328,
        180,
        15
      ]
    ],
    "hazards": [
      {
        "x": 1350,
        "w": 75,
        "kind": "arc",
        "phase": 2
      },
      {
        "x": 2680,
        "w": 70,
        "kind": "arc",
        "phase": 1
      }
    ],
    "enemies": [
      {
        "type": "turret",
        "x": 650,
        "y": 400
      },
      {
        "type": "drone",
        "x": 1430,
        "y": 335
      },
      {
        "type": "enforcer",
        "x": 2260,
        "y": 400
      }
    ],
    "checkpoint": 1550,
    "stations": [
      {
        "x": 540,
        "label": "Relay A"
      },
      {
        "x": 2850,
        "label": "Relay B"
      }
    ],
    "clue": {
      "x": 1860,
      "text": "An optional worker testimony shows why compliance is often survival, not allegiance. No faction identity is confirmed."
    },
    "exit": 3175,
    "palette": [
      "#18202b",
      "#384350",
      "#5b6470",
      "#e9a389",
      "#606b77"
    ],
    "background": "assets/backgrounds/L06-far.svg",
    "midground": "assets/backgrounds/L06-mid.svg",
    "foreground": "assets/backgrounds/L06-fore.svg"
  },
  {
    "id": "L07",
    "chapter": 2,
    "title": "A Place Between Floors",
    "biome": "atrium",
    "mode": "safe",
    "objective": "Visit the observation point and speak with Himebiari.",
    "description": "A deserted atrium offers a rare pause. Walk through a suspended garden and public seating beneath artificial daylight; no hostiles or hazardous gaps. A communication terminal holds an optional longer conversation.",
    "story": "Himebiari asks what Tenkōshi has found. He does not conceal the danger; she makes her own assessment and asks him to bring evidence, not promises.",
    "dialogue": [
      "Himebiari: Tell me what you actually know.",
      "Tenkōshi: Not enough. But I won’t pretend otherwise."
    ],
    "artBrief": "Terraced gardens, muted gold glass, quiet pools, soft light shafts.",
    "audioBrief": "Soft ventilation and sparse sustained notes.",
    "width": 2720,
    "height": 540,
    "spawn": [
      95,
      380
    ],
    "floor": [
      [
        0,
        440,
        2720,
        100
      ]
    ],
    "platforms": [
      [
        380,
        375,
        180,
        15
      ],
      [
        764,
        332,
        230,
        15
      ],
      [
        1148,
        375,
        180,
        15
      ]
    ],
    "hazards": [],
    "enemies": [],
    "checkpoint": 1550,
    "stations": [
      {
        "x": 1190,
        "label": "Reflection"
      }
    ],
    "clue": {
      "x": 1580,
      "text": "Himebiari asks what Tenkōshi has found. He does not conceal the danger; she makes her own assessment and asks him to bring evidence, not promises."
    },
    "exit": 2615,
    "palette": [
      "#222b2a",
      "#48594d",
      "#6b7460",
      "#dfc98c",
      "#656b5b"
    ],
    "background": "assets/backgrounds/L07-far.svg",
    "midground": "assets/backgrounds/L07-mid.svg",
    "foreground": "assets/backgrounds/L07-fore.svg"
  },
  {
    "id": "L08",
    "chapter": 2,
    "title": "The Iron Audience",
    "biome": "vault",
    "mode": "boss",
    "objective": "Defeat the vault security machine and exit.",
    "description": "A records vault rises behind reinforced glass. The final access route leads to a wide, level arena with visible recovery space. Security units protect the archive; the heavy unit uses the same readable attack language with increased pressure.",
    "story": "Recovered records show an infrastructure anomaly, not proof of the ancient origin or of a named antagonist.",
    "dialogue": [
      "Samira: There’s a discrepancy in the lower infrastructure.",
      "Tenkōshi: Then we go below."
    ],
    "artBrief": "Monumental vault doors, dark chrome, white strip lights, orange threat markings.",
    "audioBrief": "Metallic drone and spaced impact sounds.",
    "width": 3480,
    "height": 540,
    "spawn": [
      95,
      380
    ],
    "floor": [
      [
        0,
        440,
        3480,
        100
      ]
    ],
    "platforms": [
      [
        415,
        375,
        180,
        15
      ],
      [
        951,
        332,
        230,
        15
      ],
      [
        1487,
        375,
        180,
        15
      ],
      [
        2023,
        332,
        230,
        15
      ],
      [
        2559,
        375,
        180,
        15
      ]
    ],
    "hazards": [],
    "enemies": [
      {
        "type": "enforcer",
        "x": 650,
        "y": 400
      },
      {
        "type": "turret",
        "x": 1430,
        "y": 400
      },
      {
        "type": "heavy",
        "x": 2880,
        "y": 358
      }
    ],
    "checkpoint": 1550,
    "stations": [],
    "clue": {
      "x": 1850,
      "text": "Recovered records show an infrastructure anomaly, not proof of the ancient origin or of a named antagonist."
    },
    "exit": 3375,
    "palette": [
      "#11171e",
      "#2f3a48",
      "#465362",
      "#ffa95e",
      "#454f58"
    ],
    "background": "assets/backgrounds/L08-far.svg",
    "midground": "assets/backgrounds/L08-mid.svg",
    "foreground": "assets/backgrounds/L08-fore.svg"
  },
  {
    "id": "L09",
    "chapter": 3,
    "title": "What the City Buried",
    "biome": "tunnel",
    "mode": "route",
    "objective": "Follow the forgotten maintenance tunnel.",
    "description": "Below public maps, old conduits and flooded channels surround a still-functional service route. Electrical arcs and small gaps teach hazard timing. Parallax layers reveal sealed chambers without forcing exposition.",
    "story": "A pattern is older than the surrounding construction. Samira does not yet claim what made it.",
    "dialogue": [
      "Samira: This pattern predates the surrounding systems.",
      "Tenkōshi: How far back?"
    ],
    "artBrief": "Wet brick, corroded conduits, black water, pale green mineral glints.",
    "audioBrief": "Water drops, sub-bass machinery and distant echoes.",
    "width": 3000,
    "height": 540,
    "spawn": [
      95,
      380
    ],
    "floor": [
      [
        0,
        440,
        1120,
        100
      ],
      [
        1205,
        440,
        695,
        100
      ],
      [
        1985,
        440,
        1015,
        100
      ]
    ],
    "platforms": [
      [
        450,
        375,
        180,
        15
      ],
      [
        890,
        332,
        230,
        15
      ],
      [
        1330,
        375,
        180,
        15
      ],
      [
        1770,
        332,
        230,
        15
      ],
      [
        2210,
        375,
        180,
        15
      ]
    ],
    "hazards": [
      {
        "x": 1350,
        "w": 75,
        "kind": "steam",
        "phase": 2
      },
      {
        "x": 2400,
        "w": 70,
        "kind": "arc",
        "phase": 1
      }
    ],
    "enemies": [
      {
        "type": "turret",
        "x": 650,
        "y": 400
      },
      {
        "type": "drone",
        "x": 1430,
        "y": 335
      },
      {
        "type": "enforcer",
        "x": 2260,
        "y": 400
      }
    ],
    "checkpoint": 1550,
    "stations": [],
    "clue": {
      "x": 1720,
      "text": "A pattern is older than the surrounding construction. Samira does not yet claim what made it."
    },
    "exit": 2895,
    "palette": [
      "#071819",
      "#12383b",
      "#235155",
      "#6ac4ad",
      "#314544"
    ],
    "background": "assets/backgrounds/L09-far.svg",
    "midground": "assets/backgrounds/L09-mid.svg",
    "foreground": "assets/backgrounds/L09-fore.svg"
  },
  {
    "id": "L10",
    "chapter": 3,
    "title": "The Heart of the Machine",
    "biome": "reactor",
    "mode": "switch",
    "objective": "Stabilize the two maintenance relays.",
    "description": "Large dormant machinery frames a narrow maintenance path. Timed steam vents alternate with safe platforms, while relay stations reopen an abandoned channel. Clear industrial labels show the functional geometry.",
    "story": "Tenkōshi observes that some systems still work despite being forgotten. The scene echoes continuity of self without turning into a lecture.",
    "dialogue": [
      "Tenkōshi: Someone built this to outlast them.",
      "Samira: Or to keep something alive."
    ],
    "artBrief": "Huge turbines, ribbed coils, amber service lights, vapor columns.",
    "audioBrief": "Deep rotating harmonics and steam releases.",
    "width": 3280,
    "height": 540,
    "spawn": [
      95,
      380
    ],
    "floor": [
      [
        0,
        440,
        950,
        100
      ],
      [
        1047,
        440,
        908,
        100
      ],
      [
        2052,
        440,
        1228,
        100
      ]
    ],
    "platforms": [
      [
        380,
        375,
        180,
        15
      ],
      [
        876,
        332,
        230,
        15
      ],
      [
        1372,
        375,
        180,
        15
      ],
      [
        1868,
        332,
        230,
        15
      ],
      [
        2364,
        375,
        180,
        15
      ]
    ],
    "hazards": [
      {
        "x": 1250,
        "w": 75,
        "kind": "arc",
        "phase": 0
      },
      {
        "x": 2680,
        "w": 70,
        "kind": "arc",
        "phase": 1
      }
    ],
    "enemies": [
      {
        "type": "drone",
        "x": 650,
        "y": 335
      },
      {
        "type": "enforcer",
        "x": 1430,
        "y": 400
      },
      {
        "type": "turret",
        "x": 2260,
        "y": 400
      }
    ],
    "checkpoint": 1550,
    "stations": [
      {
        "x": 540,
        "label": "Relay A"
      },
      {
        "x": 2850,
        "label": "Relay B"
      }
    ],
    "clue": {
      "x": 1860,
      "text": "Tenkōshi observes that some systems still work despite being forgotten. The scene echoes continuity of self without turning into a lecture."
    },
    "exit": 3175,
    "palette": [
      "#1a1816",
      "#353330",
      "#5b4e3f",
      "#f0a34f",
      "#5b4f40"
    ],
    "background": "assets/backgrounds/L10-far.svg",
    "midground": "assets/backgrounds/L10-mid.svg",
    "foreground": "assets/backgrounds/L10-fore.svg"
  },
  {
    "id": "L11",
    "chapter": 3,
    "title": "Ink in the Dark",
    "biome": "settlement",
    "mode": "safe",
    "objective": "Find the memory station and continue.",
    "description": "An inhabited service alcove is illuminated by improvised lamps and paper art. This safe level contrasts human craft with the cold machinery above. A memory station opens a brief family-focused interlude.",
    "story": "Recall eight-year-old Tsuyumi sparring with Tenkōshi and humorously winning; her present-day inkweaving remains draft lore, not a compulsory ability.",
    "dialogue": [
      "Tenkōshi: I remember losing that match.",
      "Samira: You remember smiling afterward."
    ],
    "artBrief": "Patchwork homes, paper sketches, warm ink colors, worn wood against machinery.",
    "audioBrief": "Quiet room tone, water and faint strings.",
    "width": 2720,
    "height": 540,
    "spawn": [
      95,
      380
    ],
    "floor": [
      [
        0,
        440,
        2720,
        100
      ]
    ],
    "platforms": [
      [
        415,
        375,
        180,
        15
      ],
      [
        799,
        332,
        230,
        15
      ],
      [
        1183,
        375,
        180,
        15
      ]
    ],
    "hazards": [],
    "enemies": [],
    "checkpoint": 1550,
    "stations": [
      {
        "x": 1190,
        "label": "Reflection"
      }
    ],
    "clue": {
      "x": 1580,
      "text": "Recall eight-year-old Tsuyumi sparring with Tenkōshi and humorously winning; her present-day inkweaving remains draft lore, not a compulsory ability."
    },
    "exit": 2615,
    "palette": [
      "#26201c",
      "#4a392c",
      "#705340",
      "#e9b77a",
      "#68503e"
    ],
    "background": "assets/backgrounds/L11-far.svg",
    "midground": "assets/backgrounds/L11-mid.svg",
    "foreground": "assets/backgrounds/L11-fore.svg"
  },
  {
    "id": "L12",
    "chapter": 3,
    "title": "Echoes Below the Map",
    "biome": "cavern",
    "mode": "route",
    "objective": "Reach the unmarked passage.",
    "description": "Geometric traces appear within a vast subterranean chamber. Broken service bridges pass over shallow recovery ledges; security remnants remain recognizable, not alien enemies. The final passage opens into darkness rather than a boss arena.",
    "story": "Tenkōshi finds evidence of a deeper signal and decides to seek quiet before acting. No claim about the Exiled’s identity.",
    "dialogue": [
      "Samira: We can listen before we decide.",
      "Tenkōshi: For once, let’s do that."
    ],
    "artBrief": "Stone and machine interfaces, suspended cables, restrained lime traces, immense dark depth.",
    "audioBrief": "Long echoes and low tonal interference.",
    "width": 3840,
    "height": 540,
    "spawn": [
      95,
      380
    ],
    "floor": [
      [
        0,
        440,
        1120,
        100
      ],
      [
        1241,
        440,
        824,
        100
      ],
      [
        2186,
        440,
        1654,
        100
      ]
    ],
    "platforms": [
      [
        450,
        375,
        180,
        15
      ],
      [
        1058,
        332,
        230,
        15
      ],
      [
        1666,
        375,
        180,
        15
      ],
      [
        2274,
        332,
        230,
        15
      ],
      [
        2882,
        375,
        180,
        15
      ]
    ],
    "hazards": [
      {
        "x": 1350,
        "w": 75,
        "kind": "arc",
        "phase": 2
      },
      {
        "x": 3240,
        "w": 70,
        "kind": "arc",
        "phase": 1
      }
    ],
    "enemies": [
      {
        "type": "turret",
        "x": 650,
        "y": 400
      },
      {
        "type": "drone",
        "x": 1430,
        "y": 335
      },
      {
        "type": "enforcer",
        "x": 2260,
        "y": 400
      }
    ],
    "checkpoint": 1550,
    "stations": [],
    "clue": {
      "x": 2140,
      "text": "Tenkōshi finds evidence of a deeper signal and decides to seek quiet before acting. No claim about the Exiled’s identity."
    },
    "exit": 3735,
    "palette": [
      "#101b22",
      "#223d46",
      "#37575b",
      "#a6df8c",
      "#405858"
    ],
    "background": "assets/backgrounds/L12-far.svg",
    "midground": "assets/backgrounds/L12-mid.svg",
    "foreground": "assets/backgrounds/L12-fore.svg"
  },
  {
    "id": "L13",
    "chapter": 4,
    "title": "The Threshold of Quiet",
    "biome": "sanctum",
    "mode": "safe",
    "objective": "Walk to the entrance of the Sanctum.",
    "description": "A slow approach gradually removes industrial noise. Subtle energy paths guide the player toward a provisional sanctuary exterior. No combat, no traps, and no requirement to perform a ritual.",
    "story": "The Sanctum is an established place whose exact design is unrecovered; this route is reversible concept work.",
    "dialogue": [
      "Samira: We have time here.",
      "Tenkōshi: Then let’s use it."
    ],
    "artBrief": "Quiet stone passages, dark water, minimal lime light, organic roots; provisional.",
    "audioBrief": "Faint water and soft resonant chimes.",
    "width": 2200,
    "height": 540,
    "spawn": [
      95,
      380
    ],
    "floor": [
      [
        0,
        440,
        2200,
        100
      ]
    ],
    "platforms": [
      [
        380,
        375,
        180,
        15
      ],
      [
        660,
        332,
        230,
        15
      ],
      [
        940,
        375,
        180,
        15
      ]
    ],
    "hazards": [],
    "enemies": [],
    "checkpoint": 1050,
    "stations": [
      {
        "x": 930,
        "label": "Reflection"
      }
    ],
    "clue": {
      "x": 1320,
      "text": "The Sanctum is an established place whose exact design is unrecovered; this route is reversible concept work."
    },
    "exit": 2095,
    "palette": [
      "#111a20",
      "#23363e",
      "#3d5053",
      "#b6ff65",
      "#485a58"
    ],
    "background": "assets/backgrounds/L13-far.svg",
    "midground": "assets/backgrounds/L13-mid.svg",
    "foreground": "assets/backgrounds/L13-fore.svg"
  },
  {
    "id": "L14",
    "chapter": 4,
    "title": "The Sanctum",
    "biome": "shrine",
    "mode": "safe",
    "objective": "Speak with Samira at the reflection point.",
    "description": "A protected interior invites stillness. Wide walkable terraces, reflective surfaces and sparse luminous forms frame the dialogue rather than obscure it. This is a provisional layout, not a definitive reconstruction of previous Sanctum art.",
    "story": "Explore the unprecedented symbiotic bond. Samira guides and follows Tenkōshi’s lead; their relationship remains protective and non-romantic.",
    "dialogue": [
      "Samira: I can guide you. I cannot choose for you.",
      "Tenkōshi: I know. Stay with me while I decide."
    ],
    "artBrief": "Layered dark stone, branching light, restrained magenta threads, quiet symmetry.",
    "audioBrief": "Sparse foxfire tones and long reverb.",
    "width": 2460,
    "height": 540,
    "spawn": [
      95,
      380
    ],
    "floor": [
      [
        0,
        440,
        2460,
        100
      ]
    ],
    "platforms": [
      [
        415,
        375,
        180,
        15
      ],
      [
        747,
        332,
        230,
        15
      ],
      [
        1079,
        375,
        180,
        15
      ]
    ],
    "hazards": [],
    "enemies": [],
    "checkpoint": 1050,
    "stations": [
      {
        "x": 1060,
        "label": "Reflection"
      }
    ],
    "clue": {
      "x": 1450,
      "text": "Explore the unprecedented symbiotic bond. Samira guides and follows Tenkōshi’s lead; their relationship remains protective and non-romantic."
    },
    "exit": 2355,
    "palette": [
      "#10171d",
      "#23323c",
      "#394b4e",
      "#b6ff65",
      "#465352"
    ],
    "background": "assets/backgrounds/L14-far.svg",
    "midground": "assets/backgrounds/L14-mid.svg",
    "foreground": "assets/backgrounds/L14-fore.svg"
  },
  {
    "id": "L15",
    "chapter": 4,
    "title": "A World Drawn by Hand",
    "biome": "garden",
    "mode": "safe",
    "objective": "Visit the artwork and family memory.",
    "description": "A quiet memory-inspired garden creates space for sketches, painting and conversation. No enemies or scoring system. The path ends at a simple frame-like viewpoint.",
    "story": "The younger daughter wants to be seen; Tenkōshi struggles to express pride and chooses to say it. The draft name variants remain unresolved; the scene avoids selecting a spelling.",
    "dialogue": [
      "Tenkōshi: I should have said it sooner. I’m proud of what you make.",
      "Samira: Say it again when you have the chance."
    ],
    "artBrief": "Paper-like shapes, painterly plants, warm green-gold, softly lit paths.",
    "audioBrief": "Gentle wind and delicate plucked notes.",
    "width": 2720,
    "height": 540,
    "spawn": [
      95,
      380
    ],
    "floor": [
      [
        0,
        440,
        2720,
        100
      ]
    ],
    "platforms": [
      [
        450,
        375,
        180,
        15
      ],
      [
        834,
        332,
        230,
        15
      ],
      [
        1218,
        375,
        180,
        15
      ]
    ],
    "hazards": [],
    "enemies": [],
    "checkpoint": 1550,
    "stations": [
      {
        "x": 1190,
        "label": "Reflection"
      }
    ],
    "clue": {
      "x": 1580,
      "text": "The younger daughter wants to be seen; Tenkōshi struggles to express pride and chooses to say it. The draft name variants remain unresolved; the scene avoids selecting a spelling."
    },
    "exit": 2615,
    "palette": [
      "#222b28",
      "#465748",
      "#67765b",
      "#e1cb87",
      "#68765d"
    ],
    "background": "assets/backgrounds/L15-far.svg",
    "midground": "assets/backgrounds/L15-mid.svg",
    "foreground": "assets/backgrounds/L15-fore.svg"
  },
  {
    "id": "L16",
    "chapter": 4,
    "title": "Nine Paths of Light",
    "biome": "training",
    "mode": "practice",
    "objective": "Complete the guard, dodge and cybertech practice.",
    "description": "A contained training court uses harmless practice constructs and a broad, continuous floor. Three stations teach controlled activation, guard and evasion. No permanent cosmological power unlock is implied.",
    "story": "Treat resonance as a game abstraction of their cooperation, not a measure of Samira’s life or loyalty.",
    "dialogue": [
      "Samira: Control before intensity.",
      "Tenkōshi: Again, then."
    ],
    "artBrief": "Open practice court, nine subtle light arches, lime-and-magenta training glyphs.",
    "audioBrief": "Measured chimes and soft attack cues.",
    "width": 2980,
    "height": 540,
    "spawn": [
      95,
      380
    ],
    "floor": [
      [
        0,
        440,
        2980,
        100
      ]
    ],
    "platforms": [
      [
        380,
        375,
        180,
        15
      ],
      [
        816,
        332,
        230,
        15
      ],
      [
        1252,
        375,
        180,
        15
      ]
    ],
    "hazards": [],
    "enemies": [],
    "checkpoint": 1550,
    "stations": [
      {
        "x": 520,
        "label": "Guard",
        "action": "guard"
      },
      {
        "x": 1050,
        "label": "Dodge",
        "action": "dodge"
      },
      {
        "x": 1600,
        "label": "Cybertech",
        "action": "cyber"
      }
    ],
    "clue": {
      "x": 1710,
      "text": "Treat resonance as a game abstraction of their cooperation, not a measure of Samira’s life or loyalty."
    },
    "exit": 2875,
    "palette": [
      "#10191d",
      "#263c40",
      "#405b5a",
      "#b6ff65",
      "#445d58"
    ],
    "background": "assets/backgrounds/L16-far.svg",
    "midground": "assets/backgrounds/L16-mid.svg",
    "foreground": "assets/backgrounds/L16-fore.svg"
  },
  {
    "id": "L17",
    "chapter": 5,
    "title": "The Signal Beneath the Signal",
    "biome": "signal",
    "mode": "switch",
    "objective": "Isolate two conflicting signal relays.",
    "description": "A returned service district appears altered by inconsistent holograms. Repeated visual motifs are deliberately out of phase; mechanical hazards remain visually distinct. The route leads through two physical verification terminals.",
    "story": "Introduce deception without implying the Exiled is secretly benevolent. Contradictory claims remain claims until evidence confirms them.",
    "dialogue": [
      "Samira: A convincing signal can still be false.",
      "Tenkōshi: We verify it ourselves."
    ],
    "artBrief": "Glitch fragments, split signs, deep indigo, red interference distinct from player green.",
    "audioBrief": "Broken radio textures, restrained distortion.",
    "width": 3000,
    "height": 540,
    "spawn": [
      95,
      380
    ],
    "floor": [
      [
        0,
        440,
        1035,
        100
      ],
      [
        1120,
        440,
        780,
        100
      ],
      [
        1985,
        440,
        1015,
        100
      ]
    ],
    "platforms": [
      [
        415,
        375,
        180,
        15
      ],
      [
        855,
        332,
        230,
        15
      ],
      [
        1295,
        375,
        180,
        15
      ],
      [
        1735,
        332,
        230,
        15
      ],
      [
        2175,
        375,
        180,
        15
      ]
    ],
    "hazards": [
      {
        "x": 1300,
        "w": 75,
        "kind": "steam",
        "phase": 1
      },
      {
        "x": 2400,
        "w": 70,
        "kind": "arc",
        "phase": 1
      }
    ],
    "enemies": [
      {
        "type": "enforcer",
        "x": 650,
        "y": 400
      },
      {
        "type": "turret",
        "x": 1430,
        "y": 400
      },
      {
        "type": "drone",
        "x": 2260,
        "y": 335
      }
    ],
    "checkpoint": 1550,
    "stations": [
      {
        "x": 540,
        "label": "Relay A"
      },
      {
        "x": 2570,
        "label": "Relay B"
      }
    ],
    "clue": {
      "x": 1720,
      "text": "Introduce deception without implying the Exiled is secretly benevolent. Contradictory claims remain claims until evidence confirms them."
    },
    "exit": 2895,
    "palette": [
      "#151327",
      "#322b4c",
      "#4f4265",
      "#ea7592",
      "#52485f"
    ],
    "background": "assets/backgrounds/L17-far.svg",
    "midground": "assets/backgrounds/L17-mid.svg",
    "foreground": "assets/backgrounds/L17-fore.svg"
  },
  {
    "id": "L18",
    "chapter": 5,
    "title": "The Mirror That Lies",
    "biome": "mirror",
    "mode": "route",
    "objective": "Cross the distorted corridor without following false markers.",
    "description": "Long reflective industrial halls contain decoy signage and a legible physical route. False signs are decoration, not invisible collision; real platforms have distinct edges. Enemies use existing readable patterns.",
    "story": "An unidentified signal attempts to persuade Tenkōshi to distrust Samira. He questions evidence rather than following instructions blindly.",
    "dialogue": [
      "Unknown transmission: You have been misled.",
      "Tenkōshi: Then show me something I can verify."
    ],
    "artBrief": "Double reflections, fractured glass, violet and rust warning light.",
    "audioBrief": "Delayed echoes and sparse interference.",
    "width": 3280,
    "height": 540,
    "spawn": [
      95,
      380
    ],
    "floor": [
      [
        0,
        440,
        1120,
        100
      ],
      [
        1217,
        440,
        738,
        100
      ],
      [
        2052,
        440,
        1228,
        100
      ]
    ],
    "platforms": [
      [
        450,
        375,
        180,
        15
      ],
      [
        946,
        332,
        230,
        15
      ],
      [
        1442,
        375,
        180,
        15
      ],
      [
        1938,
        332,
        230,
        15
      ],
      [
        2434,
        375,
        180,
        15
      ]
    ],
    "hazards": [
      {
        "x": 1350,
        "w": 75,
        "kind": "arc",
        "phase": 2
      },
      {
        "x": 2680,
        "w": 70,
        "kind": "arc",
        "phase": 1
      }
    ],
    "enemies": [
      {
        "type": "turret",
        "x": 650,
        "y": 400
      },
      {
        "type": "drone",
        "x": 1430,
        "y": 335
      },
      {
        "type": "enforcer",
        "x": 2260,
        "y": 400
      }
    ],
    "checkpoint": 1550,
    "stations": [],
    "clue": {
      "x": 1860,
      "text": "An unidentified signal attempts to persuade Tenkōshi to distrust Samira. He questions evidence rather than following instructions blindly."
    },
    "exit": 3175,
    "palette": [
      "#171526",
      "#353049",
      "#595269",
      "#d68bb4",
      "#555168"
    ],
    "background": "assets/backgrounds/L18-far.svg",
    "midground": "assets/backgrounds/L18-mid.svg",
    "foreground": "assets/backgrounds/L18-fore.svg"
  },
  {
    "id": "L19",
    "chapter": 5,
    "title": "The Truth We Carry",
    "biome": "home",
    "mode": "safe",
    "objective": "Speak with Himebiari and reach the departure point.",
    "description": "A subdued home-like interior and adjacent walkway provide a narrative-only break after signal distortion. Family objects are understated; no invasive detail or real-world references.",
    "story": "Tenkōshi refuses to lie to Himebiari even when the truth is difficult. She is an active partner, not a reward or helpless plot device.",
    "dialogue": [
      "Himebiari: Don’t decide what I can handle for me.",
      "Tenkōshi: You’re right. Here’s what I know."
    ],
    "artBrief": "Warm window light, worn furniture, soft shadows, exterior neon beyond glass.",
    "audioBrief": "Room tone, subdued melodic motif.",
    "width": 2720,
    "height": 540,
    "spawn": [
      95,
      380
    ],
    "floor": [
      [
        0,
        440,
        2720,
        100
      ]
    ],
    "platforms": [
      [
        380,
        375,
        180,
        15
      ],
      [
        764,
        332,
        230,
        15
      ],
      [
        1148,
        375,
        180,
        15
      ]
    ],
    "hazards": [],
    "enemies": [],
    "checkpoint": 1550,
    "stations": [
      {
        "x": 1190,
        "label": "Reflection"
      }
    ],
    "clue": {
      "x": 1580,
      "text": "Tenkōshi refuses to lie to Himebiari even when the truth is difficult. She is an active partner, not a reward or helpless plot device."
    },
    "exit": 2615,
    "palette": [
      "#28211f",
      "#58463e",
      "#796051",
      "#f0bc86",
      "#705649"
    ],
    "background": "assets/backgrounds/L19-far.svg",
    "midground": "assets/backgrounds/L19-mid.svg",
    "foreground": "assets/backgrounds/L19-fore.svg"
  },
  {
    "id": "L20",
    "chapter": 5,
    "title": "A Breach in the Quiet",
    "biome": "breach",
    "mode": "boss",
    "objective": "Stop the heavy proxy machine and reach the safe passage.",
    "description": "Damaged infrastructure erupts with red interference around a wide security arena. A hostile machine uses two clearly telegraphed attacks; the player fights a proxy, never the definitive Exiled.",
    "story": "The Exiled seeks to destroy Samira, which would kill Tenkōshi. The confrontation suggests an ongoing threat, not a final victory or an invented origin.",
    "dialogue": [
      "Samira: This is not the source.",
      "Tenkōshi: Then we end the immediate threat."
    ],
    "artBrief": "Broken bulkheads, sparks, scarlet interference, strong neutral platform edges.",
    "audioBrief": "Uneven percussion, mechanical impacts.",
    "width": 3480,
    "height": 540,
    "spawn": [
      95,
      380
    ],
    "floor": [
      [
        0,
        440,
        3480,
        100
      ]
    ],
    "platforms": [
      [
        415,
        375,
        180,
        15
      ],
      [
        951,
        332,
        230,
        15
      ],
      [
        1487,
        375,
        180,
        15
      ],
      [
        2023,
        332,
        230,
        15
      ],
      [
        2559,
        375,
        180,
        15
      ]
    ],
    "hazards": [],
    "enemies": [
      {
        "type": "enforcer",
        "x": 650,
        "y": 400
      },
      {
        "type": "turret",
        "x": 1430,
        "y": 400
      },
      {
        "type": "heavy",
        "x": 2880,
        "y": 358
      }
    ],
    "checkpoint": 1550,
    "stations": [],
    "clue": {
      "x": 1850,
      "text": "The Exiled seeks to destroy Samira, which would kill Tenkōshi. The confrontation suggests an ongoing threat, not a final victory or an invented origin."
    },
    "exit": 3375,
    "palette": [
      "#21131b",
      "#492631",
      "#71383e",
      "#ff6e69",
      "#69434a"
    ],
    "background": "assets/backgrounds/L20-far.svg",
    "midground": "assets/backgrounds/L20-mid.svg",
    "foreground": "assets/backgrounds/L20-fore.svg"
  },
  {
    "id": "L21",
    "chapter": 6,
    "title": "Before the First Dawn",
    "biome": "archive",
    "mode": "safe",
    "objective": "Observe the archive fragments and continue.",
    "description": "A nonliteral archive-inspired space assembles fragmented light around a quiet path. Twelve motifs appear in the scene without asserting the other Sparks’ identities. No boss or lore quiz.",
    "story": "Existing cosmology: Twelve original Sparks; Samira born from the seventh on the thirteenth day; origins beyond the galaxy cluster. Visual presentation is provisional.",
    "dialogue": [
      "Samira: There was a beginning long before this world.",
      "Tenkōshi: And still, we are here."
    ],
    "artBrief": "Deep cosmic darkness, twelve distinct abstract lights, fine geometric traces.",
    "audioBrief": "Slow harmonics and soft distant resonance.",
    "width": 2200,
    "height": 540,
    "spawn": [
      95,
      380
    ],
    "floor": [
      [
        0,
        440,
        2200,
        100
      ]
    ],
    "platforms": [
      [
        450,
        375,
        180,
        15
      ],
      [
        730,
        332,
        230,
        15
      ],
      [
        1010,
        375,
        180,
        15
      ]
    ],
    "hazards": [],
    "enemies": [],
    "checkpoint": 1050,
    "stations": [
      {
        "x": 930,
        "label": "Reflection"
      }
    ],
    "clue": {
      "x": 1320,
      "text": "Existing cosmology: Twelve original Sparks; Samira born from the seventh on the thirteenth day; origins beyond the galaxy cluster. Visual presentation is provisional."
    },
    "exit": 2095,
    "palette": [
      "#090d20",
      "#222440",
      "#414464",
      "#b6ff65",
      "#3f435b"
    ],
    "background": "assets/backgrounds/L21-far.svg",
    "midground": "assets/backgrounds/L21-mid.svg",
    "foreground": "assets/backgrounds/L21-fore.svg"
  },
  {
    "id": "L22",
    "chapter": 6,
    "title": "The Chosen Key",
    "biome": "key",
    "mode": "switch",
    "objective": "Align two prototype interfaces and proceed.",
    "description": "Two abstract interfaces sit on stable suspended terraces. Aligning them tests the shared relay mechanic in a calm, noncombat setting. No ritual is asserted as canon.",
    "story": "Tenkōshi is the chosen Key to reunite Samira and all consciousness; the game does not invent how this is ultimately accomplished.",
    "dialogue": [
      "Tenkōshi: Being chosen doesn’t tell me what to do next.",
      "Samira: No. That remains yours."
    ],
    "artBrief": "Suspended dark geometry, concentric lime traces, violet accents, quiet void.",
    "audioBrief": "Low coherent tones and gentle interface chimes.",
    "width": 2460,
    "height": 540,
    "spawn": [
      95,
      380
    ],
    "floor": [
      [
        0,
        440,
        2460,
        100
      ]
    ],
    "platforms": [
      [
        380,
        370,
        180,
        15
      ],
      [
        712,
        328,
        230,
        15
      ],
      [
        1044,
        286,
        180,
        15
      ]
    ],
    "hazards": [],
    "enemies": [],
    "checkpoint": 1050,
    "stations": [
      {
        "x": 540,
        "label": "Relay A"
      },
      {
        "x": 2030,
        "label": "Relay B"
      }
    ],
    "clue": {
      "x": 1450,
      "text": "Tenkōshi is the chosen Key to reunite Samira and all consciousness; the game does not invent how this is ultimately accomplished."
    },
    "exit": 2355,
    "palette": [
      "#111222",
      "#2b304c",
      "#49516a",
      "#bbff75",
      "#4c5266"
    ],
    "background": "assets/backgrounds/L22-far.svg",
    "midground": "assets/backgrounds/L22-mid.svg",
    "foreground": "assets/backgrounds/L22-fore.svg"
  },
  {
    "id": "L23",
    "chapter": 6,
    "title": "An Unfinished Directive",
    "biome": "directive",
    "mode": "route",
    "objective": "Traverse the unstable approach and reach the final marker.",
    "description": "Broken luminous geometry and old infrastructure converge along a readable side-view path. Hazards are visibly telegraphed; ordinary security remnants are only prototype gameplay pressure. The route avoids depicting an unapproved cosmic outcome.",
    "story": "Introduce the Reunification Directive as a continuing question. The hidden reader motif is suggested by subtly responsive reflections, never directly revealed.",
    "dialogue": [
      "Samira: The directive remains unfinished.",
      "Tenkōshi: So do we."
    ],
    "artBrief": "Dark arches, fragmented paths, restrained light, receding layers.",
    "audioBrief": "Tension slowly resolves into silence.",
    "width": 3560,
    "height": 540,
    "spawn": [
      95,
      380
    ],
    "floor": [
      [
        0,
        440,
        1035,
        100
      ],
      [
        1144,
        440,
        866,
        100
      ],
      [
        2119,
        440,
        1441,
        100
      ]
    ],
    "platforms": [
      [
        415,
        370,
        180,
        15
      ],
      [
        967,
        328,
        230,
        15
      ],
      [
        1519,
        286,
        180,
        15
      ],
      [
        2071,
        370,
        230,
        15
      ],
      [
        2623,
        328,
        180,
        15
      ]
    ],
    "hazards": [
      {
        "x": 1300,
        "w": 75,
        "kind": "steam",
        "phase": 1
      },
      {
        "x": 2960,
        "w": 70,
        "kind": "arc",
        "phase": 1
      }
    ],
    "enemies": [
      {
        "type": "enforcer",
        "x": 650,
        "y": 400
      },
      {
        "type": "turret",
        "x": 1430,
        "y": 400
      },
      {
        "type": "drone",
        "x": 2260,
        "y": 335
      }
    ],
    "checkpoint": 1550,
    "stations": [],
    "clue": {
      "x": 2000,
      "text": "Introduce the Reunification Directive as a continuing question. The hidden reader motif is suggested by subtly responsive reflections, never directly revealed."
    },
    "exit": 3455,
    "palette": [
      "#111322",
      "#282d46",
      "#41495f",
      "#caabf5",
      "#444b5f"
    ],
    "background": "assets/backgrounds/L23-far.svg",
    "midground": "assets/backgrounds/L23-mid.svg",
    "foreground": "assets/backgrounds/L23-fore.svg"
  },
  {
    "id": "L24",
    "chapter": 6,
    "title": "Beyond the Thirteenth Dawn",
    "biome": "horizon",
    "mode": "safe",
    "objective": "Reach the horizon marker; finish the campaign preview.",
    "description": "A long, safe threshold opens toward an unrendered horizon. No boss, forced merger, death, or finale. The player can read a brief reflection and walk onward to a clearly marked preview boundary.",
    "story": "This is a development stopping point, not the canonical ending. Preserve the mystery of the Exiled, Reunification outcome, and reader-protagonist structure.",
    "dialogue": [
      "Tenkōshi: Not yet.",
      "Samira: Then we continue when you’re ready."
    ],
    "artBrief": "Quiet horizon, black-to-indigo sky, faint lime threads and distant warm light.",
    "audioBrief": "Near silence, a single unresolved tone.",
    "width": 2980,
    "height": 540,
    "spawn": [
      95,
      380
    ],
    "floor": [
      [
        0,
        440,
        2980,
        100
      ]
    ],
    "platforms": [
      [
        450,
        375,
        180,
        15
      ],
      [
        886,
        332,
        230,
        15
      ],
      [
        1322,
        375,
        180,
        15
      ]
    ],
    "hazards": [],
    "enemies": [],
    "checkpoint": 1550,
    "stations": [
      {
        "x": 1320,
        "label": "Reflection"
      }
    ],
    "clue": {
      "x": 1710,
      "text": "This is a development stopping point, not the canonical ending. Preserve the mystery of the Exiled, Reunification outcome, and reader-protagonist structure."
    },
    "exit": 2875,
    "palette": [
      "#15192a",
      "#303a54",
      "#59647d",
      "#d6cd9c",
      "#505d70"
    ],
    "background": "assets/backgrounds/L24-far.svg",
    "midground": "assets/backgrounds/L24-mid.svg",
    "foreground": "assets/backgrounds/L24-fore.svg"
  }
];

import { ascendantStory, expandLevel } from './ascendant-story.js';
export const levels=baseLevels.map((l,i)=>expandLevel(l,ascendantStory[i]));
