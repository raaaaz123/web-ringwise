// Feature landing pages (one search intent each) and the Learn guides.

export type Feature = {
  slug: string;
  nav: string;
  title: string; // <title>, <= 60 chars
  meta: string; // <= 155 chars
  kicker: string;
  h1: string;
  lede: string;
  shot: string; // a phone screenshot, or a photo when it lives in /img/photos/
  shotAlt: string;
  points: { h: string; p: string }[];
  steps: string[];
  faq: { q: string; a: string }[];
};

export const FEATURES: Feature[] = [
  {
    slug: "shadow-boxing-app",
    nav: "Punch tracking",
    title: "Shadow Boxing App That Counts Your Punches | Ringwise",
    meta: "Shadow box in front of your iPhone. Ringwise names and counts every jab, cross, hook and uppercut live, with punch speed. No trackers needed.",
    kicker: "Punch tracking",
    h1: "Shadow boxing that counts every punch",
    lede: "Prop up your iPhone, step back and box. Ringwise sees each jab, cross, hook and uppercut, names it on screen and counts it, live.",
    shot: "/img/shots/live_real.jpg",
    shotAlt: "Ringwise live round: a boxer throws a cross, the screen shows CROSS 2.9 m/s and the punch counts",
    points: [
      { h: "Every punch named", p: "Jab, cross, hook and uppercut are labeled the moment you throw them, with a running count for each." },
      { h: "Punch speed", p: "See how fast each punch lands in m/s, km/h or mph, and your top speed for the round." },
      { h: "No extra gear", p: "No sensors, no tracker gloves, no bag. Your iPhone camera is all it needs." },
      { h: "Private by design", p: "Body tracking runs on your iPhone. Live camera frames never leave the device." },
    ],
    steps: ["Stand your iPhone up 2 to 3 meters away.", "Step back until your whole body is in view.", "Start the round and box. Ringwise counts as you go."],
    faq: [
      { q: "Does it work in a small room?", a: "Yes, as long as your whole body fits in the frame. About two to three meters between you and the phone is enough." },
      { q: "Does it work for southpaws?", a: "Yes. Setup asks your stance, so lead and rear hands are read the right way for orthodox and southpaw boxers." },
    ],
  },
  {
    slug: "boxing-timer",
    nav: "Round timer",
    title: "Boxing Round Timer With Combo Calls | Ringwise",
    meta: "A hands-free boxing round timer for iPhone. Set rounds and rest, then follow spoken combo calls that play over your music.",
    kicker: "Round timer",
    h1: "A round timer that calls your combos",
    lede: "Pick your round length and rest, then train without touching your phone. A voice tells you what to throw next and mixes with your music.",
    shot: "/img/shots/home.jpg",
    shotAlt: "Ringwise home screen with round length options 1:00, 1:30, 2:00 and 3:00 and a Start round button",
    points: [
      { h: "Rounds your way", p: "Choose round length and rest time, from quick 1-minute bursts to full 3-minute rounds." },
      { h: "Combo calls", p: "Spoken call-outs like 1-2 or 1-1-2-3 keep you moving and thinking like a boxer." },
      { h: "Plays with music", p: "Calls and bells mix over your playlist instead of stopping it." },
      { h: "Every round saved", p: "Each round is stored with its punches, minutes and stats so you can see your week." },
    ],
    steps: ["Choose round length and rest.", "Put your music on.", "Start the round and follow the calls."],
    faq: [
      { q: "Can I use it for heavy bag work?", a: "Yes. The timer and combo calls work for shadow boxing, heavy bag rounds, kickboxing and muay thai drills." },
      { q: "What do the combo numbers mean?", a: "1 is the jab, 2 the cross, 3 the lead hook, 4 the rear hook, 5 the lead uppercut and 6 the rear uppercut. See the combos guide in Learn." },
    ],
  },
  {
    slug: "ai-boxing-coach",
    nav: "AI coach",
    title: "AI Boxing Coach: Video Analysis of Your Rounds | Ringwise",
    meta: "Record a round or pick a clip. Ringwise's AI video coach scores your guard, pace and punch mix and jumps to the moments to fix.",
    kicker: "AI video coach",
    h1: "An AI coach that finds your weak spots",
    lede: "Record a round or pick a clip from your library. Ringwise follows the boxer and writes a report on your guard, pace and punch mix, with timestamps that jump to the moment.",
    shot: "/img/shots/self_scores.jpg",
    shotAlt: "Ringwise coach report with scores for offense, defense, guard, footwork and balance and a 'Guard drops after punch' fix",
    points: [
      { h: "Scores that mean something", p: "Overall, offense, defense, guard, footwork and balance, scored from what you actually did." },
      { h: "Fix first", p: "The one or two habits that cost you most, each with a timestamp, why it matters and a drill." },
      { h: "Scout an opponent", p: "Break down a fight video before you spar: habits, openings to hit and a simple game plan." },
      { h: "You stay in control", p: "The coach sends a few still frames only when you ask for a report. You can switch it off." },
    ],
    steps: ["Record a round or pick a clip (up to 60 seconds).", "Ringwise follows the fighter in the clip.", "Read the report and tap a timestamp to see the moment."],
    faq: [
      { q: "What kind of video works best?", a: "One boxer, whole body in view, steady camera, decent light. Sparring clips work for scouting too." },
      { q: "Is my video uploaded?", a: "Your videos stay on your iPhone. Only a few still frames are sent when you ask for a report." },
    ],
  },
  {
    slug: "fight-mode",
    nav: "Fight mode",
    title: "Boxing Fight Mode: Mitts, 1v1 and Leaderboards | Ringwise",
    meta: "Hit focus mitts on screen, slip the punches that come back and climb 8 opponents. Box a real person live 1v1 and top the leaderboard.",
    kicker: "Fight mode",
    h1: "Box for real against the ladder",
    lede: "Hit the focus mitts that appear on screen, slip the punches that come back and climb a ladder of 8 opponents. Then box a real person, live.",
    shot: "/img/photos/photo-faceoff.jpg",
    shotAlt: "Two boxers face off in a dark ring under a red lamp",
    points: [
      { h: "Mitts on screen", p: "Targets appear where a coach would hold the pads. Hit them with the right punch, on time." },
      { h: "Defense counts", p: "Punches come back. Slip and roll them or lose health." },
      { h: "Live 1v1", p: "Box a real person online, or invite a friend with a code. No camera image is ever shared." },
      { h: "Leaderboards", p: "Weekly and all-time, worldwide or by country." },
    ],
    steps: ["Open Fight mode in the app.", "Hit the mitts and slip what comes back.", "Win to climb the ladder, or go online for a live bout."],
    faq: [
      { q: "What does my opponent see?", a: "Your display name, flag, level, rating and your result on each pad. Never your camera, video or body tracking." },
      { q: "Can I block someone?", a: "Yes. You can report or block a boxer from the fight screens." },
    ],
  },
];

