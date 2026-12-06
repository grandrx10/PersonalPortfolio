// ─────────────────────────────────────────────────────────────────────────
// Edit this file to add / change your projects. Each card on the site is one
// entry in this array.
//   • `image`  — single image:  image: "/images/foo.jpg"
//   • `images` — multiple:      images: ["/images/a.jpg", "/images/b.jpg"]
//     (drop files in public/images/, any format; shows up to 2 side by side)
//   • `date`   — optional, shown next to the title
//   • `details` — optional, longer write-up shown ONLY in the opened modal.
//     Use a string for a paragraph, or an array of strings for bullet points.
//   • `liveUrl` / `repoUrl` — optional; the link is hidden when left ""
// ─────────────────────────────────────────────────────────────────────────
export const projects = [
  {
    title: 'Sudden Mage Encounter',
    date: 'November 2026',
    description:
      'An online free-for-all wizard duel built in Unity 6, set in fully destructible voxel arenas. Players build a hand of spell cards across 16 elements — Flame, Arcane, Wind, Water, Tarot, Necromancy, Hex, Pantheon and more — and blast, warp and carve the terrain to be the last mage standing.',
    details: [
      '100+ spell cards across 16 elements, from Fireballs and Tsunamis to the full Tarot Major Arcana, Necromantic hordes, Hexes, Pantheon gods, and weapon cards like hammers, swords and guns.',
      'Server-authoritative multiplayer over Netcode for GameObjects: the server decides what every spell does and broadcasts an ordered op stream that every peer applies in the same order, with voxel edits sent as integer cells so the destructible world never desyncs. Debris and effects stay client-side.',
      'Custom voxel engine at 0.25 m resolution — chunked meshing, baked arena data, and physics debris that splits off when terrain is destroyed — across five arenas (Green Plains, Highscraper, Skyland, Understation, Volcano Domain) with map hazards.',
      '"What\'s drawn is what it does": a single constant drives both each spell\'s visual size and its gameplay radius, so nothing visible extends past its hitbox.',
      'Cartoony, fully outlined art style: flat unlit HDR glow with bloom instead of particles, inverted-hull ink outlines on every shape, and punchy shrink-not-fade bursts with camera shake. Ragdoll knockback and procedural casting gestures.',
      'Cosmetic crates and a wardrobe, a practice mode with test dummies, and a custom launcher that auto-updates players to the latest GitHub release, with lobbies separated per game version.',
    ],
    tags: ['Unity 6', 'C#', 'Netcode for GameObjects', 'URP', 'Voxels', 'Multiplayer'],
    image: '/images/sme.jpg',
    liveUrl: 'https://recnats.itch.io/sme',
    demoUrl: 'https://youtu.be/pYGkVZz5I6k?si=OvuFWsujELefibjO',
    repoUrl: 'https://github.com/grandrx10/SME',
  },
  {
    title: 'The Last Chromatist',
    date: 'October 2026',
    description:
      'A top-down, boss-rush action game built in Unity 6 with a stark two-tone neo-noir look. Fight through five levels with a rotating arsenal of living blades, and when you die, return to the Afterworld to spend the Chroma you earned on new weapons before trying again.',
    details: [
      'Seven collectible blades, each a character with its own weapon and secondary ability: Luna\'s longsword, Rose\'s rapier marks, Sage\'s lotus scepter, Blue\'s banjo notes, Lavender\'s longbow bubbles, Amber\'s axe slam, and Scarlett\'s scythe rift. Blades orbit the player on a shared clock and rotate in and out on cooldown.',
      'Five multi-phase bosses — the Hammer, the Witch, the Puppeteer, the Chromatist (with a wall-running final phase) and Luna — built from 45+ composable attack patterns such as rune-blink teleports, sweeping lasers, potion pools, earth ripples and puppet strings. Phases can\'t be skipped: each must start an attack before damage carries into the next.',
      'Death loop: dying sends you to the Afterworld, a hub where Chroma earned from level exits buys and upgrades blades through a skill tree, with a loadout station and testing grounds to try them out.',
      'Custom URP render feature for the neo-noir look: a fullscreen pass draws screen-space outlines from depth/normals and crushes the image to two tones before URP\'s bloom, so crushed whites produce a clean, hot glow on the blades. Also a darkness pass that blacks out everything except chosen renderers.',
      'Enemy AI with detection, dormant states and per-attack movement, death ragdolls, per-weapon kill effects, impact frames, damage numbers, and a camera occlusion system that cuts a hole around the player.',
      'Editor tooling for the levels: a level geometry optimizer that shares duplicate ProBuilder meshes and marks static geometry, plus skinned-mesh baking and rebinding tools.',
    ],
    tags: ['Unity 6', 'C#', 'URP', 'Shaders', 'Game Design'],
    image: '/images/last-chromatist.jpg',
    liveUrl: 'https://recnats.itch.io/the-last-chromatist',
    demoUrl: 'https://youtu.be/oYfKxjMzSK4?si=1ANP4kWzf3VUzhjM',
    repoUrl: 'https://github.com/grandrx10/chromatist',
  },
  {
    title: 'Tavern Chat',
    description:
      'A social web app where users gather in themed tavern rooms to chat, hang out on live voice, and vote on a shared YouTube music queue — complete with pixel-character avatars and a turn-based multiplayer billiards minigame, Wizard Pool.',
    details: [
      'React (Vite) front end backed by Firebase: email/password auth with unique display names (claimed via Firestore transactions), Firestore for taverns / chat / music queue / profiles, and Realtime Database for live presence.',
      'Live voice via LiveKit with per-person volume sliders, speaking-glow indicators, and a master music volume — tokens minted by a small server endpoint (deployed as a Vercel serverless function) so API secrets never reach the browser.',
      'Synced YouTube jukebox: the tavern doc stores nowPlaying { videoId, startedAt } and every client seeks to now − startedAt; the earliest-joined patron acts as host and advances the queue. Includes voting, vote-to-skip (instant for keeper/adder, else >50%), and auto-advance.',
      'Tavern keeper features: create up to 3 taverns, configurable bar stools, uploadable backgrounds with letterboxing and a readability scrim, plus moderation tools (kick, force-skip).',
      '🎱 Wizard Pool: up to 8 players, each with their own named/colored ball, plus special balls — 🔥 fireball explosions, ⚡ lightning bolts, and a 💀 deathball. Physics runs on a custom canvas engine with a fixed timestep.',
      'Shots are broadcast as tiny records (inputs + the shooter\'s authoritative outcome) rather than frame streams — every client re-simulates the shot from the same seeded inputs to render the motion, then reconciles to the authoritative resting positions so game state never diverges.',
    ],
    tags: ['React', 'Firebase', 'LiveKit', 'Vercel', 'WebSockets', 'Canvas'],
    image: 'https://github.com/user-attachments/assets/ea798cd9-fe2c-4aff-ab0d-487a2bcf4b18',
    liveUrl: 'https://tavern-chat.vercel.app/',
    repoUrl: '',
  },
  {
    title: 'D&D SRD Rules Assistant',
    description:
      'A fully local, free retrieval-augmented question-answering system for the D&D 5e System Reference Document. Ask a rules question in plain English and it retrieves the relevant SRD passages and streams a cited answer from a local LLM — or says the SRD doesn\'t cover it.',
    details: [
      'End-to-end RAG pipeline in Python: pymupdf extraction with two-column reading-order preservation and heading detection, structure-aware chunking (one chunk per heading with breadcrumb section paths), bge-small embeddings cached to disk, NumPy cosine top-k retrieval, and grounded generation via Ollama (llama3.1:8b).',
      'Chunking is tuned to the embedding model: bge-small truncates around 512 tokens, so chunks are capped at 300 words — most spells and conditions stay intact, and only long entries are windowed with a 50-word overlap.',
      'React + TypeScript (Vite) web UI over a thin FastAPI wrapper that reuses the exact same retrieval and generation code as the CLI. Sources render first (rank, similarity bar, page, breadcrumb, expandable text), then the answer streams in token-by-token over Server-Sent Events with clickable inline citations that scroll to the matching source card.',
      'Stays completely offline and free: no CDNs, no paid APIs — even markdown rendering is a small in-repo renderer rather than a library.',
      'Measured retrieval quality on a hand-authored 28-question eval set phrased naturally rather than echoing section names: recall@5 of 0.929 and MRR of 0.851.',
    ],
    tags: ['Python', 'RAG', 'Ollama', 'FastAPI', 'React', 'TypeScript'],
    image: 'https://github.com/user-attachments/assets/a1c4e001-3d7b-41d8-8ab1-ad1e7a36e1f9',
    liveUrl: '',
    demoUrl: 'https://youtu.be/Ne8Df15HaKA',
    repoUrl: '',
  },
  {
    title: 'Fractured (1st place — GDDC Winter 2025 Game Jam)',
    date: 'Winter 2025',
    description:
      'A 3D action-adventure game built in Unity 6 where everything is a card. Cards aren\'t just menu items — they\'re throwable, usable objects that drive combat, puzzles, and world interaction through a flexible, composition-based behavior system. Won 1st place at the GDDC Winter 2025 Game Jam.',
    details: [
      'Won 1st place at the GDDC Winter 2025 Game Jam.',
      'Built around a small set of composable abstractions: Behaviors (ScriptableObjects defining a single card interaction), Cards (containers for behaviors with UI and state), Agents (managing a hand and deck of cards), and Environments (systems that interact with agents and manage temporary state like health and mana).',
      'Cards carry any number of Behaviors that define how they interact with the world — throwing, healing, attacking, triggering effects — supporting both composition and inheritance via Behavior Tags (interfaces that cards filter by for clean polymorphic interactions).',
      'The same card framework powers combat against bosses and minions, a wide range of puzzle minigames (fishing, cooking, pipe puzzles, reflectors, pressure plates, weight pulleys), and open-world exploration across seasonal domains with NPCs and dialogue.',
      'Includes a Default Behaviors system (fallback behaviors substituted at init), async card selection so environments can request cards from agents, and a GlobalState singleton storing game state as Events, Strings, Integers, and Tuples.',
      'Built with URP and volumetric fog, the Unity Input System, Cinemachine, AI Navigation, Animation Rigging, ProBuilder, and Visual Effect Graph, plus third-party tools including OpenFracture, Noisy Nodes, and LeanTween.',
    ],
    tags: ['Unity 6', 'C#', 'URP', 'ScriptableObjects', 'Game Design'],
    images: [
      'https://github.com/user-attachments/assets/138e0071-755d-4717-a442-866188e17b30',
      'https://github.com/user-attachments/assets/0af3655e-a84e-4b92-ae54-fa0acfa4f5b3',
      'https://github.com/user-attachments/assets/dc78c272-7016-43ef-a2a7-84bc9cc4e4a1',
      'https://github.com/user-attachments/assets/ce2fa528-78e4-4cb5-9223-337c5f893a7f',
      'https://github.com/user-attachments/assets/b0f60164-49fe-4c1c-bf72-4b8dfcdc0ad5',
    ],
    liveUrl: 'https://fmwofmwmf.itch.io/card/download/oz6kIGEbDTDu33xKrge8883jP9Admuj0fMTtGQ91',
    demoUrl: 'https://youtu.be/iiJcUfR9C-g',
    repoUrl: '',
  },
  {
    title: 'Single-Cell Clustering Algorithm',
    date: 'July 2024',
    description:
      'An R program that categorizes brain cell types from single-cell RNA data using hierarchical clustering, principal component analysis, and the Wilcoxon test. Results are visualized with ggplot, ggdendrogram, and UMAP.',
    details: [
      'Built to categorize brain cell types from single-cell RNA sequencing data from the Allen Institute.',
      'Applied principal component analysis (PCA) for dimensionality reduction before grouping cells with hierarchical clustering.',
      'Used the Wilcoxon rank-sum test to surface marker genes that distinguish each cluster.',
      'Visualized the results in R with ggplot, ggdendrogram, and a UMAP 2-D embedding.',
      'The first image above is the "Gold Standard" brain cell classification given by the Allen Institute, the second image is the one generated by the algorithm, attempting to divide the cells into clusters off of data alone'
    ],
    tags: ['R', 'Clustering', 'PCA', 'UMAP'],
    images: ['/images/scc-2.png', '/images/scc-1.png'],
    liveUrl: '',
    repoUrl: '',
  },
  {
    title: 'Signify',
    description:
      'A browser-based American Sign Language (ASL) recognition app. Signify reads hand signs from your webcam in real time, spells them into a text box, and can read the result aloud with text-to-speech. It runs entirely client-side — no backend.',
    details: [
      'Captures live webcam video and continuously classifies each frame against a trained ASL image model running in the browser via ml5.js.',
      'Recognizes 31 labels: A–Z, SPACE, NOTHING, and the phrases "Hello", "I love you", and "Thank you".',
      'A hold-to-confirm debounce only types a sign after it is held steady for a configurable duration, so brief or transitional gestures are not accidentally written.',
      'UI is drawn each frame with p5.js — gradient background, mirrored video feed, text box, and buttons — with controls to toggle detection, clear text, adjust the hold duration, switch color themes, and read the text aloud.',
      'The classifier was trained with Google Teachable Machine (224×224 images) and exported as a TensorFlow.js model loaded directly in the page.',
    ],
    tags: ['JavaScript', 'ml5.js', 'p5.js', 'TensorFlow.js'],
    image: '/images/signify.png',
    liveUrl: 'https://grandrx10.github.io',
    repoUrl: 'https://github.com/grandrx10/grandrx10.github.io',
  },
  {
    title: 'Irazu Assistant',
    date: 'November 2025',
    description:
      'A RAG-powered documentation chatbot for Geomechanica\'s Irazu software, built in Python. It grounds OpenAI GPT responses in 100+ internal documents and serves as a first point of contact for user software questions.',
    details: [
      'Built a RAG pipeline in Python with FAISS for vector similarity search, indexing 100+ internal documents to ground responses in real product documentation.',
      'Added memory recollection and context awareness so the assistant follows multi-turn conversations rather than treating each question in isolation.',
      'Served the chatbot via a REST endpoint integrated into the Irazu portal UI, giving users a first point of contact for software questions.',
    ],
    images: ['/images/irazu-assistant.png'],
    tags: ['Python', 'RAG', 'FAISS', 'OpenAI', 'REST API'],
    liveUrl: '',
    repoUrl: '',
  },
  {
    title: 'Intersplicer',
    description:
      'A first-person movement / parkour game built in Unity. You find yourself trapped in the subreality between the soul and the body, you must find a way to escape. Race through six levels as fast as you can to rescue a coworker lost in the subreality.',
    details: [
      'First-person movement and parkour game built and coded in Unity, focused on speed — levels are scored on how fast you can complete them.',
      'Framed around escaping the "subreality" between the soul and the body, with the goal of rescuing a coworker who is lost in it.',
      'Six distinct levels, each a self-contained parkour course to be cleared as quickly as possible.',
    ],
    images: ['/images/intersplicer.jpg', '/images/intersplicer1.png', '/images/intersplicer2.png', '/images/intersplicer3.png'],
    tags: ['Unity', 'C#', 'Game Design'],
    liveUrl: 'https://recnats.itch.io/intersplicer',
    demoUrl: 'https://www.youtube.com/watch?v=WbgSiipYQEo',
    repoUrl: '',
  },
  {
    title: 'Eresta',
    date: 'May 2026',
    description:
      'A 2.5D multiplayer horror / survival game set aboard a derelict space station, built in Unity 6. Each match assigns players one of three roles — Lower Class, Upper Class, or a single Creature — and a raycast-driven darkness system keeps most of the station hidden until you light it up.',
    details: [
      'Server-authoritative multiplayer over Netcode for GameObjects in a Host/Client topology, with matchmaking through Unity Relay, Lobby, and Authentication services.',
      'Role system assigns exactly one Creature plus a ~60/40 split of Lower and Upper Class players server-side, each with distinct win conditions.',
      'Vision / darkness built from an owner-only raycast vision cone rendered to a RenderTexture and composited by a custom URP renderer feature, so players only see what falls inside their line of sight.',
      'Proximity voice chat via Vivox with distance- and wall-based occlusion, so audio fades naturally through the station.',
      'Server-side hit detection (SphereCast) paired with client-side fake bullets for zero-latency visuals, plus a server-authoritative NetworkList inventory with loot tables, keycard access, and interactive doors.',
      'Orbiting fixed-angle follow camera with a wall-fade shader, and post-processing (film grain, vignette, scanlines, chromatic aberration) for a gritty retro look.',
    ],
    tags: ['Unity 6', 'C#', 'Netcode for GameObjects', 'URP', 'Vivox', 'Multiplayer'],
    images: [
      'https://github.com/user-attachments/assets/82821c05-b5fe-41eb-9d86-e84a802e37af',
      'https://github.com/user-attachments/assets/2bc9428e-93fa-4ac2-9040-d6f5e98e578a',
      'https://github.com/user-attachments/assets/c3a29107-ff62-48b0-9b23-614a03e4e6c8',
      'https://github.com/user-attachments/assets/e03336e8-7b24-442d-8482-60189638f963',
      'https://github.com/user-attachments/assets/0dac34f7-2eff-43b6-9946-04667ba78314'
    ],
    liveUrl: '',
    demoUrl: 'https://drive.google.com/file/d/1Xv-4WC_c9qCn9cbDTDmYnzbW5rq9Z-xk/view?usp=sharing',
    repoUrl: 'https://github.com/grandrx10/Eresta',
  },
  {
    title: 'Project Sera',
    description:
      'A single-player, text-only narrative game played at an old CRT terminal. You talk with Sera — an artificial companion left alone for years — and the night ends one of two ways. A fine-tuned local LLM plays Sera, wrapped in a deterministic state machine that directs the story.',
    details: [
      'Actor/director architecture: a local LLM (llama3.1:8b via Ollama) is "the actor" playing Sera, while a hand-written Python finite state machine is "the director" that owns the story beats — a warm reunion, hurt at being abandoned, doubt about being real, and a final timed bargain.',
      'An LLM-as-judge scores each player turn into a hidden trust score that drives FSM transitions; the judge uses Ollama\'s enforced-JSON output and fails closed, so a parse error leaves trust and story state untouched.',
      'The director runs fully without a model — transitions are pure functions and the judge is mockable — so the FSM and trust logic are unit tested with no LLM required.',
      'Primary UI is a React CRT web terminal (green phosphor, scanlines, flicker, typed-out text, a power-down at the end) driven over a WebSocket by FastAPI; a Textual TUI is also included.',
      'QLoRA fine-tuning pipeline (Unsloth) exports a GGUF adapter registered with Ollama, plus a baseline-vs-fine-tune eval harness reporting in-character rate, beat discipline, and trust calibration.',
      'Actor and judge share one quantized model so everything fits on an 8GB laptop GPU with no VRAM thrashing.',
    ],
    tags: ['Python', 'LLM Fine-tuning', 'QLoRA', 'Ollama', 'FastAPI', 'React'],
    image: 'https://github.com/user-attachments/assets/9ec66875-aaa5-4821-8891-a52130ae8a4c',
    liveUrl: '',
    repoUrl: '',
  },
  {
    title: 'AI Cubed (AI³) — UTMIST AI² 2025 Tournament Agent (3rd place winner)',
    date: '2025',
    description:
      'A hand-crafted, rules-based agent for the UTMIST AI² 1v1 platform-fighting tournament.',
    details: [
      'Placed 3rd of 400+ in a reinforcement-learning tournament with a fully deterministic, if-statement agent — beating the large majority of trained RL models.',
      'Core is a hand-built move database characterizing every attack of all three weapons (Fist, Spear, Hammer) by trigger keys, ground/aerial type, range bucket (close/far/lunge), the directional sectors it covers, and a super_safe flag for risky moves.',
      'Classifies the opponent into one of 8 directional sectors each frame (with a dead-zone for clean snapping), mirroring the table when facing left so one set of data works both ways.',
      'Selects moves by filtering the weapon list down to those matching the attack state, range bucket, opponent sector, and safety constraint — then picking randomly among valid moves to stay unpredictable.',
      'Leads the target by extrapolating the opponent’s position one frame ahead from their velocity, so attacks aim where the opponent is going.',
      'A lightweight phase machine governs intent — aggressive (chase and attack), weapon_grab (route to the nearest spawner when unarmed), and flee (retreat when outgunned) — with priority: stay alive → get a weapon → engage.',
      'Handles survival with off-stage recovery (nearest-platform pathing, jump cooldowns, dedicated recovery move) and a reactive spot dodge that overrides all other inputs when an attacking opponent is within range.',
    ],
    tags: ['Python', 'NumPy', 'State Machine', 'Game AI'],
    image: '/images/ai-cubed.png',
    liveUrl: '',
    demoUrl: 'https://www.youtube.com/live/mZT_RHlAO7U?t=10762',
    repoUrl: 'https://github.com/grandrx10/UTMIST-AI2',
  },
  {
    title: "Vizzy's Cafe — Dungeon Cafe Delivery",
    description:
      "A multiplayer Discord RPG bot built on discord.js v14. You are an adventurer hired by Vizzy's Cafe — a shop operating at every depth of a dungeon — to descend, fight through encounters, and deliver food to the deep. Death is permanent: when a character dies, it is gone.",
    details: [
      'Two-layer progression: a permanent player account holds gold, a vault, a rolled ability collection, and a reincarnation count, while each mortal character holds stats, inventory, equipped abilities, and a dungeon position — and is deleted on death.',
      'Daily ability roll picks a rarity by weight (common → legendary), and every 5 reincarnations adds +1 to the legendary weight (capped at +5), so persistent players gradually improve their odds. Characters equip up to 4 abilities, chosen at reincarnation.',
      'Real-time timed activities gate progression: working the cafe, lifting and cardio at the gym, and studying at the library each take an hour, and descending a dungeon floor takes 12 hours — a character can only be doing one at a time.',
      'Turn-based combat with encounters generated per floor against a Challenge Rating budget: combat, dark passages (damage everyone without a torch), and chests. Parties vote Fight / Hide / Flee, turn order sorts by Agility, and a party wipe permanently kills every member.',
      'Damage model reduces raw damage by defense but never below half — applyDefense(raw, def) = max(raw - def, ceil(raw / 2)) — with durability-based items that break when depleted.',
      'Per-floor markets with demand multipliers: selling an item nudges its price down and demand recovers a little each day, and buy/sell prices scale with the floor multiplier.',
      'Parties of up to 4 share a floor, descend together, vote in combat, and split gold and loot; invites are button-based with a 1-minute expiry and lead can be transferred.',
      'Content is auto-discovered — dropping a new file into the abilities, items, enemies, or commands folders registers it on next start — and persistence is plain JSON files behind a lightweight migration layer that keeps older saves forward-compatible.',
    ],
    tags: ['JavaScript', 'discord.js', 'Node.js', 'Game Design'],
    liveUrl: '',
    image: '/images/Vizzy.webp',
    repoUrl: 'https://github.com/grandrx10/Vizzy-s-Cafe',
  },
]
