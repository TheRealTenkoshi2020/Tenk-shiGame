export const strategicChallenges={
  "P04-1": {
    "title": "One variable at a time",
    "brief": "Find whether a fictional mesh calibration actually improves repeatability. Retain the baseline and establish an independent repeat before accepting the result.",
    "resource": "Test capacity",
    "budget": 5,
    "goal": [
      "baseline",
      "changed",
      "repeat",
      "verified"
    ],
    "clues": [
      "Notebook: changing several variables at once makes the outcome uninterpretable.",
      "Calibration log: a repeat must use the same single changed variable and a fresh sample."
    ],
    "actions": [
      {
        "id": "baseline",
        "label": "Record baseline",
        "desc": "Save the unchanged configuration.",
        "requires": [],
        "sets": [
          "baseline"
        ],
        "cost": 1,
        "clears": [],
        "forbids": []
      },
      {
        "id": "single",
        "label": "Adjust one variable",
        "desc": "Change only the test channel.",
        "requires": [
          "baseline"
        ],
        "sets": [
          "changed"
        ],
        "cost": 1,
        "clears": [
          "repeat",
          "verified",
          "confounded"
        ],
        "forbids": []
      },
      {
        "id": "many",
        "label": "Adjust multiple variables",
        "desc": "Fast, but the resulting comparison cannot identify the cause.",
        "requires": [
          "baseline"
        ],
        "sets": [
          "confounded"
        ],
        "cost": 1,
        "clears": [
          "changed",
          "repeat",
          "verified"
        ],
        "forbids": []
      },
      {
        "id": "repeat",
        "label": "Run independent repeat",
        "desc": "Use a fresh sample with the same configuration.",
        "requires": [
          "baseline",
          "changed"
        ],
        "sets": [
          "repeat"
        ],
        "cost": 1,
        "clears": [],
        "forbids": []
      },
      {
        "id": "verify",
        "label": "Accept verified result",
        "desc": "Compare baseline and repeated result.",
        "requires": [
          "baseline",
          "changed",
          "repeat"
        ],
        "sets": [
          "verified"
        ],
        "cost": 1,
        "clears": [],
        "forbids": []
      }
    ],
    "success": "The result is attributable to a single change. Keep the log."
  },
  "L01-2": {
    "title": "Keep the shelter open",
    "brief": "The local relay has only four power units. Restore the shelter door and its safe lighting without returning control to the compromised corporate registry.",
    "resource": "Available power units",
    "budget": 4,
    "goal": [
      "door",
      "light",
      "isolated"
    ],
    "clues": [
      "Worker's card works in the local controller; the central registry denies it.",
      "The door needs two units, lighting one. Isolation needs one unit. The corporate uplink draws two."
    ],
    "actions": [
      {
        "id": "door",
        "label": "Power local door",
        "desc": "Two units.",
        "requires": [],
        "sets": [
          "door"
        ],
        "cost": 2,
        "clears": [],
        "forbids": []
      },
      {
        "id": "light",
        "label": "Power safety lights",
        "desc": "One unit.",
        "requires": [],
        "sets": [
          "light"
        ],
        "cost": 1,
        "clears": [],
        "forbids": []
      },
      {
        "id": "isolate",
        "label": "Isolate corporate uplink",
        "desc": "One unit.",
        "requires": [],
        "sets": [
          "isolated"
        ],
        "cost": 1,
        "clears": [
          "uplink"
        ],
        "forbids": []
      },
      {
        "id": "uplink",
        "label": "Power central uplink",
        "desc": "Two units; gives the compromised registry access.",
        "requires": [],
        "sets": [
          "uplink"
        ],
        "cost": 2,
        "clears": [
          "isolated"
        ],
        "forbids": []
      },
      {
        "id": "resetline",
        "label": "Recover uplink allocation",
        "desc": "Disconnect it and reclaim two units.",
        "requires": [
          "uplink"
        ],
        "sets": [],
        "cost": -2,
        "clears": [
          "uplink"
        ],
        "forbids": []
      }
    ],
    "success": "The shelter is open, illuminated and locally controlled."
  },
  "L02-3": {
    "title": "Route the freight record",
    "brief": "Deliver the original dispatch record and a redundant copy while avoiding the network that can erase them. Two independent routes are available; route cost is measured in relay capacity.",
    "resource": "Relay capacity",
    "budget": 6,
    "goal": [
      "localcopy",
      "externalcopy",
      "verified"
    ],
    "clues": [
      "The corporate gateway can rewrite the record; it cannot count as independent evidence.",
      "A service wire reaches the local printer. The elevated receiver or isolated freight controller can hold the external copy."
    ],
    "actions": [
      {
        "id": "print",
        "label": "Route to local printer",
        "desc": "Physical local record.",
        "requires": [],
        "sets": [
          "localcopy"
        ],
        "cost": 2,
        "clears": [],
        "forbids": []
      },
      {
        "id": "roof",
        "label": "Route to roof receiver",
        "desc": "Independent external copy through the elevated relay.",
        "requires": [],
        "sets": [
          "externalcopy"
        ],
        "cost": 3,
        "clears": [],
        "forbids": []
      },
      {
        "id": "freight",
        "label": "Route to isolated freight controller",
        "desc": "Alternative independent external path.",
        "requires": [],
        "sets": [
          "externalcopy"
        ],
        "cost": 2,
        "clears": [],
        "forbids": []
      },
      {
        "id": "corporate",
        "label": "Route through central gateway",
        "desc": "Fast, but the record is exposed to rewriting.",
        "requires": [],
        "sets": [
          "contaminated"
        ],
        "cost": 1,
        "clears": [
          "verified"
        ],
        "forbids": []
      },
      {
        "id": "discard",
        "label": "Discard compromised transmission",
        "desc": "Preserve the independent copies and clear the central route.",
        "requires": [
          "contaminated"
        ],
        "sets": [],
        "cost": 0,
        "clears": [
          "contaminated"
        ],
        "forbids": []
      },
      {
        "id": "verify",
        "label": "Compare independent copies",
        "desc": "Both copies are required; the central route must be isolated.",
        "requires": [
          "localcopy",
          "externalcopy"
        ],
        "sets": [
          "verified"
        ],
        "cost": 1,
        "clears": [],
        "forbids": [
          "contaminated"
        ]
      }
    ],
    "success": "Two independent copies agree. The freight trail points to the elevated receiver."
  },
  "L03-4": {
    "title": "Triangulate the signature",
    "brief": "Identify the source of the broadcast by reconciling independent clocks, not by trusting the loudest signal.",
    "resource": "Verification checks",
    "budget": 5,
    "goal": [
      "local",
      "roof",
      "match"
    ],
    "clues": [
      "The street relay recorded 21:14 local time. The rooftop receiver clock is two minutes fast.",
      "The corporate display log says 21:11 but comes from the system under investigation. The receiver recorded the signature at 21:16."
    ],
    "actions": [
      {
        "id": "local",
        "label": "Preserve street relay 21:14",
        "desc": "Independent record.",
        "requires": [],
        "sets": [
          "local"
        ],
        "cost": 1,
        "clears": [],
        "forbids": []
      },
      {
        "id": "roof",
        "label": "Correct rooftop 21:16 by −2 min",
        "desc": "Independent record corrected to 21:14.",
        "requires": [],
        "sets": [
          "roof"
        ],
        "cost": 1,
        "clears": [],
        "forbids": []
      },
      {
        "id": "wrong",
        "label": "Use corporate 21:11 as reference",
        "desc": "Unverified clock; invalidates the comparison.",
        "requires": [],
        "sets": [
          "bad"
        ],
        "cost": 1,
        "clears": [
          "match"
        ],
        "forbids": []
      },
      {
        "id": "remove",
        "label": "Remove corporate reference",
        "desc": "Return to independent evidence.",
        "requires": [
          "bad"
        ],
        "sets": [],
        "cost": 0,
        "clears": [
          "bad"
        ],
        "forbids": []
      },
      {
        "id": "match",
        "label": "Compare corrected independent times",
        "desc": "Both independent readings must agree.",
        "requires": [
          "local",
          "roof"
        ],
        "sets": [
          "match"
        ],
        "cost": 1,
        "clears": [],
        "forbids": [
          "bad"
        ]
      }
    ],
    "success": "Both corrected independent records agree. The signature can be compared with Ayame's notes."
  },
  "L04-2": {
    "title": "Pass the checkpoint without surrender",
    "brief": "Open the service bypass while keeping the original implant signature private. The public checkpoint is not a safe route.",
    "resource": "Access charge",
    "budget": 5,
    "goal": [
      "door",
      "safe",
      "closed"
    ],
    "clues": [
      "The service maintenance lock accepts the copied access code without a neural scan.",
      "The public gate requests a neural upload. The bypass must be closed behind you to prevent a security trace."
    ],
    "actions": [
      {
        "id": "code",
        "label": "Load copied maintenance code",
        "desc": "Use the non-neural credential.",
        "requires": [],
        "sets": [
          "credential"
        ],
        "cost": 1,
        "clears": [],
        "forbids": []
      },
      {
        "id": "isolate",
        "label": "Isolate scanner link",
        "desc": "Prevent the signature upload.",
        "requires": [],
        "sets": [
          "safe"
        ],
        "cost": 2,
        "clears": [],
        "forbids": []
      },
      {
        "id": "open",
        "label": "Open service door",
        "desc": "Needs local credential and isolation.",
        "requires": [
          "credential",
          "safe"
        ],
        "sets": [
          "door"
        ],
        "cost": 1,
        "clears": [],
        "forbids": []
      },
      {
        "id": "public",
        "label": "Request public gate access",
        "desc": "Exposes the signature; cannot count as safe access.",
        "requires": [],
        "sets": [
          "trace"
        ],
        "cost": 1,
        "clears": [
          "safe",
          "door"
        ],
        "forbids": []
      },
      {
        "id": "clear",
        "label": "Disconnect traced session",
        "desc": "Clear the public request before retrying.",
        "requires": [
          "trace"
        ],
        "sets": [],
        "cost": 0,
        "clears": [
          "trace"
        ],
        "forbids": []
      },
      {
        "id": "close",
        "label": "Close bypass behind you",
        "desc": "Lock the route without surrendering identity.",
        "requires": [
          "door",
          "safe"
        ],
        "sets": [
          "closed"
        ],
        "cost": 1,
        "clears": [],
        "forbids": [
          "trace"
        ]
      }
    ],
    "success": "The service bypass is secure. The Warden and Ayame's study remain ahead."
  },
  "L06-2": {
    "title": "Restore a person's record",
    "brief": "Recover the erased worker's identity using two independent records; avoid overwriting original evidence.",
    "resource": "Archive operations",
    "budget": 5,
    "goal": [
      "paper",
      "local",
      "protected"
    ],
    "clues": [
      "The signed paper entry establishes the worker's identity.",
      "The isolated shift controller establishes employment. The corporate mirror repeats the deletion, so it is not an independent witness."
    ],
    "actions": [
      {
        "id": "paper",
        "label": "Preserve signed paper entry",
        "desc": "Record identity.",
        "requires": [],
        "sets": [
          "paper"
        ],
        "cost": 1,
        "clears": [],
        "forbids": []
      },
      {
        "id": "local",
        "label": "Export isolated shift controller",
        "desc": "Record employment.",
        "requires": [],
        "sets": [
          "local"
        ],
        "cost": 1,
        "clears": [],
        "forbids": []
      },
      {
        "id": "mirror",
        "label": "Copy corporate mirror",
        "desc": "An untrusted duplicate.",
        "requires": [],
        "sets": [
          "mirror"
        ],
        "cost": 1,
        "clears": [],
        "forbids": []
      },
      {
        "id": "discard",
        "label": "Exclude corporate mirror",
        "desc": "Do not use an untrusted source as evidence.",
        "requires": [
          "mirror"
        ],
        "sets": [],
        "cost": 0,
        "clears": [
          "mirror"
        ],
        "forbids": []
      },
      {
        "id": "protect",
        "label": "Create protected evidence bundle",
        "desc": "Both independent records are needed.",
        "requires": [
          "paper",
          "local"
        ],
        "sets": [
          "protected"
        ],
        "cost": 2,
        "clears": [],
        "forbids": [
          "mirror"
        ]
      }
    ],
    "success": "The worker's identity and employment are supported by independent records."
  },
  "L08-2": {
    "title": "Authenticate the buried survey",
    "brief": "Find a coherent physical survey rather than a corporate-approved version. Select measurements that actually describe the same structure.",
    "resource": "Archive checks",
    "budget": 5,
    "goal": [
      "survey",
      "depth",
      "authenticated"
    ],
    "clues": [
      "An original survey places the floor at 40 m below the datum.",
      "The independent shaft measurement is 40 m. The public map claims the foundation ends at 15 m."
    ],
    "actions": [
      {
        "id": "survey",
        "label": "Preserve original survey: 40 m",
        "desc": "Original measurement.",
        "requires": [],
        "sets": [
          "survey"
        ],
        "cost": 1,
        "clears": [],
        "forbids": []
      },
      {
        "id": "depth",
        "label": "Preserve shaft reading: 40 m",
        "desc": "Separate physical measurement.",
        "requires": [],
        "sets": [
          "depth"
        ],
        "cost": 1,
        "clears": [],
        "forbids": []
      },
      {
        "id": "public",
        "label": "Trust public plan: 15 m",
        "desc": "Contradicts both original measurements.",
        "requires": [],
        "sets": [
          "contradiction"
        ],
        "cost": 1,
        "clears": [
          "authenticated"
        ],
        "forbids": []
      },
      {
        "id": "withdraw",
        "label": "Exclude the unsupported public measurement",
        "desc": "Keep it separately as evidence of the discrepancy.",
        "requires": [
          "contradiction"
        ],
        "sets": [],
        "cost": 0,
        "clears": [
          "contradiction"
        ],
        "forbids": []
      },
      {
        "id": "authenticate",
        "label": "Authenticate matching measured depth",
        "desc": "Require two independent agreeing records.",
        "requires": [
          "survey",
          "depth"
        ],
        "sets": [
          "authenticated"
        ],
        "cost": 2,
        "clears": [],
        "forbids": [
          "contradiction"
        ]
      }
    ],
    "success": "The measured structure extends below the public city plan."
  },
  "L09-2": {
    "title": "Drain the flooded passage",
    "brief": "Reconfigure the fictional bypass so the passage drains without sending water into the inhabited area. Protect the community before opening the gate.",
    "resource": "Actuator charge",
    "budget": 5,
    "goal": [
      "isolated",
      "bypass",
      "drained",
      "open"
    ],
    "clues": [
      "The inhabited branch shares the old drain: close its isolation valve first.",
      "The bypass must be open before draining; opening the passage while water remains is unsafe."
    ],
    "actions": [
      {
        "id": "isolate",
        "label": "Close inhabited branch valve",
        "desc": "Protect the downstream community.",
        "requires": [],
        "sets": [
          "isolated"
        ],
        "cost": 1,
        "clears": [],
        "forbids": []
      },
      {
        "id": "bypass",
        "label": "Open return bypass",
        "desc": "Redirect water toward the empty reservoir.",
        "requires": [
          "isolated"
        ],
        "sets": [
          "bypass"
        ],
        "cost": 1,
        "clears": [],
        "forbids": []
      },
      {
        "id": "drain",
        "label": "Run drain cycle",
        "desc": "Requires a safe route for the water.",
        "requires": [
          "isolated",
          "bypass"
        ],
        "sets": [
          "drained"
        ],
        "cost": 2,
        "clears": [],
        "forbids": []
      },
      {
        "id": "open",
        "label": "Release passage gate",
        "desc": "Only after the chamber drains.",
        "requires": [
          "drained"
        ],
        "sets": [
          "open"
        ],
        "cost": 1,
        "clears": [],
        "forbids": []
      }
    ],
    "success": "The passage is drained and the inhabited branch remains isolated."
  },
  "L10-2": {
    "title": "Keep the old machine alive",
    "brief": "Restore the fictional cooling circuit while keeping its surviving pathway active. Power is limited; prioritize cooling and continuity, not maximum output.",
    "resource": "Power budget",
    "budget": 6,
    "goal": [
      "continuity",
      "cooling",
      "stable"
    ],
    "clues": [
      "The continuity circuit needs two units; cooling needs three. The regulator needs one.",
      "Maximum output draws four units and disconnects continuity. It is unnecessary to the goal."
    ],
    "actions": [
      {
        "id": "continuity",
        "label": "Sustain the continuity circuit",
        "desc": "Reserve two units.",
        "requires": [],
        "sets": [
          "continuity"
        ],
        "cost": 2,
        "clears": [],
        "forbids": [
          "output"
        ]
      },
      {
        "id": "cool",
        "label": "Restore the cooling bypass",
        "desc": "Reserve three units.",
        "requires": [],
        "sets": [
          "cooling"
        ],
        "cost": 3,
        "clears": [],
        "forbids": []
      },
      {
        "id": "output",
        "label": "Drive maximum output",
        "desc": "Four units; cannot coexist with continuity.",
        "requires": [],
        "sets": [
          "output"
        ],
        "cost": 4,
        "clears": [],
        "forbids": [
          "continuity"
        ]
      },
      {
        "id": "reduce",
        "label": "Release maximum-output allocation",
        "desc": "Return four units.",
        "requires": [
          "output"
        ],
        "sets": [],
        "cost": -4,
        "clears": [
          "output"
        ],
        "forbids": []
      },
      {
        "id": "regulate",
        "label": "Stabilize regulator",
        "desc": "Use one unit after both systems are powered.",
        "requires": [
          "continuity",
          "cooling"
        ],
        "sets": [
          "stable"
        ],
        "cost": 1,
        "clears": [],
        "forbids": []
      }
    ],
    "success": "The machine is stable without sacrificing its surviving pathway."
  },
  "L12-2": {
    "title": "Recover the harmonic pattern",
    "brief": "Use the separate marks to reconstruct a shared pattern. The response may reveal a route, but does not identify its creator.",
    "resource": "Comparison operations",
    "budget": 5,
    "goal": [
      "first",
      "second",
      "pattern"
    ],
    "clues": [
      "Water passage marking: short, long, short.",
      "Buried maintenance plate: short, long, short. A municipal relay reports long, short, long."
    ],
    "actions": [
      {
        "id": "first",
        "label": "Read water passage marking",
        "desc": "Physical source one.",
        "requires": [],
        "sets": [
          "first"
        ],
        "cost": 1,
        "clears": [],
        "forbids": []
      },
      {
        "id": "second",
        "label": "Read maintenance plate",
        "desc": "Physical source two.",
        "requires": [],
        "sets": [
          "second"
        ],
        "cost": 1,
        "clears": [],
        "forbids": []
      },
      {
        "id": "municipal",
        "label": "Use municipal relay as the origin",
        "desc": "Not independent of the city network.",
        "requires": [],
        "sets": [
          "assumption"
        ],
        "cost": 1,
        "clears": [
          "pattern"
        ],
        "forbids": []
      },
      {
        "id": "remove",
        "label": "Separate municipal reading",
        "desc": "Retain it only as a discrepancy.",
        "requires": [
          "assumption"
        ],
        "sets": [],
        "cost": 0,
        "clears": [
          "assumption"
        ],
        "forbids": []
      },
      {
        "id": "pattern",
        "label": "Compare physical markings",
        "desc": "Identify the repeated short–long–short pattern.",
        "requires": [
          "first",
          "second"
        ],
        "sets": [
          "pattern"
        ],
        "cost": 1,
        "clears": [],
        "forbids": [
          "assumption"
        ]
      }
    ],
    "success": "Two physical sources agree. The route is supported; its origin is not established."
  },
  "L17-2": {
    "title": "Test the accusation",
    "brief": "The foreign transmission claims Samira issued the earlier directive. Compare Ayame's preserved record, the current transmission and Samira's independently observable signature.",
    "resource": "Verification capacity",
    "budget": 5,
    "goal": [
      "old",
      "current",
      "separate",
      "conclusion"
    ],
    "clues": [
      "Ayame's original red log predates the download. It is not a record of Samira's first contact.",
      "The accusation is from an external channel. A matching claim is not a matching source signature."
    ],
    "actions": [
      {
        "id": "old",
        "label": "Retrieve original pre-download log",
        "desc": "Establish chronological evidence.",
        "requires": [],
        "sets": [
          "old"
        ],
        "cost": 1,
        "clears": [],
        "forbids": []
      },
      {
        "id": "current",
        "label": "Isolate the current foreign transmission",
        "desc": "Establish source evidence.",
        "requires": [],
        "sets": [
          "current"
        ],
        "cost": 1,
        "clears": [],
        "forbids": []
      },
      {
        "id": "separate",
        "label": "Compare signatures outside Samira's channel",
        "desc": "Use both independent records.",
        "requires": [
          "old",
          "current"
        ],
        "sets": [
          "separate"
        ],
        "cost": 2,
        "clears": [],
        "forbids": []
      },
      {
        "id": "conclude",
        "label": "Record the limited conclusion",
        "desc": "The accusation is not established; sender remains unknown.",
        "requires": [
          "separate"
        ],
        "sets": [
          "conclusion"
        ],
        "cost": 1,
        "clears": [],
        "forbids": []
      }
    ],
    "success": "The evidence does not establish the accusation. The sender remains unidentified."
  },
  "L18-1": {
    "title": "Which doorway is physical?",
    "brief": "Your visual display has two doorways. Verify a path through stable physical observations rather than trusting appearance or a hostile message.",
    "resource": "Observation capacity",
    "budget": 5,
    "goal": [
      "shadow",
      "return",
      "route"
    ],
    "clues": [
      "Door A has a fixed shadow; Door B has none.",
      "An isolated ranging sensor returns a physical surface at A; the displayed projection at B has no return."
    ],
    "actions": [
      {
        "id": "shadow",
        "label": "Check fixed light and shadow",
        "desc": "Door A casts the physical shadow.",
        "requires": [],
        "sets": [
          "shadow"
        ],
        "cost": 1,
        "clears": [],
        "forbids": []
      },
      {
        "id": "return",
        "label": "Check independent ranging sensor",
        "desc": "Door A returns the stable reading.",
        "requires": [],
        "sets": [
          "return"
        ],
        "cost": 1,
        "clears": [],
        "forbids": []
      },
      {
        "id": "projection",
        "label": "Trust Door B's projected marker",
        "desc": "The compromised display supplies this marker.",
        "requires": [],
        "sets": [
          "false"
        ],
        "cost": 1,
        "clears": [
          "route"
        ],
        "forbids": []
      },
      {
        "id": "clear",
        "label": "Reject projected marker",
        "desc": "Use only the physical reference.",
        "requires": [
          "false"
        ],
        "sets": [],
        "cost": 0,
        "clears": [
          "false"
        ],
        "forbids": []
      },
      {
        "id": "route",
        "label": "Verify Door A",
        "desc": "Require both physical observations.",
        "requires": [
          "shadow",
          "return"
        ],
        "sets": [
          "route"
        ],
        "cost": 2,
        "clears": [],
        "forbids": [
          "false"
        ]
      }
    ],
    "success": "The physical route is identified without relying on the compromised display."
  },
  "L20-3": {
    "title": "Contain the breach",
    "brief": "Preserve the evacuation route and shared connection while isolating the proxy's three relays. Cutting the wrong circuit would interrupt the protected path.",
    "resource": "Containment capacity",
    "budget": 6,
    "goal": [
      "evac",
      "protected",
      "a",
      "b",
      "c"
    ],
    "clues": [
      "Relay A powers the evacuation route until an independent supply is connected.",
      "Relay B targets the shared connection. Establish protective isolation before disconnecting it. Relay C maintains the proxy link."
    ],
    "actions": [
      {
        "id": "evac",
        "label": "Connect independent evacuation supply",
        "desc": "Keep the exit powered.",
        "requires": [],
        "sets": [
          "evac"
        ],
        "cost": 1,
        "clears": [],
        "forbids": []
      },
      {
        "id": "protect",
        "label": "Establish protected bond path",
        "desc": "Preserve the shared connection.",
        "requires": [],
        "sets": [
          "protected"
        ],
        "cost": 2,
        "clears": [],
        "forbids": []
      },
      {
        "id": "a",
        "label": "Isolate relay A",
        "desc": "Only after independent evacuation supply.",
        "requires": [
          "evac"
        ],
        "sets": [
          "a"
        ],
        "cost": 1,
        "clears": [],
        "forbids": []
      },
      {
        "id": "b",
        "label": "Isolate relay B",
        "desc": "Only after bond protection.",
        "requires": [
          "protected"
        ],
        "sets": [
          "b"
        ],
        "cost": 1,
        "clears": [],
        "forbids": []
      },
      {
        "id": "c",
        "label": "Isolate relay C",
        "desc": "Proxy control loses its remaining path after A and B.",
        "requires": [
          "a",
          "b"
        ],
        "sets": [
          "c"
        ],
        "cost": 1,
        "clears": [],
        "forbids": []
      }
    ],
    "success": "All three relays are isolated without sacrificing the evacuation route or the bond."
  },
  "L21-2": {
    "title": "The Seventh Spark",
    "brief": "Identify which surviving signature corresponds to Samira's origin using the record rather than the brightness or size of a light.",
    "resource": "Archive reads",
    "budget": 5,
    "goal": [
      "count",
      "ordinal",
      "verified"
    ],
    "clues": [
      "The intact record contains twelve signatures, indexed in original order.",
      "The matching signature is associated with the seventh position, not the thirteenth day of origin."
    ],
    "actions": [
      {
        "id": "count",
        "label": "Preserve original twelve-signature index",
        "desc": "Do not renumber missing material.",
        "requires": [],
        "sets": [
          "count"
        ],
        "cost": 1,
        "clears": [],
        "forbids": []
      },
      {
        "id": "ordinal",
        "label": "Select signature seven in original index",
        "desc": "The record associates this ordinal with Samira.",
        "requires": [
          "count"
        ],
        "sets": [
          "ordinal"
        ],
        "cost": 1,
        "clears": [],
        "forbids": []
      },
      {
        "id": "verified",
        "label": "Compare against the preserved signature",
        "desc": "Check correspondence, not an invented explanation.",
        "requires": [
          "count",
          "ordinal"
        ],
        "sets": [
          "verified"
        ],
        "cost": 2,
        "clears": [],
        "forbids": []
      }
    ],
    "success": "The Seventh signature corresponds to Samira. The larger origin story remains incomplete."
  },
  "L22-3": {
    "title": "Evidence is not destiny",
    "brief": "Evaluate a fragment identifying Tenkōshi as a Key without assuming it caused his life events. Separate observation from unsupported interpretation.",
    "resource": "Verification capacity",
    "budget": 5,
    "goal": [
      "observed",
      "limits",
      "recorded"
    ],
    "clues": [
      "The surviving fragment names the Key. It does not describe the crash or establish its cause.",
      "The threshold responds to two signatures. The reason for the ancient identification remains unknown."
    ],
    "actions": [
      {
        "id": "observed",
        "label": "Record the observed identification",
        "desc": "Preserve the Key reference.",
        "requires": [],
        "sets": [
          "observed"
        ],
        "cost": 1,
        "clears": [],
        "forbids": []
      },
      {
        "id": "limits",
        "label": "Mark missing causal evidence",
        "desc": "Distinguish the record from a claim about destiny.",
        "requires": [],
        "sets": [
          "limits"
        ],
        "cost": 1,
        "clears": [],
        "forbids": []
      },
      {
        "id": "assume",
        "label": "Assert that the crash was planned",
        "desc": "Unsupported interpretation.",
        "requires": [],
        "sets": [
          "invented"
        ],
        "cost": 1,
        "clears": [
          "recorded"
        ],
        "forbids": []
      },
      {
        "id": "remove",
        "label": "Withdraw unsupported claim",
        "desc": "Leave the causal gap open.",
        "requires": [
          "invented"
        ],
        "sets": [],
        "cost": 0,
        "clears": [
          "invented"
        ],
        "forbids": []
      },
      {
        "id": "recorded",
        "label": "Preserve the limited finding",
        "desc": "Only observed evidence and explicit limits.",
        "requires": [
          "observed",
          "limits"
        ],
        "sets": [
          "recorded"
        ],
        "cost": 1,
        "clears": [],
        "forbids": [
          "invented"
        ]
      }
    ],
    "success": "The identification is preserved without making suffering a predetermined requirement."
  },
  "L23-2": {
    "title": "Restore only what survives",
    "brief": "Reconstruct the incomplete Reunification record without inventing missing material. Keep surviving channels and leave the unverified one explicitly blank.",
    "resource": "Restoration capacity",
    "budget": 5,
    "goal": [
      "one",
      "three",
      "blank",
      "saved"
    ],
    "clues": [
      "Channel 1 has two matching checksums. Channel 3 has two matching checksums.",
      "Channel 2 is absent. Interpolating it from adjacent channels would produce an invented record."
    ],
    "actions": [
      {
        "id": "one",
        "label": "Restore verified channel 1",
        "desc": "Preserve original data.",
        "requires": [],
        "sets": [
          "one"
        ],
        "cost": 1,
        "clears": [],
        "forbids": []
      },
      {
        "id": "three",
        "label": "Restore verified channel 3",
        "desc": "Preserve original data.",
        "requires": [],
        "sets": [
          "three"
        ],
        "cost": 1,
        "clears": [],
        "forbids": []
      },
      {
        "id": "blank",
        "label": "Mark channel 2 missing",
        "desc": "Make the gap explicit.",
        "requires": [],
        "sets": [
          "blank"
        ],
        "cost": 1,
        "clears": [
          "invented"
        ],
        "forbids": []
      },
      {
        "id": "fill",
        "label": "Generate a guessed channel 2",
        "desc": "Not evidence; cannot be accepted.",
        "requires": [],
        "sets": [
          "invented"
        ],
        "cost": 1,
        "clears": [
          "blank",
          "saved"
        ],
        "forbids": []
      },
      {
        "id": "save",
        "label": "Save incomplete record",
        "desc": "Require both surviving channels and the documented gap.",
        "requires": [
          "one",
          "three",
          "blank"
        ],
        "sets": [
          "saved"
        ],
        "cost": 1,
        "clears": [],
        "forbids": [
          "invented"
        ]
      }
    ],
    "success": "The surviving evidence is preserved, and the missing information remains missing."
  },
  "P02-2": {
    "title": "A signal is not a person",
    "brief": "Review fictional experimental interface records. Identify a repeatable response without treating it as evidence of consciousness. This is a story-world data puzzle, not a medical procedure.",
    "resource": "Review capacity",
    "budget": 5,
    "goal": [
      "baseline",
      "repeat",
      "limited"
    ],
    "clues": [
      "The baseline and repeat samples share the same test identifier.",
      "Neither sample can establish whether a person is aware."
    ],
    "actions": [
      {
        "id": "baseline",
        "label": "Preserve baseline record",
        "desc": "Keep the original sample unchanged.",
        "requires": [],
        "sets": [
          "baseline"
        ],
        "cost": 1,
        "clears": [],
        "forbids": []
      },
      {
        "id": "repeat",
        "label": "Compare independent repeat",
        "desc": "Use the matching test identifier.",
        "requires": [
          "baseline"
        ],
        "sets": [
          "repeat"
        ],
        "cost": 2,
        "clears": [],
        "forbids": []
      },
      {
        "id": "overclaim",
        "label": "Label the signal as consciousness",
        "desc": "The record cannot establish awareness.",
        "requires": [
          "repeat"
        ],
        "sets": [
          "unsupported"
        ],
        "cost": 1,
        "clears": [
          "limited"
        ],
        "forbids": []
      },
      {
        "id": "withdraw",
        "label": "Withdraw unsupported interpretation",
        "desc": "Keep the observed signal, not the claim.",
        "requires": [
          "unsupported"
        ],
        "sets": [],
        "cost": 0,
        "clears": [
          "unsupported"
        ],
        "forbids": []
      },
      {
        "id": "limit",
        "label": "Record limited finding",
        "desc": "Repeatable response; awareness remains unknown.",
        "requires": [
          "baseline",
          "repeat"
        ],
        "sets": [
          "limited"
        ],
        "cost": 1,
        "clears": [],
        "forbids": [
          "unsupported"
        ]
      }
    ],
    "success": "The observation is preserved without confusing an interface response with Tenkōshi's consciousness."
  },
  "P02-3": {
    "title": "The unexpected command",
    "brief": "Ayame finds a command that is not in the fictional experiment's authored record. Preserve what it said, distinguish its channel from the original observations and document the unknown.",
    "resource": "Archive operations",
    "budget": 5,
    "goal": [
      "original",
      "foreign",
      "separate",
      "saved"
    ],
    "clues": [
      "The original research record contains observations; the unexpected channel contains an imperative.",
      "Keep both records unchanged. Their difference does not establish the origin of the command."
    ],
    "actions": [
      {
        "id": "original",
        "label": "Preserve original observations",
        "desc": "Retain the initial experiment record.",
        "requires": [],
        "sets": [
          "original"
        ],
        "cost": 1,
        "clears": [],
        "forbids": []
      },
      {
        "id": "foreign",
        "label": "Preserve foreign command",
        "desc": "Keep the exact unexpected message.",
        "requires": [],
        "sets": [
          "foreign"
        ],
        "cost": 1,
        "clears": [],
        "forbids": []
      },
      {
        "id": "separate",
        "label": "Compare record provenance",
        "desc": "Document that the command came from a different channel.",
        "requires": [
          "original",
          "foreign"
        ],
        "sets": [
          "separate"
        ],
        "cost": 2,
        "clears": [],
        "forbids": []
      },
      {
        "id": "erase",
        "label": "Erase unexpected record",
        "desc": "Destroys the evidence needed to understand it.",
        "requires": [
          "foreign"
        ],
        "sets": [
          "erased"
        ],
        "cost": 1,
        "clears": [
          "foreign",
          "separate",
          "saved"
        ],
        "forbids": []
      },
      {
        "id": "save",
        "label": "Archive both records separately",
        "desc": "Preserve the uncertainty.",
        "requires": [
          "original",
          "foreign",
          "separate"
        ],
        "sets": [
          "saved"
        ],
        "cost": 1,
        "clears": [],
        "forbids": [
          "erased"
        ]
      }
    ],
    "success": "Ayame has preserved the unexplained command for future investigation."
  }
};
export function makeState(p){return {remaining:p.budget,flags:[],used:[],history:[],complete:false}}
export function eligibility(p,s,a){if(s.complete)return "Plan complete";if(s.used.includes(a.id))return "Already performed";if(a.cost>s.remaining)return "Insufficient "+p.resource.toLowerCase();if(a.requires.some(x=>!s.flags.includes(x)))return "A prerequisite has not been met";if(a.forbids.some(x=>s.flags.includes(x)))return "Conflicts with an active decision";return ""}
export function applyPlan(p,s,id){const a=p.actions.find(x=>x.id===id);if(!a)throw Error("Unknown action");const reason=eligibility(p,s,a);if(reason)return {ok:false,reason,state:s};const flags=[...new Set([...s.flags.filter(x=>!a.clears.includes(x)),...a.sets])];const state={remaining:Math.min(p.budget,s.remaining-a.cost),flags,used:[...s.used,a.id],history:[...s.history,a.label],complete:p.goal.every(x=>flags.includes(x))};return {ok:true,state}}
export function solvePlan(p,s=makeState(p)){const stack=[s],seen=new Set();while(stack.length){const q=stack.shift();if(q.complete)return q;const k=JSON.stringify([q.remaining,[...q.flags].sort(),[...q.used].sort()]);if(seen.has(k))continue;seen.add(k);for(const a of p.actions){const r=applyPlan(p,q,a.id);if(r.ok)stack.push(r.state)}}return null}