export type Guide = {
  slug: string;
  name: string;
  number?: string;
  title: string;
  meta: string;
  img: string;
  summary: string; // one quotable paragraph
  steps: string[];
  mistakes: string[];
  drill: string;
};

export const GUIDES: Guide[] = [
  {
    slug: "jab",
    name: "Jab",
    number: "1",
    title: "How to Throw a Jab: Boxing Technique Guide | Ringwise",
    meta: "The jab is punch number 1: a fast straight punch with the lead hand. Learn the steps, common mistakes and a drill to sharpen it.",
    img: "/img/learn/learn-jab.jpg",
    summary: "The jab is punch number 1 in boxing: a fast, straight punch thrown with the lead hand (the left hand for orthodox boxers). It measures distance, sets up every combination and keeps an opponent busy, so it is the punch boxers throw most.",
    steps: [
      "Start in your stance, hands up, chin down.",
      "Extend the lead hand straight out from the chin, turning the palm down as the arm straightens.",
      "Push slightly off the back foot so the punch has weight; let the lead foot step in for distance if needed.",
      "Keep the rear hand glued to your cheek.",
      "Snap the hand straight back to your face along the same line.",
    ],
    mistakes: ["Dropping the lead hand on the way back", "Pushing the punch instead of snapping it", "Leaning the head forward over the lead foot", "Letting the rear hand drift off the chin"],
    drill: "Three rounds of jab only: single jabs, double jabs, then jab-step-jab. Ringwise counts each one so you can beat your total next time.",
  },
  {
    slug: "cross",
    name: "Cross",
    number: "2",
    title: "How to Throw a Cross: Boxing Technique Guide | Ringwise",
    meta: "The cross is punch number 2: a straight power punch with the rear hand. Learn hip rotation, pivot and the mistakes that cost you.",
    img: "/img/learn/learn-cross.jpg",
    summary: "The cross is punch number 2: a straight power punch thrown with the rear hand. The power comes from the rear foot pivoting and the hips and shoulders turning, and it usually follows the jab as the 1-2.",
    steps: [
      "From your stance, pivot the rear foot so the heel turns out.",
      "Turn the hips and shoulders toward the target.",
      "Drive the rear hand straight from the chin, palm down at full extension.",
      "Keep the lead hand up to protect the chin.",
      "Return the hand straight back and reset your feet.",
    ],
    mistakes: ["No rear-foot pivot, so the punch is all arm", "Over-reaching and losing balance", "Dropping the lead hand as the cross goes out", "Looping the punch wide instead of straight"],
    drill: "Two rounds of 1-2s at a steady pace, then one round of 1-2-1-2 bursts. Watch your top speed in the round summary.",
  },
  {
    slug: "hook",
    name: "Hook",
    number: "3 / 4",
    title: "How to Throw a Hook: Boxing Technique Guide | Ringwise",
    meta: "Hooks are punches 3 (lead) and 4 (rear): short, curved power shots. Learn the elbow angle, pivot and how to stay protected.",
    img: "/img/learn/learn-hook.jpg",
    summary: "A hook is a short, curved punch to the side of the head or body. The lead hook is number 3 and the rear hook is number 4. The arm stays bent at about 90 degrees and the power comes from turning the hips and pivoting the foot, not from swinging the arm.",
    steps: [
      "Keep the elbow bent at roughly 90 degrees, level with the fist.",
      "Pivot the lead foot (for the lead hook) and turn the hips through.",
      "Let the shoulder and arm turn as one unit, fist horizontal or thumb up.",
      "Keep the other hand tight to your face.",
      "Turn back to your stance; don't follow the punch around.",
    ],
    mistakes: ["Winding up and telegraphing the punch", "Opening the elbow so the hook becomes a swing", "Over-rotating and losing balance", "Dropping the rear hand during the lead hook"],
    drill: "1-2-3 for two rounds, then 1-2-3-2. Ringwise labels each hook so you can check you aren't sneaking in extra jabs.",
  },
  {
    slug: "uppercut",
    name: "Uppercut",
    number: "5 / 6",
    title: "How to Throw an Uppercut: Boxing Technique Guide | Ringwise",
    meta: "Uppercuts are punches 5 (lead) and 6 (rear): rising shots from short range. Learn the knee dip, hip drive and how to stay safe.",
    img: "/img/learn/learn-uppercut.jpg",
    summary: "An uppercut is a rising punch thrown from close range to the chin or body. The lead uppercut is number 5 and the rear uppercut is number 6. It gets its power from a small knee dip and the legs and hips driving up, with the palm facing you.",
    steps: [
      "Dip slightly at the knees on the side of the punch.",
      "Drive up with the legs and turn the hips.",
      "Bring the fist up close to your body, palm facing you, elbow bent.",
      "Stop at chin height; don't swing past your own head.",
      "Return to guard straight away.",
    ],
    mistakes: ["Dropping the hand low before the punch", "Throwing from too far away", "Leaning back as the punch goes up", "Swinging the arm instead of driving with the legs"],
    drill: "Alternate 5-6 uppercuts for one round, then 1-2-5-2. Keep the punches short and tight.",
  },
  {
    slug: "slip",
    name: "Slip",
    title: "How to Slip a Punch: Boxing Defense Guide | Ringwise",
    meta: "Slipping moves your head just off the line of a straight punch so it misses. Learn the movement, mistakes and a counter drill.",
    img: "/img/learn/learn-slip.jpg",
    summary: "A slip is a small head movement that takes your head just off the line of a straight punch so it misses, while leaving you in range to counter. You turn the shoulders and bend slightly at the knees, keeping your eyes on the opponent.",
    steps: [
      "Stay in your stance with hands up.",
      "Rotate the shoulders and shift weight slightly to one side, bending the knees.",
      "Move the head only a few centimeters off the centre line.",
      "Keep your eyes on the opponent.",
      "Return to centre or counter straight away.",
    ],
    mistakes: ["Moving the head too far and losing balance", "Bending at the waist instead of the knees", "Dropping the hands while slipping", "Looking at the floor"],
    drill: "Jab, slip right, cross. Then cross, slip left, hook. In Fight mode, slip the punches that come back to keep your health.",
  },
  {
    slug: "boxing-combos",
    name: "Combos",
    title: "Boxing Combo Numbers Explained (1 to 6) | Ringwise",
    meta: "Boxing punch numbers: 1 jab, 2 cross, 3 lead hook, 4 rear hook, 5 lead uppercut, 6 rear uppercut. Plus 6 combos from beginner to advanced.",
    img: "/img/learn/learn-combo.jpg",
    summary: "Boxers call combinations by number: 1 is the jab, 2 the cross, 3 the lead hook, 4 the rear hook, 5 the lead uppercut and 6 the rear uppercut. So a 1-2-3 is jab, cross, lead hook. Coaches add letters for defense, such as S for a slip.",
    steps: [
      "Level 1: 1-1 (double jab)",
      "Level 2: 1-1-2 (double jab, cross)",
      "Level 3: 1-1-2-1",
      "Level 4: 1-1-2-1-2",
      "Level 5: 1-1-2-1-2-3",
      "Level 6: 1-1-2-1-2-3, slip, 5",
    ],
    mistakes: ["Rushing a long combo and losing form", "Forgetting to return the hands between punches", "Ending a combo standing still in front of the opponent"],
    drill: "Climb the ladder above: one round per level, and only move up when the last level stays clean. Ringwise's combo calls use the same numbers.",
  },
];
