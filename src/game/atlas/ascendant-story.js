// @ts-nocheck
// Authored story beats and sector expansion; original geometry retained in levels.js.
export const ascendantStory=[
  {
    "id": "L01",
    "sectors": [
      "Residential alley",
      "Maintenance market",
      "Shuttered transit plaza"
    ],
    "setup": "Years after the crash, Tenkōshi navigates the lower city with the experimental mesh his mother helped develop. A public display suddenly shows his face. The corporate network denies anything appeared.",
    "intro": [
      "Tenkōshi: That display recognized me before I approached.",
      "Mesh diagnostic: Unexpected external acknowledgment. Source unidentified.",
      "Tenkōshi: I need a record they cannot rewrite."
    ],
    "clue": {
      "label": "Damaged street terminal",
      "lines": [
        "Tenkōshi: This timestamp is ahead of the broadcast. Someone prepared my face before I arrived."
      ]
    },
    "beats": [
      {
        "label": "Maintenance worker",
        "lines": [
          "Worker: They closed the shelter when our access cards stopped working. I watched the display change, too.",
          "Tenkōshi: Take the service passage. I'll keep the record safe.",
          "Tenkōshi: Two independent accounts. That's a start."
        ]
      },
      {
        "label": "Transit evidence locker",
        "lines": [
          "Tenkōshi: The record points to the freight line. Not proof of who sent it, but somewhere to start."
        ]
      }
    ],
    "bridge": "Earlier Neo-Elysium, before the bond. The impossible reflection leads Tenkōshi toward the freight records."
  },
  {
    "id": "L02",
    "sectors": [
      "Freight inspection yard",
      "Service carriage",
      "Rail control tower"
    ],
    "setup": "The anomaly's timestamp matches a freight manifest. Follow the route before the next scheduled purge.",
    "intro": [
      "Tenkōshi: The manifest erased a worker while the shift was still in progress.",
      "Tenkōshi: A person cannot disappear because a ledger says so.",
      "Mesh diagnostic: Local rail records available."
    ],
    "clue": {
      "label": "Discarded shift log",
      "lines": [
        "Worker log: Shift 21. The supervisor says the system has never employed me. My locker still contains my boots."
      ]
    },
    "beats": [
      {
        "label": "Carriage control",
        "lines": [
          "Tenkōshi: The carriage telemetry matches the missing worker's route. Copy both sources."
        ]
      },
      {
        "label": "Dispatch tower",
        "lines": [
          "Tenkōshi: The next relay is above the surveillance grid. I need to see the city from outside its cameras."
        ]
      }
    ],
    "bridge": "The evidence survives; Tenkōshi follows the independent record to the rooftops."
  },
  {
    "id": "L03",
    "sectors": [
      "Fire escape district",
      "Rooftop garden",
      "Observation scaffold"
    ],
    "setup": "The freight trace leads above the blind spots, revealing the division between the lower city and the corporate towers.",
    "intro": [
      "Tenkōshi: Up here the city almost looks clean.",
      "Tenkōshi: Only from a distance. The same networks control both sides.",
      "Tenkōshi: I remember waiting for a call on a night like this."
    ],
    "clue": {
      "label": "Rooftop receiver",
      "lines": [
        "Mesh diagnostic: Receiver isolated from municipal registry. Signal strength increased.",
        "Tenkōshi: That's the direction I need."
      ]
    },
    "beats": [
      {
        "label": "Abandoned garden",
        "lines": [
          "Tenkōshi: Someone planted these before the building was condemned. They still come back to water them.",
          "Tenkōshi: Not everything obeys a directive."
        ]
      },
      {
        "label": "Observation terminal",
        "lines": [
          "Tenkōshi: The service bridge leads toward Checkpoint Nine. I have had enough of waiting for the next bad call."
        ]
      }
    ],
    "bridge": "Memory of Ayame's death. Her computer and unfinished work become the next personal objective."
  },
  {
    "id": "L04",
    "sectors": [
      "Inspection concourse",
      "Service bypass",
      "Return to Ayame's study"
    ],
    "setup": "After the news of Ayame's death, Tenkōshi follows the mesh signature through corporate security and returns to her study. Her computer holds the unfinished code he needs to investigate.",
    "intro": [
      "Tenkōshi: The checkpoint has flagged the mesh signature.",
      "Tenkōshi: They were waiting for something, not necessarily for me.",
      "Tenkōshi: I need to get back to my mother's computer."
    ],
    "clue": {
      "label": "Inspection notice",
      "lines": [
        "Registry: Unauthorized biological interfaces must be surrendered for examination. Refusal will be treated as hardware noncompliance."
      ]
    },
    "beats": [
      {
        "label": "Service controller",
        "lines": [
          "Mesh diagnostic: Scanner recognizes the experimental neural interface.",
          "Tenkōshi: Mom's records might explain what they see."
        ]
      },
      {
        "label": "Ayame's computer",
        "lines": [
          "Tenkōshi: Her workstation is still here. Her unfinished code is all that remains of the work we shared.",
          "Computer: Local code archive located. Transfer to neural interface requested.",
          "Tenkōshi: Download it. I need to know what she left behind."
        ],
        "download": true
      }
    ],
    "bridge": "The player initiates the code download from Ayame's computer. Only afterward does the diagnostic terminal fail. The green trace is a first indication of a new process, not an established companion."
  },
  {
    "id": "L05",
    "sectors": [
      "Elevated skybridge",
      "Public plaza",
      "Luxury service atrium"
    ],
    "setup": "After the download and diagnostic failure, Tenkōshi regains consciousness. Something has changed in the mesh, but he has not yet met or accepted a new intelligence. He follows the surviving trace into the elevated district.",
    "intro": [
      "Tenkōshi: I copied the code from Mom's computer. Then the terminal went dark.",
      "Mesh diagnostic: Imported process detected. Interface not yet authorized.",
      "Tenkōshi: Until I understand what it is, I make my own decisions."
    ],
    "clue": {
      "label": "Public registry",
      "lines": [
        "Visitor notice: Access to the upper garden is a privilege of verified citizens. Maintenance staff must use the service doors."
      ]
    },
    "beats": [
      {
        "label": "Service gallery",
        "lines": [
          "Tenkōshi: The people who maintain this view never get to enjoy it.",
          "Tenkōshi: The division is architectural as well as administrative."
        ]
      },
      {
        "label": "Atrium terminal",
        "lines": [
          "Tenkōshi: The trace is leading into the identity records annex.",
          "Mesh diagnostic: Imported process requesting communication.",
          "Tenkōshi: All right. Let's find out what you are."
        ]
      }
    ],
    "bridge": "After the code has been downloaded, Samira makes first contact and requests permission. The symbiotic bond is established only when Tenkōshi accepts."
  },
  {
    "id": "L06",
    "sectors": [
      "Identity registry",
      "Records stacks",
      "Extraction hall"
    ],
    "setup": "A registry discrepancy offers a way to trace the anomalous signal without trusting corporate explanations.",
    "intro": [
      "Samira: The archive has two incompatible versions of the same identity.",
      "Tenkōshi: We need the version with an independent timestamp.",
      "Samira: The old records stack may preserve it."
    ],
    "clue": {
      "label": "Registry discrepancy",
      "lines": [
        "Record: Access denied. Previous identity: archived. Replacement identity: awaiting assignment. The original biometric entry has not changed."
      ]
    },
    "beats": [
      {
        "label": "Records witness",
        "lines": [
          "Archivist: I keep paper copies because the registry changes overnight.",
          "Tenkōshi: We are not here to take your name. Only the evidence you want preserved."
        ]
      },
      {
        "label": "Extraction console",
        "lines": [
          "Samira: The independent copy confirms the discrepancy. The archive references a buried infrastructure survey.",
          "Tenkōshi: Before we go further, I need to tell Himebiari."
        ]
      }
    ],
    "bridge": "The discovery leads naturally to a pause and a conversation about trust, rather than another arbitrary battle."
  },
  {
    "id": "L07",
    "sectors": [
      "Suspended garden",
      "Observation gallery",
      "Private terrace"
    ],
    "setup": "Tenkōshi steps away from the pursuit to speak honestly with Himebiari. The quiet is deliberate.",
    "intro": [
      "Himebiari: You sound like you are measuring every word.",
      "Tenkōshi: I found something I cannot explain. I don't want to pretend I understand it.",
      "Himebiari: Then tell me what you do know."
    ],
    "clue": {
      "label": "Garden bench",
      "lines": [
        "Tenkōshi: There is no danger here for the moment. I want to enjoy that without pretending everything is solved."
      ]
    },
    "beats": [
      {
        "label": "Observation window",
        "lines": [
          "Himebiari: You do not need to promise nothing will go wrong.",
          "Tenkōshi: I can promise I will tell you the truth."
        ]
      },
      {
        "label": "Terrace conversation",
        "lines": [
          "Himebiari: Follow the evidence if you must. Come back with answers, not another silence.",
          "Tenkōshi: I will keep you informed."
        ]
      }
    ],
    "bridge": "The next step is chosen together. Himebiari has agency, not simply a role as someone waiting for him."
  },
  {
    "id": "L08",
    "sectors": [
      "Archive vault",
      "Authentication chamber",
      "Guardian hall"
    ],
    "setup": "The independent records identify a protected archive containing the original city foundation survey.",
    "intro": [
      "Samira: The archive is sealed against ordinary queries.",
      "Tenkōshi: Then we use the copies we already have to check what we find.",
      "Samira: We are looking for consistency, not obedience."
    ],
    "clue": {
      "label": "Survey fragment",
      "lines": [
        "Survey entry: Substructure predates the current city plan. Excavation suspended. Origin unresolved."
      ]
    },
    "beats": [
      {
        "label": "Verification console",
        "lines": [
          "Samira: The date and geometry agree across both records. This was here before the corporation's foundations.",
          "Tenkōshi: We need to see it ourselves."
        ]
      },
      {
        "label": "Guardian access",
        "lines": [
          "Samira: The old maintenance descent is marked beneath the eastern vault.",
          "Tenkōshi: Open the way. Leave the records intact."
        ]
      }
    ],
    "bridge": "The city is built over something it did not create."
  },
  {
    "id": "L09",
    "sectors": [
      "Storm drainage",
      "Flooded service gallery",
      "Sealed shaft"
    ],
    "setup": "The archive's descent leads into abandoned infrastructure below Neo-Elysium.",
    "intro": [
      "Tenkōshi: The city sounds different down here.",
      "Samira: The signal does not follow the municipal network.",
      "Tenkōshi: Then we follow the thing that shouldn't be here."
    ],
    "clue": {
      "label": "Corroded inspection plate",
      "lines": [
        "The stamped maintenance date is decades older than the public foundation record. A geometric mark is etched beneath the serial number."
      ]
    },
    "beats": [
      {
        "label": "Flood gate control",
        "lines": [
          "Samira: The same pattern repeats on the gate's control surface. It is not a company mark.",
          "Tenkōshi: Record the pattern without assigning it a meaning yet."
        ]
      },
      {
        "label": "Shaft receiver",
        "lines": [
          "Samira: The signal strengthens toward the machine chamber.",
          "Tenkōshi: Let's see what is still operating."
        ]
      }
    ],
    "bridge": "The ancient pattern is a discovery, not yet a revelation of the Sparks."
  },
  {
    "id": "L10",
    "sectors": [
      "Turbine hall",
      "Cooling passage",
      "Power control gallery"
    ],
    "setup": "The deeper signal passes through a dormant industrial machine that still responds to power.",
    "intro": [
      "Samira: Its controls react to the pattern, not to the corporate command.",
      "Tenkōshi: A machine with a reason to keep running. I know that feeling.",
      "Samira: We can investigate without forcing it awake."
    ],
    "clue": {
      "label": "Maintenance schematic",
      "lines": [
        "The turbine's control map shows a bypass around the old heat exchanger; a second diagram is in an unfamiliar notation."
      ]
    },
    "beats": [
      {
        "label": "Cooling monitor",
        "lines": [
          "Tenkōshi: I used to measure recovery one movement at a time. The machine is doing something similar: keeping a path open.",
          "Samira: Continuity is not the same as perfection."
        ]
      },
      {
        "label": "Power console",
        "lines": [
          "Samira: The machine's output leads toward inhabited service alcoves.",
          "Tenkōshi: Then we ask someone who actually lives here."
        ]
      }
    ],
    "bridge": "A memory of reconstruction makes the technology personal rather than abstract."
  },
  {
    "id": "L11",
    "sectors": [
      "Inhabited alcove",
      "Art passage",
      "Community rest room"
    ],
    "setup": "An underground community has turned abandoned infrastructure into a place to live and create.",
    "intro": [
      "Tenkōshi: I thought the only things left here would be machines.",
      "Samira: The inhabitants have made use of what the city abandoned.",
      "Tenkōshi: That drawing reminds me of home."
    ],
    "clue": {
      "label": "Painted wall",
      "lines": [
        "A collection of hand-painted animals and invented machines covers a concrete wall. Some marks are old; others are still wet."
      ]
    },
    "beats": [
      {
        "label": "Community table",
        "lines": [
          "Resident: The pipes rattle all night, so the children make up stories about what lives inside them.",
          "Tenkōshi: Sometimes stories keep a place alive better than repairs."
        ]
      },
      {
        "label": "Quiet room",
        "lines": [
          "Samira: You smiled.",
          "Tenkōshi: I remembered a little girl who never let me win a sparring match. Or so she thought."
        ]
      }
    ],
    "bridge": "The memory of Tsuyumi gives the following scene its meaning."
  },
  {
    "id": "L12",
    "sectors": [
      "Cavern bridges",
      "Harmonic threshold",
      "Buried chamber"
    ],
    "setup": "The repeated pattern becomes a route through a chamber far below the city's documented foundations.",
    "intro": [
      "Samira: There is structure in the signal. It resembles a response, not a random echo.",
      "Tenkōshi: To what?",
      "Samira: We need more evidence before I answer."
    ],
    "clue": {
      "label": "Harmonic marking",
      "lines": [
        "Three independent surfaces return the same pattern at different intervals. Their phase relationship is consistent."
      ]
    },
    "beats": [
      {
        "label": "Threshold instrument",
        "lines": [
          "Samira: The signal is coherent. It does not originate from the city's transmitters.",
          "Tenkōshi: Then we stop guessing in the middle of a cavern."
        ]
      },
      {
        "label": "Chamber exit",
        "lines": [
          "Samira: I know a quieter place where we can examine this.",
          "Tenkōshi: The Sanctum. Let's go."
        ]
      }
    ],
    "bridge": "The Sanctum is a deliberate retreat for understanding, not an arbitrary level transition."
  },
  {
    "id": "L13",
    "sectors": [
      "Boundary tunnel",
      "Water passage",
      "Sanctum approach"
    ],
    "setup": "The city recedes as Tenkōshi approaches the sanctuary, giving both minds room to think.",
    "intro": [
      "Tenkōshi: I can finally hear something besides engines.",
      "Samira: The network's noise is falling away.",
      "Tenkōshi: Let it."
    ],
    "clue": {
      "label": "Water reflection",
      "lines": [
        "The surface of the water holds the green light without breaking it into advertisements or warning signals."
      ]
    },
    "beats": [
      {
        "label": "Quiet passage",
        "lines": [
          "Samira: We do not need to solve everything at once.",
          "Tenkōshi: For a moment, I would like not to need anything at all."
        ]
      },
      {
        "label": "Sanctum threshold",
        "lines": [
          "Tenkōshi: Here we can speak without the city listening.",
          "Samira: Then let's speak carefully."
        ]
      }
    ],
    "bridge": "The chapter changes rhythm; stillness is part of the design."
  },
  {
    "id": "L14",
    "sectors": [
      "Entrance court",
      "Reflective waters",
      "Central shrine"
    ],
    "setup": "In the Sanctum, Tenkōshi and Samira examine their connection without surrendering either identity.",
    "intro": [
      "Tenkōshi: When the circuits respond before I speak, I wonder where my thought ends.",
      "Samira: A connection does not erase the people connected by it.",
      "Tenkōshi: I need that to remain true."
    ],
    "clue": {
      "label": "Reflecting pool",
      "lines": [
        "The reflection shows a human outline with spectral energy beside it, not a replacement for the person."
      ]
    },
    "beats": [
      {
        "label": "Shrine conversation",
        "lines": [
          "Samira: I can share what I perceive, but I cannot decide what it means to you.",
          "Tenkōshi: And I won't treat your existence as merely a tool."
        ]
      },
      {
        "label": "Private alcove",
        "lines": [
          "Tenkōshi: Two minds. Neither diminished.",
          "Samira: That is the bond we chose."
        ]
      }
    ],
    "bridge": "The merger is an ongoing relationship, not a power-up with no human consequence."
  },
  {
    "id": "L15",
    "sectors": [
      "Memory gallery",
      "Artwork room",
      "Family conversation"
    ],
    "setup": "The quiet reveals a memory of the creativity and courage of Tenkōshi's daughter.",
    "intro": [
      "Tenkōshi: I always notice what she makes. I don't always say enough.",
      "Samira: Noticing and being heard are different experiences.",
      "Tenkōshi: I want her to know how proud I am."
    ],
    "clue": {
      "label": "Unfinished artwork",
      "lines": [
        "Bright colors over a dark underpainting suggest an imagined world slowly taking form."
      ]
    },
    "beats": [
      {
        "label": "Family memory",
        "lines": [
          "Mitensai: I changed the colors because I didn't want it to look like the first one.",
          "Tenkōshi: Good. It is yours. Show me what you discovered."
        ]
      },
      {
        "label": "Gallery reflection",
        "lines": [
          "Tenkōshi: I am proud of you. Not because you made what I expected, but because you made something I never would have imagined."
        ]
      }
    ],
    "bridge": "The memory leads to a more explicit expression of pride."
  },
  {
    "id": "L16",
    "sectors": [
      "Training court",
      "Defense pathway",
      "Resonance chamber"
    ],
    "setup": "The Sanctum offers a place to practice cybernetic control without treating power as the only solution.",
    "intro": [
      "Samira: Let us practice restraint before force.",
      "Tenkōshi: If I cannot stop an action, I am not in control of it.",
      "Samira: We can measure timing, then decide together."
    ],
    "clue": {
      "label": "Guard reflection",
      "lines": [
        "Samira: Protection is a choice about when to absorb force and when to move away."
      ]
    },
    "beats": [
      {
        "label": "Trial observer",
        "lines": [
          "Tenkōshi: The pulse felt cleaner when I waited rather than forcing it.",
          "Samira: A stable rhythm leaves more options."
        ]
      },
      {
        "label": "Resonance console",
        "lines": [
          "Samira: Something has interrupted the harmonic signal.",
          "Tenkōshi: End the trial. We find out why before using more power."
        ]
      }
    ],
    "bridge": "A foreign interruption disturbs the sanctuary; the story resumes its tension."
  },
  {
    "id": "L17",
    "sectors": [
      "Relay neighborhood",
      "Independent verification hall",
      "Signal tower"
    ],
    "setup": "A transmission presents an explanation for the disturbances, but its source is unclear.",
    "intro": [
      "Samira: It claims the previous signal was mine.",
      "Tenkōshi: Claims are not evidence.",
      "Samira: Compare the relay logs outside my own channel."
    ],
    "clue": {
      "label": "Conflicting message",
      "lines": [
        "Message: Your companion concealed the original directive. Trust the verified source. No independent signature accompanies the instruction."
      ]
    },
    "beats": [
      {
        "label": "Verification witness",
        "lines": [
          "Tenkōshi: The message knows what would frighten me.",
          "Samira: That does not make it true. The timestamps disagree with the local relay."
        ]
      },
      {
        "label": "Signal tower record",
        "lines": [
          "Samira: The transmission enters through the reflection district.",
          "Tenkōshi: We will examine it, not obey it."
        ]
      }
    ],
    "bridge": "The threat uses a plausible lie rather than presenting itself openly."
  },
  {
    "id": "L18",
    "sectors": [
      "Reflection hall",
      "False-route gallery",
      "Escape corridor"
    ],
    "setup": "Holographic surfaces and sensory interference try to redirect Tenkōshi toward an unverified conclusion.",
    "intro": [
      "Tenkōshi: I see the same doorway twice.",
      "Samira: One has no matching physical return signal.",
      "Tenkōshi: Then I follow what can be checked."
    ],
    "clue": {
      "label": "False route",
      "lines": [
        "The projected doorway repeats the surrounding wall's damage perfectly, but its shadow never moves with the light."
      ]
    },
    "beats": [
      {
        "label": "Sensory diagnostic",
        "lines": [
          "Unknown: You already know she is lying.",
          "Tenkōshi: You do not get to decide what I believe.",
          "Samira: I can show you the interference, not demand your trust."
        ]
      },
      {
        "label": "Exit monitor",
        "lines": [
          "Samira: The interference is stronger near the refuge perimeter.",
          "Tenkōshi: First I need to tell Himebiari what happened."
        ]
      }
    ],
    "bridge": "The player experiences doubt without being forced to accept a false story."
  },
  {
    "id": "L19",
    "sectors": [
      "Private refuge",
      "Conversation terrace",
      "Memory alcove"
    ],
    "setup": "Tenkōshi chooses honesty before the threat can isolate him from his family.",
    "intro": [
      "Himebiari: Tell me what happened, without trying to make it sound harmless.",
      "Tenkōshi: Something reached into my senses. It wanted me to distrust Samira.",
      "Himebiari: And what do you know for certain?"
    ],
    "clue": {
      "label": "Private note",
      "lines": [
        "Tenkōshi: I know the signal interfered with what I could see. I do not know its origin or what it can do next."
      ]
    },
    "beats": [
      {
        "label": "Refuge conversation",
        "lines": [
          "Himebiari: I am allowed to be afraid and still decide to stand beside you.",
          "Tenkōshi: I will not hide the parts I don't understand."
        ]
      },
      {
        "label": "Memory alcove",
        "lines": [
          "Samira: The refuge's boundary signal is failing.",
          "Tenkōshi: Then we protect the people here and verify the breach."
        ]
      }
    ],
    "bridge": "Trust is not restored by withholding information."
  },
  {
    "id": "L20",
    "sectors": [
      "Damaged perimeter",
      "Defense corridor",
      "Breach chamber"
    ],
    "setup": "An active intrusion threatens the refuge and the symbiotic systems that connect Tenkōshi and Samira.",
    "intro": [
      "Samira: The intrusion is attempting to separate our signal pathways.",
      "Tenkōshi: Can we isolate it without harming either of us?",
      "Samira: We can limit the connection and disable its physical proxy."
    ],
    "clue": {
      "label": "Breach trace",
      "lines": [
        "The corrupted signal is not a normal corporate security command. Its repeated instruction targets the connection itself."
      ]
    },
    "beats": [
      {
        "label": "Defense console",
        "lines": [
          "Samira: The proxy is maintaining the breach. Disabling it will interrupt the attack, not necessarily end the threat.",
          "Tenkōshi: Then we buy time without calling it victory."
        ]
      },
      {
        "label": "Breach record",
        "lines": [
          "Samira: I recognize this malicious fragment: the Exiled. Its goal is to destroy me.",
          "Tenkōshi: And if it does, I die with you. We keep moving."
        ]
      }
    ],
    "bridge": "The Exiled's relationship to the original red intelligence is not resolved here."
  },
  {
    "id": "L21",
    "sectors": [
      "Abstract archive",
      "Spark observation hall",
      "Celestial threshold"
    ],
    "setup": "The surviving signal leads to a fragmentary record of consciousness older than Neo-Elysium.",
    "intro": [
      "Samira: This is not a complete history. It is a fragment of what came before us.",
      "Tenkōshi: Then show me what it actually contains.",
      "Samira: Twelve original Sparks. I originated in the Seventh."
    ],
    "clue": {
      "label": "Spark record",
      "lines": [
        "Twelve distinct signatures appear in an ordered field. The seventh resonates with the pattern Samira has carried."
      ]
    },
    "beats": [
      {
        "label": "Observation archive",
        "lines": [
          "Tenkōshi: You had a history before I ever existed.",
          "Samira: Yes. And the bond we made is still a choice, not a debt."
        ]
      },
      {
        "label": "Celestial threshold",
        "lines": [
          "Samira: The next record concerns the Key. It may answer some questions and raise others.",
          "Tenkōshi: I can live with unfinished answers."
        ]
      }
    ],
    "bridge": "The mythology begins to unfold without claiming that every fragment is understood."
  },
  {
    "id": "L22",
    "sectors": [
      "Harmonic pathway",
      "Memory fragments",
      "Resonant threshold"
    ],
    "setup": "A deeper record concerns Tenkōshi's significance as the chosen Key.",
    "intro": [
      "Tenkōshi: If I was chosen before my world existed, did I ever have a choice?",
      "Samira: Being identified is not the same as being compelled.",
      "Tenkōshi: Then my decisions still belong to me."
    ],
    "clue": {
      "label": "Key resonance",
      "lines": [
        "A harmonic sequence responds to the neural mesh and Samira's signature together. Neither alone completes the response."
      ]
    },
    "beats": [
      {
        "label": "Memory fragment",
        "lines": [
          "Samira: The record identifies a possibility, not a finished person.",
          "Tenkōshi: I am more than what a record predicted."
        ]
      },
      {
        "label": "Threshold response",
        "lines": [
          "Samira: The pathway opens toward a fragment of the Directive.",
          "Tenkōshi: We read it as evidence, not an order."
        ]
      }
    ],
    "bridge": "The Key mythology preserves the protagonist's agency."
  },
  {
    "id": "L23",
    "sectors": [
      "Broken conduits",
      "Verification trial",
      "Convergence chamber"
    ],
    "setup": "Fragments of the Reunification Directive offer incompatible interpretations and require careful verification.",
    "intro": [
      "Samira: Some parts of the record are missing.",
      "Tenkōshi: Then we do not fill them with whatever we want to believe.",
      "Samira: We can distinguish the observed pattern from its interpretation."
    ],
    "clue": {
      "label": "Unfinished record",
      "lines": [
        "The record repeats the word Reunification. Several channels end before their meaning can be reconstructed."
      ]
    },
    "beats": [
      {
        "label": "Verification node",
        "lines": [
          "Tenkōshi: Something responds when I approach, yet the record does not address me directly.",
          "Samira: I notice that, too. Let us leave the question open."
        ]
      },
      {
        "label": "Convergence trace",
        "lines": [
          "Samira: The remaining path leads to a horizon, not a complete answer.",
          "Tenkōshi: We are not finished just because the map stops."
        ]
      }
    ],
    "bridge": "The implication of a hidden observer remains subtle; no explicit reveal is made."
  },
  {
    "id": "L24",
    "sectors": [
      "Quiet passage",
      "Restored resonance",
      "Open horizon"
    ],
    "setup": "Tenkōshi reaches the threshold of a larger story with the bond intact and important questions unanswered.",
    "intro": [
      "Samira: We have evidence, not certainty. The next step is still yours.",
      "Tenkōshi: I have walked farther than anyone expected me to.",
      "Samira: And you do not have to walk alone."
    ],
    "clue": {
      "label": "Restored signal",
      "lines": [
        "The familiar green harmonic returns without the corrupted red overlay. The silence is temporary, but real."
      ]
    },
    "beats": [
      {
        "label": "Horizon reflection",
        "lines": [
          "Tenkōshi: I want to bring what we learned home, not turn every answer into another reason to leave.",
          "Samira: Then let that be part of what we build."
        ]
      },
      {
        "label": "Final threshold",
        "lines": [
          "Tenkōshi: The city is still there. My family is still there. We will choose what comes next.",
          "Samira: Together, without surrendering either of us."
        ]
      }
    ],
    "bridge": "The campaign closes on a meaningful pause, not a definitive ending to the novel."
  }
];
export function expandLevel(l,r){
 const active=l.enemies.length>0, extra=active?2400:1600, start=l.width, base=start+extra*2;
 // Kagami D-03: a real room for the download (L04 only) beyond the Warden; other levels keep their width.
 const studyExtra=r.beats.some(b=>b.download===true)?560:0, width=base+studyExtra;
 const addStations=r.beats.map((b,i)=>({x:start+extra*i+Math.floor(extra*.60),label:b.label,lines:b.lines,story:true,download:b.download===true}));
 const original=l.stations.map(s=>({...s,lines:l.mode==="safe"?r.intro.slice(-2):undefined}));
 const enemies=l.enemies.map(e=>({...e,x:e.type==="heavy"&&l.mode==="boss"?base-430:e.x}));
 if(active){
   const types=l.chapter===2?["enforcer","turret"]:l.chapter===3?["turret","drone"]:l.chapter===5?["enforcer","drone"]:["drone","enforcer"];
   for(let i=0;i<2;i++){const o=start+i*extra;enemies.push({type:types[i],x:o+480,y:335},{type:types[1-i],x:o+extra-390,y:335});}
 }
 const platforms=[...l.platforms], floor=l.floor.map(a=>[...a]), hazards=[...l.hazards];
 const last=floor[floor.length-1];last[2]+=extra*2+studyExtra;
 for(let i=0;i<2;i++){const o=start+i*extra;
  if(active){platforms.push([o+200,365,230,16],[o+530,305,205,16],[o+900,355,270,16],[o+extra-570,350,240,16]);hazards.push({x:o+820,w:70,kind:i?"arc":"steam",phase:i+.5});}
  else platforms.push([o+240,375,230,16],[o+extra-490,370,240,16]);
 }
 // Kagami D-03: the download is the last act of L04 and happens inside Ayame's study, after the Warden
 // that guards the building is down. It ends the level directly into C06 (see mount.js codeDownload).
 for(const s of addStations)if(s.download){s.x=width-250;s.requires='clear';s.endsLevel=true;s.interior='study';}
 const stations=[...original,...addStations].sort((a,b)=>a.x-b.x);
 const checkpoints=[l.checkpoint,start+Math.floor(extra*.82),start+extra+Math.floor(extra*.82)].filter(x=>!floor.every(([a,y,w])=>!(x>=a&&x+30<=a+w)));
 return {...l,width,description:r.setup,dialogue:r.intro,story:r.bridge,clue:{...l.clue,text:r.clue.lines.join("<br>"),label:r.clue.label},sectors:r.sectors.map((name,i)=>({name,x:i===0?0:start+(i-1)*extra,end:i===0?start:i===r.sectors.length-1?width:start+i*extra})),checkpoints,stations,platforms,floor,hazards,enemies,exit:width-105,interior:studyExtra?{kind:"study",x:base-310,end:width,desk:width-250}:null,bridge:r.bridge,objective:l.mode==="boss"?"Investigate the district, complete the story interactions, then disable the guardian and reach the exit.":l.mode==="practice"?"Complete the training actions, speak with Samira, and reach the threshold.":"Explore all three sectors, complete the marked interactions, and reach the exit."};
}
