// Portfolio content. To add a game, add one line to GAMES.
// Games appear in the order listed here (newest first).
const GAMES = [
  { title: "Conveyor Defense", platform: "ios", video: "eK5AvZh672E", desc: "A defense game where you produce and send units along a conveyor belt to hold back waves of enemies." },
  { title: "Legends Guild", platform: "prototype", video: "VKCt_4CGTqo", desc: "A hybrid-casual prototype: arrange your soldiers in formation and send them into battle against monsters." },
  { title: "Grow Blast", platform: "ios", video: "jEbvpjbLCJc", desc: "A block puzzle with layered blocks whose outer and inner colours blast apart on contact." },
  { title: "Blocks Shuffle", platform: "ios", video: "P3YutBTSH-I", desc: "Place Tetris-like blocks to fill the zones of a segmented board." },
  { title: "Conveyor Goods", platform: "ios", video: "ubqaatNOPgg", desc: "Sort grocery goods on looping conveyor belts without letting the belt fill up." },
  { title: "Grocery Jam", platform: "ios", video: "IfYEaTh9fOg", desc: "Sort goods from a conveyor belt into box lanes." },
  { title: "Mahjong Stacks", platform: "ios", video: "bInYk5Ps1XE", desc: "Match mahjong stacks with drag and drop." },
  { title: "Taxi Land", platform: "ios", video: "FCK4E5q6fcw", desc: "A relaxing jam game: send colourful taxis to pedestrians and manage the parking spots." },
  { title: "Air Balloon Jam", platform: "ios", video: "iDpAIjANIoY", desc: "A jam puzzle with Tetris-like elements: unjam blocky customers and send them on a balloon trip." },
  { title: "Shop Jam", platform: "ios", video: "G3DZdf0b7z8", desc: "Stock the shelves, manage the trucks and serve the customers." },
  { title: "Taxi Craze", platform: "ios", video: "-jThdDq2dGk", desc: "It is rush hour: get the waiting passengers home." },
  { title: "Domino Chains", platform: "ios", video: "_O-81ZRqFDE", desc: "A relaxing puzzle of domino chain reactions: connect three dominoes of the same colour." },
  { title: "Animal Sort", platform: "android", video: "bah9HDlkA20", desc: "Sort cute animals of different shapes on a gridless board." },
  { title: "JigsawTen", platform: "android", video: "2_YQPtgn3P4", desc: "Combine coloured jigsaw pieces and score by forming groups of ten or more." },
  { title: "MathMatch", platform: "android", video: "K9pSqCEdvjo", desc: "A match-3 game where you create multiples of 10 on a merge board." },
  { title: "Matchemy", platform: "android", video: "4Wz2hxQCndw", desc: "Combine elements to create new ones, mixed with classic match-3 play." },
  { title: "Job Trainer", platform: "android", video: "4N9C1ArZ1o0", desc: "Train, examine and assign jobs to a crowd of workers." },
  { title: "Demolition Runner", platform: "android", video: "jVngUYojlG0", desc: "Lead a crowd of workers who demolish objects to gather materials for building a city." },
  { title: "Tilting Ball", platform: "android", video: "gDE-HqXg4RQ", desc: "Tilt the platform to guide the ball through obstacles." },
  { title: "Minercraft Runner", platform: "android", video: "ZNKLSdqSl78", desc: "Pilot a mining tank, destroy mining nodes and upgrade it with weapons and modules." },
  { title: "Heroes Guild", platform: "android", video: "ouDTMEXBRoI", desc: "A runner where a group of heroes fights enemies; combining heroes creates new, stronger ones." },
  { title: "Looter Runner", platform: "android", video: "Pp8-tXinp5Y", desc: "A runner where you earn loot, cast skills, vanquish enemies and defeat powerful bosses." },
  { title: "Arcade Saloon Manager", platform: "android", video: "902KN_dfkYI", desc: "An idle management game where you build and run an arcade saloon." }
];

const ENGINE = [
  { title: "OpenGL rendering engine", video: "BZsZRax90ss", desc: "A C++ rendering engine with PBR materials, deferred shading, soft and hard shadows via shadow mapping, and a skeletal animation system." },
  { title: "AR pursuit–evasion game", video: "F4gu-eABcQg", desc: "An augmented-reality game in C++ and OpenGL; all computer-vision and image-processing tasks implemented with OpenCV." }
];

const RESEARCH = [
  { title: "Deep RL agent in Duckietown", desc: "A Soft Actor-Critic agent with a variational autoencoder that solves the Duckietown autonomous-driving environment." },
  { title: "Handwritten control diagrams to MATLAB", video: "qQ4xG6WN-q8", desc: "Detects handwritten feedback-control diagrams on a whiteboard and rebuilds them in Simulink, using image processing and deep neural networks. Published in IEEE Access." },
  { title: "Deep Q-learning agents for Atari", desc: "DQN agents that solve OpenAI Gym Atari environments." },
  { title: "Type-2 fuzzy layers for deep networks", desc: "An interval type-2 fuzzy logic layer with multiple inputs and outputs that works alongside standard neural-network layers." }
];

const PUBS = [
  "D. Erdem and T. Kumbasar, “Enhancing the Learning of Interval Type-2 Fuzzy Classifiers with Knowledge Distillation,” FUZZ-IEEE, 2021.",
  "D. Erdem, A. Beke and T. Kumbasar, “A Deep Learning-Based Pipeline for Teaching Control Theory: Transforming Feedback Control Systems on Whiteboard Into MATLAB,” IEEE Access, vol. 8, pp. 84631–84641, 2020.",
  "A. Ardıç, D. Erdem, A. Beke and T. Kumbasar, “Küresel Robotlarla Gerçek Zamanlı Kaçma Kovalama Oyunu,” TOK 2017, İstanbul."
];
