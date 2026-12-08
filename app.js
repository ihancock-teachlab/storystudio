import { html, render, Component } from "./vendor/htm-preact.js";

var SS_FONTS = {
  lexend: "Lexend, system-ui, sans-serif",
  andika: "Andika, system-ui, sans-serif",
  comic: "'Comic Neue', 'Comic Sans MS', system-ui, sans-serif",
  atkinson: "'Atkinson Hyperlegible', system-ui, sans-serif",
  patrick: "'Patrick Hand', 'Comic Neue', system-ui, sans-serif",
  literata: "Literata, Georgia, serif"
};
var SS_TYPES = {
  narrative: "Personal Narrative",
  howto: "How-To Instructions",
  bio: "Biography",
  creative: "Creative Story"
};
var SS_GRADES = ["K", "1", "2", "3", "4", "5", "6", "7"];

var SS_ANIMALS = [
  {
  "id": "fox",
  "name": "Fox",
  "body": "#D2692F",
  "line": "#7A3714",
  "legFar": "#2E221C",
  "leg": "#3A2A22",
  "mark": "#FBF3EA",
  "inner": "#3A2A22",
  "shade": "rgba(90,30,0,.22)",
  "eye": "#2A1A0E",
  "pupilRx": 1.6,
  "nose": "#1E1612",
  "tail": "M30 46 C 18 44 7 50 2 60 C 0 67 5 71 11 68 C 19 64 25 57 32 53 Z",
  "tailMark": "M2 60 C 0 67 5 71 11 68 C 8 65 6 62 5 57 Z",
  "tailMarkColor": "#FBF3EA",
  "tailLine": "M0 0",
  "tailLineColor": "#000",
  "tailLineW": 0,
  "legBF": "M40 56 Q 38 68 42 74 L 42 86 L 47 86 L 47 74 Q 50 66 50 56 Z",
  "legFF": "M74 54 L 75 86 L 80 86 L 81 54 Z",
  "legBN": "M30 54 Q 27 68 32 74 L 32 86 L 38 86 L 38 74 Q 42 66 42 54 Z",
  "legFN": "M80 54 L 81 86 L 87 86 L 88 54 Z",
  "bodyD": "M26 50 C 26 38 40 34 58 35 C 72 36 80 32 86 24 L 97 30 C 95 40 91 50 85 57 C 77 64 56 63 42 62 C 32 61 26 57 26 50 Z",
  "bodyMark": "M86 38 C 91 44 90 54 84 59 C 80 54 81 45 86 38 Z",
  "bodyShade": "M30 56 C 44 63 68 63 84 57 C 76 63 52 65 36 62 C 33 61 31 59 30 56 Z",
  "stripes": "M0 0",
  "earFar": "M89 21 L 90 5 L 98 17 Z",
  "earNear": "M96 18 L 102 2 L 105 20 Z",
  "earIn": "M98 16 L 101.5 7 L 103 17 Z",
  "head": "M86 24 C 88 16 96 14 102 17 C 106 20 110 27 120 33 C 121.5 35 120.5 37.5 117 38.5 C 110 40.5 102 41.5 96 40 C 90 38 86 32 86 24 Z",
  "headMark": "M99 31 C 106 33 112 35 119 36.5 C 117 39.5 107 41.5 98 39.5 C 96 37 96 33 99 31 Z",
  "mask": "M0 0",
  "brow": "M0 0",
  "eyeX": 100.5,
  "eyeY": 24.5,
  "eyeRx": 2.4,
  "eyeRy": 1.7,
  "noseX": 119.5,
  "noseY": 35,
  "noseR": 2.2,
  "whiskers": "M0 0",
  "earFarColor": "#2E221C",
  "mouthPx": 95,
  "mouthPy": 40,
  "glintX": 101.2,
  "glintY": 23.9
  },
  {
  "id": "bunny",
  "name": "Bunny",
  "body": "#B7A58E",
  "line": "#6E5D48",
  "legFar": "#9C8A73",
  "leg": "#B7A58E",
  "mark": "#F4EEE6",
  "inner": "#E9A7B1",
  "shade": "rgba(70,50,30,.2)",
  "eye": "#1E140C",
  "pupilRx": 2.4,
  "nose": "#D9798A",
  "tail": "M14.5 50 a6.5 6.5 0 1 0 13.0 0 a6.5 6.5 0 1 0 -13.0 0 Z",
  "tailMark": "M0 0",
  "tailMarkColor": "#FFF",
  "tailLine": "M0 0",
  "tailLineColor": "#000",
  "tailLineW": 0,
  "legBF": "M40 64 Q 40 76 38 82 L 38 86 L 52 86 Q 50 82 48 80 Q 50 72 50 64 Z",
  "legFF": "M74 58 L 74 86 L 79 86 L 80 58 Z",
  "legBN": "M28 62 Q 28 76 26 82 L 26 86 L 44 86 Q 42 82 38 80 Q 42 72 42 62 Z",
  "legFN": "M79 58 L 80 86 L 86 86 L 86 58 Z",
  "bodyD": "M22 60 C 18 42 32 30 52 30 C 68 30 80 34 87 40 C 92 47 90 58 82 64 C 68 72 34 74 22 60 Z",
  "bodyMark": "M58 66 C 66 68 76 66 82 62 C 80 68 70 71 60 70 Z",
  "bodyShade": "M24 62 C 36 71 66 72 82 63 C 72 71 40 75 26 66 Z",
  "stripes": "M0 0",
  "earFar": "M90 25 C 86 14 82 4 79 -4 C 78 -7 75 -6 76 -2 C 78 8 82 18 86 28 Z",
  "earNear": "M95 23 C 92 12 90 1 88 -8 C 87 -11 91 -12 92 -9 C 96 0 99 12 100 22 Z",
  "earIn": "M94.5 18 C 92.5 9 91.5 1 90 -6 C 92.5 0 95.5 9 97 19 Z",
  "head": "M81 34 C 83 24 92 20 102 22 C 110 24 114 30 115.5 35 C 116 40 111 44 103 44 C 93 44 83 42 81 34 Z",
  "headMark": "M106 34 C 111 34 115 35 115.5 37 C 115 41 111 43.5 106 43 C 103 41 103 36 106 34 Z",
  "mask": "M0 0",
  "brow": "M0 0",
  "eyeX": 100,
  "eyeY": 29.5,
  "eyeRx": 2.9,
  "eyeRy": 2.7,
  "noseX": 115,
  "noseY": 35.5,
  "noseR": 1.6,
  "whiskers": "M110 37 L 123 34 M110 39 L 123 40",
  "earFarColor": "#B7A58E",
  "mouthPx": 92,
  "mouthPy": 40,
  "glintX": 100.7,
  "glintY": 28.9
  },
  {
  "id": "bear",
  "name": "Bear",
  "body": "#7A4E33",
  "line": "#3E2516",
  "legFar": "#5E3A25",
  "leg": "#6E4530",
  "mark": "#C79B73",
  "inner": "#4A2C1B",
  "shade": "rgba(30,15,5,.25)",
  "eye": "#120A05",
  "pupilRx": 1.8,
  "nose": "#1A0F09",
  "tail": "M16.5 48 a4.5 4.5 0 1 0 9.0 0 a4.5 4.5 0 1 0 -9.0 0 Z",
  "tailMark": "M0 0",
  "tailMarkColor": "#FFF",
  "tailLine": "M0 0",
  "tailLineColor": "#000",
  "tailLineW": 0,
  "legBF": "M38 58 C 36 70 39 78 39 86 L 50 86 C 50 78 52 68 52 58 Z",
  "legFF": "M70 58 C 70 70 70 78 69 86 L 80 86 C 80 78 81 68 80 58 Z",
  "legBN": "M24 56 C 22 70 26 78 26 86 L 38 86 C 38 78 40 68 40 58 Z",
  "legFN": "M78 56 C 78 70 78 78 77 86 L 89 86 C 89 78 90 68 89 56 Z",
  "bodyD": "M20 52 C 18 38 30 30 46 30 C 58 30 66 25 77 25 C 87 25 93 32 95 40 C 97 52 92 62 82 66 C 64 72 36 72 24 64 C 21 61 20 57 20 52 Z",
  "bodyMark": "M0 0",
  "bodyShade": "M22 60 C 36 70 68 71 86 62 C 76 70 42 74 26 66 Z",
  "stripes": "M0 0",
  "earFar": "M85.4 28 a4.6 4.6 0 1 0 9.2 0 a4.6 4.6 0 1 0 -9.2 0 Z",
  "earNear": "M92 26.5 a5 5 0 1 0 10 0 a5 5 0 1 0 -10 0 Z",
  "earIn": "M94.6 26.5 a2.4 2.4 0 1 0 4.8 0 a2.4 2.4 0 1 0 -4.8 0 Z",
  "head": "M86 32 C 91 26 100 27 106 31 C 110 33 116 35 119.5 38.5 C 121 42 118.5 45.5 114 45.5 C 106 46 96 46 90 44 C 85 41 84 35 86 32 Z",
  "headMark": "M104 33.5 C 110 35 116 36.5 119.5 38.5 C 121 42 118.5 45.5 114 45.5 C 108 45.5 104 42 102.5 38 Z",
  "mask": "M0 0",
  "brow": "M0 0",
  "eyeX": 101,
  "eyeY": 33,
  "eyeRx": 1.8,
  "eyeRy": 1.8,
  "noseX": 118.6,
  "noseY": 39,
  "noseR": 2.4,
  "whiskers": "M0 0",
  "earFarColor": "#7A4E33",
  "mouthPx": 94,
  "mouthPy": 44,
  "glintX": 101.7,
  "glintY": 32.4
  },
  {
  "id": "cat",
  "name": "Cat",
  "body": "#8A8F99",
  "line": "#474C56",
  "legFar": "#6F747E",
  "leg": "#8A8F99",
  "mark": "#EEF0F3",
  "inner": "#E9A7B1",
  "shade": "rgba(20,25,35,.22)",
  "eye": "#8DA24A",
  "pupilRx": 0.7,
  "nose": "#D9798A",
  "tail": "M30 46 C 18 44 11 35 11 24 C 11 15 16 9 21 9 C 24 10 23 14 21 16 C 17 20 17 30 22 36 C 26 40 30 42 33 44 Z",
  "tailMark": "M0 0",
  "tailMarkColor": "#FFF",
  "tailLine": "M12 22 L 18 24 M14 31 L 20 30 M19 39 L 24 36",
  "tailLineColor": "#5A5F69",
  "tailLineW": 2.6,
  "legBF": "M40 56 Q 38 68 42 74 L 42 86 L 47 86 L 47 74 Q 50 66 50 56 Z",
  "legFF": "M73 54 L 74 86 L 79 86 L 80 54 Z",
  "legBN": "M30 54 Q 27 68 32 74 L 32 86 L 38 86 L 38 74 Q 42 66 42 54 Z",
  "legFN": "M79 54 L 80 86 L 86 86 L 87 54 Z",
  "bodyD": "M26 50 C 26 40 38 36 54 37 C 68 38 78 36 84 31 L 93 36 C 93 46 89 55 81 59 C 67 64 44 64 34 61 C 28 59 26 55 26 50 Z",
  "bodyMark": "M82 42 C 87 46 87 54 81 58 C 78 53 79 46 82 42 Z",
  "bodyShade": "M30 56 C 44 62 68 63 82 58 C 72 63 50 65 36 62 Z",
  "stripes": "M44 38 C 46 42 46 46 44 50 M53 38 C 55 42 55 47 53 51 M62 38 C 64 42 64 47 62 51 M71 37 C 73 41 73 45 71 49",
  "earFar": "M86 22 L 87 7 L 95 17 Z",
  "earNear": "M98 16 L 106 4 L 108 21 Z",
  "earIn": "M100 15 L 105 8 L 106 17 Z",
  "head": "M84 30 C 84 20 92 15 100 16 C 108 17 113 23 114.5 29 C 115.5 34 111 38.5 104 39.5 C 96 40.5 88 38.5 85.5 35 Z",
  "headMark": "M104 31 C 109 30 114 30 114.5 32 C 114 37 109 39 104 39 C 101 37 101 33 104 31 Z",
  "mask": "M0 0",
  "brow": "M0 0",
  "eyeX": 104,
  "eyeY": 25.5,
  "eyeRx": 2.6,
  "eyeRy": 2.0,
  "noseX": 114,
  "noseY": 30.5,
  "noseR": 1.5,
  "whiskers": "M108 33 L 123 30 M108 35 L 123 36",
  "earFarColor": "#8A8F99",
  "mouthPx": 91,
  "mouthPy": 37,
  "glintX": 104.7,
  "glintY": 24.9
  },
  {
  "id": "mouse",
  "name": "Mouse",
  "body": "#9C958C",
  "line": "#55504A",
  "legFar": "#D9A9AE",
  "leg": "#E3B6BB",
  "mark": "#EDE8E1",
  "inner": "#E9A7B1",
  "shade": "rgba(40,30,20,.2)",
  "eye": "#0E0A08",
  "pupilRx": 2.2,
  "nose": "#D9798A",
  "tail": "M0 0",
  "tailMark": "M0 0",
  "tailMarkColor": "#FFF",
  "tailLine": "M30 66 C 16 72 10 82 1 76",
  "tailLineColor": "#D9A9AE",
  "tailLineW": 2.6,
  "legBF": "M40 70 L 40 86 L 46 86 L 46 70 Z",
  "legFF": "M74 68 L 74 86 L 79 86 L 79 68 Z",
  "legBN": "M32 68 L 31 86 L 38 86 L 39 68 Z",
  "legFN": "M79 68 L 80 86 L 85 86 L 85 68 Z",
  "bodyD": "M30 66 C 26 52 38 42 56 42 C 72 42 84 46 90 54 C 94 62 90 70 80 73 C 64 78 40 78 32 72 C 31 70 30 68 30 66 Z",
  "bodyMark": "M50 74 C 60 76 72 75 80 72 C 76 77 62 78 52 77 Z",
  "bodyShade": "M32 70 C 46 77 70 77 86 69 C 78 76 50 80 34 74 Z",
  "stripes": "M0 0",
  "earFar": "M83.5 40 a7.5 7.5 0 1 0 15.0 0 a7.5 7.5 0 1 0 -15.0 0 Z",
  "earNear": "M88.5 37 a9 9 0 1 0 18 0 a9 9 0 1 0 -18 0 Z",
  "earIn": "M91.5 37 a6 6 0 1 0 12 0 a6 6 0 1 0 -12 0 Z",
  "head": "M84 50 C 86 42 94 40 100 42 C 108 45 114 50 120 54 C 121 56.5 117 59 110 59 C 100 60 90 60 86 57 C 84.5 55 84 53 84 50 Z",
  "headMark": "M108 53 C 113 54 117 55 120 55 C 118 58 113 59 108 58.5 Z",
  "mask": "M0 0",
  "brow": "M0 0",
  "eyeX": 102,
  "eyeY": 47.5,
  "eyeRx": 2.2,
  "eyeRy": 2.2,
  "noseX": 120.2,
  "noseY": 54.6,
  "noseR": 1.7,
  "whiskers": "M113 55 L 124 51 M113 57 L 124 58",
  "earFarColor": "#9C958C",
  "mouthPx": 95,
  "mouthPy": 56,
  "glintX": 102.7,
  "glintY": 46.9
  },
  {
  "id": "raccoon",
  "name": "Raccoon",
  "body": "#848488",
  "line": "#3E3E44",
  "legFar": "#38383E",
  "leg": "#45454C",
  "mark": "#F0EFEC",
  "inner": "#45454C",
  "shade": "rgba(20,20,25,.22)",
  "eye": "#0C0C0E",
  "pupilRx": 2.0,
  "nose": "#141416",
  "tail": "M26 48 C 15 50 7 58 4 68 C 3 73 8 76 13 72 C 19 64 25 58 31 55 Z",
  "tailMark": "M0 0",
  "tailMarkColor": "#FFF",
  "tailLine": "M7 58 L 15 62 M5 66 L 11 69 M12 52 L 19 57 M19 48 L 24 54",
  "tailLineColor": "#2E2E33",
  "tailLineW": 3.4,
  "legBF": "M36 58 C 35 70 38 78 38 86 L 47 86 C 47 78 49 68 49 58 Z",
  "legFF": "M70 58 C 70 70 70 78 70 86 L 78 86 C 78 78 79 68 78 58 Z",
  "legBN": "M24 56 C 22 70 26 78 26 86 L 35 86 C 35 78 38 68 38 58 Z",
  "legFN": "M78 56 C 78 70 78 78 78 86 L 87 86 C 87 78 88 68 87 56 Z",
  "bodyD": "M22 54 C 20 40 32 31 50 31 C 62 31 72 28 80 31 C 88 34 92 40 92 48 C 92 58 86 64 76 66 C 60 70 36 70 26 64 C 23 61 22 58 22 54 Z",
  "bodyMark": "M0 0",
  "bodyShade": "M24 61 C 38 69 66 70 84 62 C 74 69 42 72 28 66 Z",
  "stripes": "M0 0",
  "earFar": "M87 29 C 86 22 88 17 91 16 C 94 18 95 23 94 27 Z",
  "earNear": "M94 25 C 94 18 97 13 100.5 13 C 103.5 15 103.5 21 101.5 25 Z",
  "earIn": "M96.5 23 C 96.5 18.5 98.5 15.5 100.5 15.5 C 102 17.5 101.5 21 100 23.5 Z",
  "head": "M84 34 C 86 26 94 22 102 24 C 108 26 112 30 118.5 35.5 C 120 38.5 117 41 112 41 C 104 42 94 42 88 40 C 85 38 84 36 84 34 Z",
  "headMark": "M102 35 C 108 35.5 114 36 118.5 36.5 C 118 40 112 41.5 105 41 C 102 39.5 101 37 102 35 Z",
  "mask": "M89 31 C 95 27 104 27 111 32.5 C 107 36.5 99 36.5 95 34.5 C 92 35 89 34 89 31 Z",
  "brow": "M91 27.5 C 97 23.5 106 25 112 30 C 105 27.8 98 27.2 91 29.2 Z",
  "eyeX": 101,
  "eyeY": 31.2,
  "eyeRx": 2.1,
  "eyeRy": 2.0,
  "noseX": 118.4,
  "noseY": 36.6,
  "noseR": 2.0,
  "whiskers": "M0 0",
  "earFarColor": "#848488",
  "mouthPx": 94,
  "mouthPy": 41,
  "glintX": 101.7,
  "glintY": 30.6
  }
  ];

var SS_STOP = {};
("a an the and or but nor if of to in on at by for with from up down out off over under into onto about as is am are was were be been being i me my mine myself we us our ours you your yours he him his she her hers it its they them their theirs this that these those there here what when where who whom whose why how which do does did done doing have has had having not no yes can can't could couldn't will won't would wouldn't should shall may might must also all any some each every both one two three four five six seven eight nine ten than because while until after before again once only own same other such into through during above below between more most less it's i'm i'll i've i'd you're we're they're he's she's that's there's don't didn't doesn't isn't wasn't aren't weren't let's let first second third last next step steps finally into upon onto get gets").split(" ").forEach(function (w) { SS_STOP[w] = true; });

var SS_WATCH = {
  very: "Swap “very + word” for one strong word: very big → enormous, very happy → thrilled.",
  really: "Try truly, seriously, or pick a stronger word and drop “really”.",
  good: "Try great, excellent, helpful, delicious, kind. Which one fits?",
  nice: "Try kind, friendly, pleasant, lovely, cozy.",
  said: "Try whispered, shouted, asked, explained, giggled, groaned.",
  then: "Try next, after that, later, soon, a moment later.",
  so: "Try because, as a result, that’s why.",
  like: "Try such as, love, enjoy, similar to.",
  fun: "Try exciting, thrilling, silly, enjoyable.",
  went: "Try ran, raced, wandered, hurried, travelled, crept.",
  got: "Try grabbed, found, received, earned, became.",
  big: "Try huge, giant, enormous, massive, towering.",
  little: "Try tiny, small, miniature, teeny.",
  cool: "Try fascinating, impressive, chilly. What do you really mean?",
  awesome: "Try incredible, spectacular, impressive.",
  amazing: "Try incredible, astonishing, unforgettable.",
  stuff: "Name the real thing! What is the stuff?",
  things: "Name the real things! What are they?",
  thing: "Name the real thing! What is it?",
  bad: "Try terrible, awful, dangerous, disappointing.",
  happy: "Try thrilled, delighted, proud, cheerful, glad.",
  sad: "Try upset, gloomy, disappointed, heartbroken.",
  great: "Try excellent, terrific, fantastic, wonderful.",
  just: "Read the sentence without it. Often you don’t need “just”.",
  pretty: "Try rather, quite, fairly — or a stronger word.",
  lot: "Try many, plenty of, tons of, loads of.",
  suddenly: "Try all at once, without warning, in a flash.",
  saw: "Try spotted, noticed, glimpsed, watched, stared at.",
  looked: "Try peeked, glanced, stared, gazed, peered.",
  ran: "Try dashed, sprinted, raced, bolted, scampered."
};

var SS_LIMITS = { k2: { watch: 3, content: 4, win: 50 }, g34: { watch: 2, content: 3, win: 60 }, g57: { watch: 2, content: 3, win: 70 } };

var SS_HINTS = {
  narrative: {
    k2: {
      plan: [["Pick one time", "Think of ONE time something happened to you. Just one!\nLike the time you lost a tooth."],
             ["Beginning", "Who was there?\nWhere were you?"],
             ["Middle", "What happened?\nTell it in order, like a movie."],
             ["End", "How did it end?\nHow did you feel?"],
             ["Use your senses", "What did you see, hear, smell or feel?\nPut one in your story."]],
      words: [["Order words", "First…\nNext…\nAfter that…\nAt the end…"],
              ["Feeling words", "excited, scared, proud, surprised, silly, nervous"],
              ["Story starters", "One day I…\nI will never forget when…\nI felt so ___ when…"],
              ["Check your work", "Does each sentence start with a capital?\nDoes it end with . ! or ?"]]
    },
    g34: {
      plan: [["Seed, not pumpkin", "Zoom in on one small moment.\n“My summer” is a pumpkin. “The moment I jumped off the dock” is a seed. Write the seed!"],
             ["Hook your reader", "Start with a sound (Splash!), a question, or someone talking.\nDon’t start with “One day”."],
             ["Tell it in order", "Beginning: who, where, when.\nMiddle: what happened, step by step.\nEnd: how it finished."],
             ["Slow down the big part", "Stretch the most important moment over 3–4 sentences.\nWhat did you see, hear, think and feel right then?"],
             ["End with a thought", "What did you learn?\nHow did you feel after?\nWhat do you think about it now?"]],
      words: [["Time words", "Suddenly, A moment later, Before I knew it, Meanwhile, Finally"],
              ["Show, don’t tell", "Instead of “I was scared” try:\n“My hands shook and my heart thumped.”"],
              ["Strong verbs", "went → raced, crept, wandered\nsaid → whispered, shouted\ngot → grabbed, earned"],
              ["Talking in stories", "Put the spoken words in quotation marks.\n“Watch out!” yelled my brother."]]
    },
    g57: {
      plan: [["Choose a moment of change", "Pick a small moment that changed you or taught you something. Narrow it to minutes, not days."],
             ["Lead with craft", "Open in the middle of the action, with dialogue, or with a sharp setting detail."],
             ["Control the pace", "Summarize the less important parts. Slow the key moment down with sensory detail and thoughts."],
             ["Show your inner voice", "Include what you were thinking, not only what you did.\nReaders connect to thoughts."],
             ["Reflect at the end", "Connect the moment to who you are now. What do you understand that you didn’t before?"]],
      words: [["Transitions", "Moments later, Without warning, By the time, Eventually, Looking back"],
              ["Precise language", "Swap general words for specific ones: “a dog” → “a soaking-wet golden retriever”."],
              ["Figurative language", "Use a simile or metaphor where it helps the reader see.\nOne strong one beats five weak ones."],
              ["Vary sentences", "Mix short punchy sentences with longer ones.\nStart sentences in different ways."]]
    }
  },
  howto: {
    k2: {
      plan: [["Name it", "Write a title: How to ___.\nExample: How to Make a Sandwich"],
             ["What you need", "Make a list of what you need.\nUse the dot button for a list."],
             ["Steps in order", "Tell each step one at a time.\nUse the number button."],
             ["The end", "Tell how it ends.\nNow you can…"]],
      words: [["Bossy verbs", "Start steps with a bossy word:\nPut, Cut, Mix, Fold, Pour, Draw"],
              ["Order words", "First, Next, Then, Last"],
              ["Be careful", "Is anything tricky?\nWrite: Be careful! …"]]
    },
    g34: {
      plan: [["Introduce your topic", "Tell the reader what they will make or do, and why it’s worth it."],
             ["Materials list", "List everything they need before they start.\nUse bullets so it’s easy to read."],
             ["Numbered steps", "One action per step.\nStart each step with a bossy (action) verb."],
             ["Tips and warnings", "Add a Tip: or Be careful: where a reader might get stuck."],
             ["Finish strong", "Tell them what they should have at the end and how to enjoy or use it."]],
      words: [["Action verbs", "Fold, stir, pour, measure, attach, trace, slide, press"],
              ["Exact amounts", "Not “some water”, but “250 mL of water”.\nNot “a while”, but “5 minutes”."],
              ["Transitions", "First, Next, After that, While you wait, Finally"],
              ["Check it", "Could someone follow your steps without asking you a question?"]]
    },
    g57: {
      plan: [["Know your audience", "Who is reading? A beginner needs more detail than an expert."],
             ["Purpose and overview", "Open with what the process achieves and roughly how long it takes."],
             ["Materials with quantities", "List items with exact amounts and sizes."],
             ["Precise steps", "One action per step, in logical order. Combine nothing that could confuse."],
             ["Troubleshooting", "Add an “If ___ happens, try ___” section for common problems."]],
      words: [["Precise verbs", "whisk, crease, secure, align, trim, rinse, calibrate"],
              ["Adverbs of manner", "gently, firmly, slowly, evenly, carefully"],
              ["Conditionals", "If the mixture is too thick, add…\nOnce the glue dries, …"],
              ["Clarity check", "Remove extra words. Each step should be clear on the first read."]]
    }
  },
  bio: {
    k2: {
      plan: [["Who is your person?", "Write their name.\nWhy did you pick them?"],
             ["When they were little", "Where were they born?\nWhat were they like as a kid?"],
             ["Big thing they did", "What is one important thing they did?"],
             ["Why they matter", "Why should we remember them?"]],
      words: [["Sentence starters", "___ was born in…\nWhen ___ grew up…\n___ is important because…"],
              ["Use he, she or they", "Use their name, then he, she or they so you don’t say the name every time."],
              ["Facts", "A fact is true. Check it in a book or with your teacher."]]
    },
    g34: {
      plan: [["Hook and introduce", "Start with an interesting fact or question, then say who the person is."],
             ["Early life", "Where and when were they born? What was their childhood like?"],
             ["Big achievements", "Tell their important work in time order."],
             ["Challenges", "What problems did they face? How did they keep going?"],
             ["Why they are remembered", "How did they change things? What do you think of them?"]],
      words: [["Time words", "In 1980, As a child, A few years later, Later in life, Today"],
              ["Avoid repeating the name", "Use he, she, they, or a label like “the young athlete”."],
              ["Fact or opinion?", "Facts can be checked. Opinions start with I think or I believe."],
              ["Sources", "According to…\nIn the book ___, it says…"]]
    },
    g57: {
      plan: [["Main idea", "State why this person matters in one clear sentence near the start."],
             ["Organize by time or theme", "Group events into early life, turning points and legacy."],
             ["Turning points", "Show the moments that changed the direction of their life."],
             ["Use evidence", "Include a short quote or specific fact, and name where it came from."],
             ["Legacy and evaluation", "Explain their impact today and give your own reasoned view."]],
      words: [["Precise verbs", "pioneered, advocated, established, overcame, inspired"],
              ["Transitions", "Consequently, Despite, Eventually, In response, As a result"],
              ["Vary references", "Alternate the name with descriptors: “the scientist”, “the young activist”."],
              ["Citing", "Name your source: According to a 2019 article in…"]]
    }
  },
  creative: {
    k2: {
      plan: [["Character", "Who is in your story?\nA person, an animal, a robot?"],
             ["Setting", "Where does it happen?\nThe beach? Space? A castle?"],
             ["Problem", "What goes wrong?"],
             ["Try to fix it", "What does your character do?"],
             ["The end", "How does it end?\nIs everyone happy?"]],
      words: [["Story starters", "Once upon a time…\nOne sunny day…\nLong ago…"],
              ["Order words", "First, Then, Suddenly, In the end"],
              ["Describe it", "Use colour, size and feeling words:\na huge, shiny, purple dragon"]]
    },
    g34: {
      plan: [["A character who wants something", "What does your main character want? That want drives the story."],
             ["Paint the setting", "Use 2–3 sense details so the reader can picture the place."],
             ["Make the problem grow", "Things should get harder before they get better."],
             ["The big moment", "The exciting part where the problem is faced. Slow it down."],
             ["Solve it", "How is the problem solved? How has your character changed?"]],
      words: [["Instead of said", "whispered, shouted, giggled, groaned, muttered, asked"],
              ["Similes", "as quiet as a mouse\nran like the wind\nInvent your own!"],
              ["Sense details", "What can your character see, hear, smell, taste and feel?"],
              ["Transitions", "Suddenly, Meanwhile, Just then, The next morning"]]
    },
    g57: {
      plan: [["Goal and flaw", "Give your main character a clear goal and a weakness that gets in the way."],
             ["Conflict", "Choose the conflict: character vs. character, nature, self or society."],
             ["Rising action", "Raise the stakes in two or three steps."],
             ["Climax and resolution", "Make the climax the turning point. Resolve the conflict in a way that fits."],
             ["Theme", "What message or idea sits underneath your story?"]],
      words: [["Show, don’t tell", "Reveal feelings through actions, dialogue and body language."],
              ["Figurative language", "Metaphor, personification, imagery: use them with purpose."],
              ["Sentence variety", "Start with a verb, a sound, a time phrase or dialogue."],
              ["Point of view", "Pick first or third person and stay consistent."]]
    }
  }
};

var SS_PH = {
  narrative: { k2: "Write about one time something happened to you…", other: "Start with a hook that pulls your reader into your moment…" },
  howto: { k2: "First, …", other: "Tell your reader what they will make, then list what they need…" },
  bio: { k2: "___ was born in…", other: "Start with an interesting fact about your person…" },
  creative: { k2: "Once upon a time…", other: "Begin your story in a way that makes readers want more…" }
};
var SS_TITLE_PH = { narrative: "My story title", howto: "How to …", bio: "Who is your person?", creative: "Story title" };

function ssBand(g) { if (g === "K" || g === "1" || g === "2") return "k2"; if (g === "3" || g === "4") return "g34"; return "g57"; }

class App extends Component {
  constructor(props) {
    super(props);
    var saved = {};
    try { saved = JSON.parse(window.localStorage.getItem("storyStudio.v1") || "{}") || {}; } catch (e) { saved = {}; }
    this.drafts = saved.drafts || {};
    this.state = {
      screen: "start", grade: saved.grade || null, type: saved.type || null, animal: saved.animal || null,
      font: saved.font || "lexend", size: saved.size || 20, spacing: saved.spacing || 2, align: saved.align || "left",
      title: "", text: "", open: {}, showSend: false, copyMsg: "", copyOk: true,
      target: null, walker: null, prints: [], scars: [], eaten: []
    };
    this.alive = true;
    this.hist = [""]; this.hIdx = 0; this.sel = [0, 0]; this.busy = false;
    this.ta = null; this.mirror = null; this.tSpan = null; this.overlay = null; this.paper = null;
    this.printsArr = []; this.scarsArr = []; this.printId = 0; this.counts = {};
  }
  componentWillUnmount() {
    this.alive = false;
    clearTimeout(this.idleT); clearTimeout(this.histT); clearTimeout(this.clearT); clearTimeout(this.tearT); clearTimeout(this.saveT);
    if (this.raf) cancelAnimationFrame(this.raf);
  }

  /* ---------- persistence ---------- */
  save() {
    var s = this.state;
    if (s.type) this.drafts[s.type] = { title: s.title, text: s.text };
    try {
      window.localStorage.setItem("storyStudio.v1", JSON.stringify({ grade: s.grade, type: s.type, animal: s.animal, font: s.font, size: s.size, spacing: s.spacing, align: s.align, drafts: this.drafts }));
    } catch (e) {}
  }
  saveSoon() { clearTimeout(this.saveT); this.saveT = setTimeout(() => this.save(), 500); }

  /* ---------- navigation ---------- */
  enterWrite() {
    var d = this.drafts[this.state.type] || { title: "", text: "" };
    this.hist = [d.text]; this.hIdx = 0;
    this.printsArr = []; this.scarsArr = [];
    this.setState({ screen: "write", title: d.title || "", text: d.text || "", open: {}, eaten: [], walker: null, prints: [], scars: [], target: null }, () => {
      this.saveSoon();
      if (this.ta) { try { this.ta.focus(); var n = this.ta.value.length; this.ta.setSelectionRange(n, n); } catch (e) {} }
    });
  }

  /* ---------- text editing ---------- */
  setText(v, caret, noHist) {
    this.setState({ text: v }, () => {
      if (caret != null && this.ta) { try { this.ta.setSelectionRange(caret, caret); this.sel = [caret, caret]; } catch (e) {} }
    });
    if (!noHist) this.queueHist(v);
    this.saveSoon();
    this.queueCheck();
  }
  queueHist(v) {
    clearTimeout(this.histT);
    this.histT = setTimeout(() => this.commitHist(v), 600);
  }
  commitHist(v) {
    if (v === this.hist[this.hIdx]) return;
    this.hist = this.hist.slice(0, this.hIdx + 1); this.hist.push(v);
    if (this.hist.length > 150) this.hist.shift();
    this.hIdx = this.hist.length - 1;
  }
  undo() {
    clearTimeout(this.histT); this.commitHist(this.state.text);
    if (this.hIdx <= 0) return;
    this.hIdx--; var v = this.hist[this.hIdx];
    this.setText(v, v.length, true);
    if (this.ta) this.ta.focus();
  }
  redo() {
    if (this.hIdx >= this.hist.length - 1) return;
    this.hIdx++; var v = this.hist[this.hIdx];
    this.setText(v, v.length, true);
    if (this.ta) this.ta.focus();
  }
  lineRange() {
    var v = this.state.text, a = this.sel[0], b = this.sel[1];
    var start = v.lastIndexOf("\n", a - 1) + 1;
    var endNl = v.indexOf("\n", Math.max(b - (b > a && v.charAt(b - 1) === "\n" ? 1 : 0), start));
    var end = endNl === -1 ? v.length : endNl;
    return [start, end];
  }
  transformLines(fn) {
    var v = this.state.text, r = this.lineRange();
    var lines = v.slice(r[0], r[1]).split("\n");
    var out = fn(lines).join("\n");
    var nv = v.slice(0, r[0]) + out + v.slice(r[1]);
    this.setText(nv, r[0] + out.length);
    if (this.ta) this.ta.focus();
  }
  toggleList(kind) {
    var re = kind === "bullet" ? /^(\s*)• / : /^(\s*)\d+\. /;
    this.transformLines((lines) => {
      var all = lines.every((l) => re.test(l) || l.trim() === "");
      var n = 0;
      return lines.map((l) => {
        if (all) return l.replace(re, "$1");
        var clean = l.replace(/^(\s*)(• |\d+\. )/, "$1");
        if (clean.trim() === "" && lines.length > 1) return clean;
        var m = clean.match(/^(\s*)/)[1];
        n++;
        return m + (kind === "bullet" ? "• " : n + ". ") + clean.slice(m.length);
      });
    });
  }
  indent(dir) {
    this.transformLines((lines) => lines.map((l) => dir > 0 ? "    " + l : l.replace(/^ {1,4}/, "")));
  }
  onKey(e) {
    var ta = e.target;
    var mod = e.ctrlKey || e.metaKey;
    if (mod && (e.key === "z" || e.key === "Z")) { e.preventDefault(); if (e.shiftKey) this.redo(); else this.undo(); return; }
    if (mod && (e.key === "y" || e.key === "Y")) { e.preventDefault(); this.redo(); return; }
    if (e.key !== "Enter" || e.shiftKey || ta.selectionStart !== ta.selectionEnd) return;
    var v = ta.value, pos = ta.selectionStart;
    var ls = v.lastIndexOf("\n", pos - 1) + 1;
    var line = v.slice(ls, pos);
    var m = line.match(/^(\s*)(•|\d+\.) /);
    if (!m) return;
    e.preventDefault();
    if (line.trim() === m[2]) {
      this.setText(v.slice(0, ls) + v.slice(pos), ls);
    } else {
      var prefix = m[2] === "•" ? m[1] + "• " : m[1] + (parseInt(m[2], 10) + 1) + ". ";
      this.setText(v.slice(0, pos) + "\n" + prefix + v.slice(pos), pos + 1 + prefix.length);
    }
  }

  /* ---------- overused-word detection ---------- */
  limits() {
    var L = SS_LIMITS[ssBand(this.state.grade || "4")];
    var extra = this.state.type === "howto" ? 2 : this.state.type === "bio" ? 1 : 0;
    return { watch: L.watch, content: L.content + extra, win: L.win };
  }
  findOveruse() {
    var text = this.state.text, caret = this.ta ? this.ta.selectionStart : text.length;
    var re = /[A-Za-z][A-Za-z'’]*/g, m, words = [];
    while ((m = re.exec(text))) words.push({ w: m[0], s: m.index, e: m.index + m[0].length });
    if (!words.length) return null;
    var L = this.limits();
    var titleWords = {};
    (this.state.title.toLowerCase().match(/[a-z'’]+/g) || []).forEach((w) => { titleWords[w] = true; });
    var norms = words.map((wd) => wd.w.toLowerCase().replace(/’/g, "'").replace(/'s$/, ""));
    // names: words that are capitalized every time they appear
    var lowerSeen = {};
    words.forEach((wd, k) => { if (/^[a-z]/.test(wd.w)) lowerSeen[norms[k]] = true; });
    var seen = {}, best = null;
    for (var k = 0; k < words.length; k++) {
      var wd = words[k], n = norms[k];
      var watch = Object.prototype.hasOwnProperty.call(SS_WATCH, n);
      if (!watch) {
        if (SS_STOP[n] || n.length < 4 || titleWords[n] || !lowerSeen[n]) continue;
      }
      var list = seen[n] || (seen[n] = []);
      list.push(k);
      while (list.length && k - list[0] >= L.win) list.shift();
      var allow = watch ? L.watch : L.content;
      var complete = wd.e < text.length && !(caret >= wd.s && caret <= wd.e);
      if (list.length > allow && complete) best = { word: wd.w, s: wd.s, e: wd.e, norm: n, watch: watch, count: list.length };
    }
    return best;
  }
  queueCheck() {
    clearTimeout(this.idleT);
    this.idleT = setTimeout(() => this.check(), 1100);
  }
  check() {
    if (!this.alive || this.busy || this.state.screen !== "write" || this.state.showSend) return;
    var c = this.findOveruse();
    if (c) this.startEat(c);
  }

  /* ---------- the buddy ---------- */
  measure(cb) {
    var sp = this.tSpan, ov = this.overlay;
    if (!sp || !ov) return cb(null);
    var r = sp.getBoundingClientRect(), o = ov.getBoundingClientRect();
    if (!r.width) return cb(null);
    cb({ x: r.left - o.left, y: r.top - o.top, w: r.width, h: r.height, ow: o.width });
  }
  startEat(c) {
    this.busy = true;
    clearTimeout(this.clearT);
    this.setState({ target: { s: c.s, e: c.e, word: c.word } }, () => {
      this.measure((rect) => {
        if (!rect) { this.busy = false; this.setState({ target: null }); return; }
        this.rect = rect; this.cand = c;
        var ay = rect.y + rect.h - 79 + 3;
        var bud = SS_ANIMALS.find((x) => x.id === this.state.animal) || SS_ANIMALS[0];
        var ax = rect.x + 4 - bud.mouthPx;
        this.wx = -110; this.wy = ay; this.dist = 0; this.foot = 0;
        this.setState({ walker: { x: this.wx, y: this.wy, phase: "in" } });
        this.walk(ax, () => this.tear());
      });
    });
  }
  walk(toX, done) {
    var last = 0;
    var step = (t) => {
      if (!this.alive) return;
      var dt = last ? Math.min(50, t - last) / 1000 : 0.016; last = t;
      var dir = toX >= this.wx ? 1 : -1;
      var nx = this.wx + dir * 230 * dt;
      if ((dir > 0 && nx >= toX) || (dir < 0 && nx <= toX)) nx = toX;
      this.dist += Math.abs(nx - this.wx); this.wx = nx;
      if (this.dist >= 22) { this.dist = 0; this.addPrint(); }
      this.setState({ walker: Object.assign({}, this.state.walker, { x: nx }), prints: this.printsArr.slice() });
      if (nx === toX) { this.raf = null; done(); } else { this.raf = requestAnimationFrame(step); }
    };
    this.raf = requestAnimationFrame(step);
  }
  addPrint() {
    this.foot = 1 - this.foot;
    var fx = this.wx + (this.foot ? 30 : 72);
    var fy = this.wy + 72 + (this.foot ? -4 : 3);
    this.printsArr.push({ x: Math.round(fx), y: Math.round(fy) });
  }
  tear() {
    var c = this.cand, text = this.state.text;
    var s = c.s, e = c.e;
    if (text.slice(s, e) !== c.word) {
      // the writer kept typing; look for the same word nearby
      var idx = -1, re = new RegExp("\\b" + c.word.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "\\b", "g"), m;
      var bestD = 1e9;
      while ((m = re.exec(text))) { var d = Math.abs(m.index - s); if (d < bestD) { bestD = d; idx = m.index; } }
      if (idx < 0) { this.leave(false); return; }
      s = idx; e = idx + c.word.length;
    }
    // remove the word plus one neighbouring space
    var a = s, b = e;
    if (text.charAt(a - 1) === " " && (b >= text.length || /[\s.,!?;:]/.test(text.charAt(b)))) a -= 1;
    else if (text.charAt(b) === " ") b += 1;
    var caret = this.ta ? this.ta.selectionStart : text.length;
    if (caret >= b) caret -= (b - a); else if (caret > a) caret = a;
    var focused = this.ta && document.activeElement === this.ta;
    var r = this.rect;
    this.scarsArr.push({ x: Math.round(r.x - 2), y: Math.round(r.y + 2), w: Math.round(r.w + 4), h: Math.round(r.h - 4) });
    this.chipWord = c.word;
    this.setState({ text: text.slice(0, a) + text.slice(b), target: null, scars: this.scarsArr.slice(), walker: Object.assign({}, this.state.walker, { phase: "tear" }) }, () => {
      if (focused && this.ta) { try { this.ta.setSelectionRange(caret, caret); } catch (err) {} }
    });
    this.queueHist(text.slice(0, a) + text.slice(b));
    this.saveSoon();
    this.counts[c.norm] = (this.counts[c.norm] || 0) + 1;
    this.tearT = setTimeout(() => this.leave(true), 950);
  }
  leave(gotIt) {
    var c = this.cand;
    this.setState({ walker: Object.assign({}, this.state.walker, { phase: gotIt ? "out" : "outEmpty" }) });
    var ow = this.rect ? this.rect.ow : 900;
    this.walk(ow + 20, () => {
      var eaten = this.state.eaten.slice();
      if (gotIt) {
        var tip = c.watch ? SS_WATCH[c.norm] : "You used this word " + c.count + " times close together. Try a synonym, or use he, she, it or they.";
        var times = this.counts[c.norm] > 1 ? "× " + this.counts[c.norm] : "";
        var found = eaten.findIndex((x) => x.norm === c.norm);
        if (found >= 0) eaten[found] = Object.assign({}, eaten[found], { times: times });
        else eaten.unshift({ word: c.word.toLowerCase(), norm: c.norm, tip: tip, times: times });
      }
      this.busy = false;
      this.setState({ walker: null, eaten: eaten });
      this.clearT = setTimeout(() => {
        if (this.busy || !this.alive) return;
        this.printsArr = []; this.scarsArr = [];
        this.setState({ prints: [], scars: [] });
      }, 3800);
      this.queueCheck();
    });
  }

  /* ---------- copy for Google Classroom ---------- */
  buildHtml() {
    var s = this.state, f = SS_FONTS[s.font], pt = Math.round(s.size * 0.75);
    var esc = (t) => t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
    var base = "font-family:" + f.replace(/"/g, "'") + ";font-size:" + pt + "pt;line-height:" + s.spacing + ";text-align:" + s.align + ";";
    var html = "";
    if (s.title.trim()) html += '<h1 style="' + base + "font-size:" + Math.round(pt * 1.4) + 'pt;font-weight:700;">' + esc(s.title) + "</h1>";
    var lines = s.text.split("\n"), list = null;
    var close = () => { if (list) { html += "</" + list + ">"; list = null; } };
    lines.forEach((l) => {
      var b = l.match(/^\s*• (.*)$/), n = l.match(/^\s*\d+\. (.*)$/);
      if (b || n) {
        var want = b ? "ul" : "ol";
        if (list !== want) { close(); html += "<" + want + ' style="' + base + '">'; list = want; }
        html += '<li style="' + base + '">' + esc((b || n)[1]) + "</li>";
      } else {
        close();
        html += '<p style="' + base + 'margin:0;">' + (l.trim() ? esc(l).replace(/^ +/, (sp) => sp.replace(/ /g, "&nbsp;")) : "<br>") + "</p>";
      }
    });
    close();
    return html;
  }
  async copy() {
    var s = this.state;
    var plain = (s.title.trim() ? s.title.trim() + "\n\n" : "") + s.text;
    if (!plain.trim()) { this.setState({ copyMsg: "There’s nothing to copy yet.", copyOk: false }); return; }
    try {
      var item = new ClipboardItem({ "text/html": new Blob([this.buildHtml()], { type: "text/html" }), "text/plain": new Blob([plain], { type: "text/plain" }) });
      await navigator.clipboard.write([item]);
      this.setState({ copyMsg: "Copied! Now paste it into your doc.", copyOk: true }); return;
    } catch (e) {}
    try { await navigator.clipboard.writeText(plain); this.setState({ copyMsg: "Copied! Now paste it into your doc.", copyOk: true }); return; } catch (e) {}
    try {
      if (this.ta) { this.ta.focus(); this.ta.select(); }
      var ok = document.execCommand && document.execCommand("copy");
      this.setState({ copyMsg: ok ? "Your story is copied (add your title in the doc)." : "Click in your writing, press Ctrl + A, then Ctrl + C.", copyOk: !!ok });
    } catch (e) {
      this.setState({ copyMsg: "Click in your writing, press Ctrl + A, then Ctrl + C.", copyOk: false });
    }
  }

  /* ---------- render ---------- */
  hintList(kind) {
    var s = this.state;
    if (!s.type || !s.grade) return [];
    var src = SS_HINTS[s.type][ssBand(s.grade)][kind];
    return src.map((h, i) => {
      var id = kind + i, open = !!s.open[id];
      return {
        num: String(i + 1), title: h[0], body: h[1], open: open, expanded: open ? "true" : "false", cue: open ? "Hide" : "Show",
        toggle: () => { var o = Object.assign({}, this.state.open); o[id] = !o[id]; this.setState({ open: o }); }
      };
    });
  }
  toggleAll(kind) {
    var list = this.hintList(kind), anyClosed = list.some((h) => !h.open);
    var o = Object.assign({}, this.state.open);
    list.forEach((h, i) => { o[kind + i] = anyClosed; });
    this.setState({ open: o });
  }

  renderVals() {
    var s = this.state;
    var band = s.grade ? ssBand(s.grade) : "g34";
    var sel = (on) => ({ border: on ? "#2448B8" : "#D5DCE8", bg: on ? "#EEF3FF" : "#FFFFFF", pressed: on ? "true" : "false" });

    var grades = SS_GRADES.map((g) => {
      var on = s.grade === g;
      return { label: g === "K" ? "K" : g, pressed: on ? "true" : "false", border: on ? "#2448B8" : "#D5DCE8", bg: on ? "#2448B8" : "#FFFFFF", color: on ? "#FFFFFF" : "#1E2638",
        pick: () => this.setState({ grade: g }, () => this.saveSoon()) };
    });
    var cards = {};
    Object.keys(SS_TYPES).forEach((t) => { cards[t] = Object.assign(sel(s.type === t), { pick: () => this.setState({ type: t }, () => this.saveSoon()) }); });

    var animalCards = SS_ANIMALS.map((a) => Object.assign({}, a, sel(s.animal === a.id), { pick: () => this.setState({ animal: a.id }, () => this.saveSoon()) }));
    var buddy = SS_ANIMALS.find((a) => a.id === s.animal) || SS_ANIMALS[0];

    var alignD = { left: "M3 6h18M3 12h12M3 18h16", center: "M3 6h18M6 12h12M4 18h16", right: "M3 6h18M9 12h12M5 18h16", justify: "M3 6h18M3 12h18M3 18h18" };
    var alignBtns = ["left", "center", "right", "justify"].map((k) => ({
      d: alignD[k], label: k === "justify" ? "Justify" : "Align " + k, pressed: s.align === k ? "true" : "false", bg: s.align === k ? "#DCE7FB" : "transparent",
      pick: () => { this.setState({ align: k }, () => this.saveSoon()); if (this.ta) this.ta.focus(); }
    }));

    var lineH = Math.round(s.size * s.spacing);
    var t = s.target, before = s.text, word = "", after = "";
    if (t && s.text.slice(t.s, t.e) === t.word) { before = s.text.slice(0, t.s); word = t.word; after = s.text.slice(t.e); }
    after += "​";

    var words = (s.text.match(/[A-Za-z0-9][A-Za-z0-9'’-]*/g) || []).length;
    var w = s.walker;
    var plan = this.hintList("plan"), wordsH = this.hintList("words");

    return {
      isStart: s.screen === "start", isBuddy: s.screen === "buddy", isWrite: s.screen === "write",
      grades: grades, cards: cards,
      noNext: !(s.grade && s.type), nextBg: s.grade && s.type ? "#2448B8" : "#9AA6C4",
      startHelp: s.grade && s.type ? "Grade " + s.grade + " · " + SS_TYPES[s.type] : "Choose a grade and a kind of writing to go on.",
      goBuddy: () => this.setState({ screen: "buddy" }),
      goStart: () => { this.save(); this.setState({ screen: "start", showSend: false }); },
      animalCards: animalCards, noBuddy: !s.animal, writeBg: s.animal ? "#2448B8" : "#9AA6C4",
      goWrite: () => this.enterWrite(),

      setupLabel: (s.grade ? "Grade " + s.grade : "") + (s.type ? " · " + SS_TYPES[s.type] : ""),
      wordCount: words + (words === 1 ? " word" : " words"),
      font: s.font, sizeStr: String(s.size), spacingStr: String(s.spacing), size: s.size, align: s.align,
      fontCss: SS_FONTS[s.font], titleSize: Math.round(s.size * 1.45), lineH: lineH, lineOffset: 8, minH: Math.max(420, lineH * 12) + 16,
      onFont: (e) => { this.setState({ font: e.target.value }, () => this.saveSoon()); },
      onSize: (e) => { this.setState({ size: parseInt(e.target.value, 10) }, () => this.saveSoon()); },
      onSpacing: (e) => { this.setState({ spacing: parseFloat(e.target.value) }, () => this.saveSoon()); },
      alignBtns: alignBtns,
      doBullets: () => this.toggleList("bullet"), doNumbers: () => this.toggleList("number"),
      doIndent: () => this.indent(1), doOutdent: () => this.indent(-1),
      doUndo: () => this.undo(), doRedo: () => this.redo(),

      title: s.title, titlePh: SS_TITLE_PH[s.type || "narrative"],
      onTitle: (e) => { this.setState({ title: e.target.value }); this.saveSoon(); },
      text: s.text, textPh: s.type ? (band === "k2" ? SS_PH[s.type].k2 : SS_PH[s.type].other) : "",
      onText: (e) => { this.sel = [e.target.selectionStart, e.target.selectionEnd]; this.setText(e.target.value); },
      onKey: (e) => this.onKey(e),
      onSel: (e) => { this.sel = [e.target.selectionStart, e.target.selectionEnd]; },
      setTa: (el) => { this.ta = el; }, setMirror: (el) => { this.mirror = el; }, setTarget: (el) => { this.tSpan = el; },
      setOverlay: (el) => { this.overlay = el; }, setPaper: (el) => { this.paper = el; },
      mBefore: before, mWord: word, mAfter: after,

      planHints: plan, wordHints: wordsH,
      planAllLabel: plan.some((h) => !h.open) ? "Show all" : "Hide all",
      wordsAllLabel: wordsH.some((h) => !h.open) ? "Show all" : "Hide all",
      toggleAllPlan: () => this.toggleAll("plan"), toggleAllWords: () => this.toggleAll("words"),

      buddy: buddy, printColor: buddy.leg,
      prints: s.prints, scars: s.scars,
      hasWalker: !!w, walkX: w ? Math.round(w.x) : 0, walkY: w ? Math.round(w.y) : 0,
      walkClass: w ? (w.phase === "tear" ? "chomp" : "walking") : "",
      showTearChip: !!(w && w.phase === "tear" && this.rect),
      chipX: this.rect ? Math.round(this.rect.x - 3) : 0, chipY: this.rect ? Math.round(this.rect.y) : 0, chipH: this.rect ? Math.round(this.rect.h) : 0,
      chipWord: this.chipWord || "", carrying: !!(w && w.phase === "out"), carryX: buddy.mouthPx - 12, carryY: buddy.mouthPy - Math.round(Math.max(12, s.size * 0.7) * 0.6), carrySize: Math.max(12, Math.round(s.size * 0.7)),

      hasEaten: s.eaten.length > 0, eaten: s.eaten,
      snackTitle: buddy.name + " carried off " + (s.eaten.length === 1 ? "a word" : s.eaten.length + " words"),

      showSend: s.showSend, copyMsg: s.copyMsg, copyColor: s.copyOk ? "#1F6B3A" : "#A8321C",
      openSend: () => { clearTimeout(this.idleT); this.setState({ showSend: true, copyMsg: "" }); },
      closeSend: () => { this.setState({ showSend: false }); this.queueCheck(); },
      doCopy: () => this.copy()
    };
  }
  render() {
    const v = this.renderVals();
    return html`<div style="min-height: 100vh; box-sizing: border-box; background: #EEF2F8; color: #1E2638; font-family: Lexend, system-ui, sans-serif">

  
  ${v.isStart ? html`
    <div style="max-width: 1120px; margin: 0 auto; padding: 40px 24px 64px; box-sizing: border-box; display: flex; flex-direction: column; gap: 40px">
      <header style="display: flex; align-items: center; gap: 12px">
        <svg width="40" height="40" viewBox="0 0 40 40" aria-hidden="true"><rect x="4" y="6" width="26" height="30" rx="4" fill="#FFFFFF" stroke="#1E2638" stroke-width="2.5"></rect><path d="M10 15h14M10 21h14M10 27h9" stroke="#2448B8" stroke-width="2.5" stroke-linecap="round"></path><path d="M30 8l6 6-12 12-7 1 1-7z" fill="#F2A93B" stroke="#1E2638" stroke-width="2.5" stroke-linejoin="round"></path></svg>
        <span style="font-family: Fredoka, sans-serif; font-weight: 700; font-size: 26px; letter-spacing: 0.2px">Story Studio</span>
      </header>

      <div style="display: flex; flex-direction: column; gap: 12px; max-width: 720px">
        <h1 style="margin: 0; font-family: Fredoka, sans-serif; font-weight: 600; font-size: 52px; line-height: 1.05">What will you write today?</h1>
        <p style="margin: 0; font-size: 20px; line-height: 1.5; color: #4A5468">Pick your grade and the kind of writing. Your helpful hints will match.</p>
      </div>

      <section aria-labelledby="gradeLbl" style="display: flex; flex-direction: column; gap: 14px">
        <h2 id="gradeLbl" style="margin: 0; font-family: Fredoka, sans-serif; font-weight: 600; font-size: 24px">1. My grade</h2>
        <div style="display: flex; flex-wrap: wrap; gap: 10px">
          ${v.grades.map((g) => html`
            <button type="button" class="pick" onClick=${g.pick} aria-pressed=${g.pressed} style="min-width: 64px; height: 56px; padding: 0 18px; border-radius: 14px; border: 2px solid ${g.border}; background: ${g.bg}; color: ${g.color}; font-family: Fredoka, sans-serif; font-weight: 600; font-size: 22px; cursor: pointer">${g.label}</button>
          `)}
        </div>
      </section>

      <section aria-labelledby="typeLbl" style="display: flex; flex-direction: column; gap: 14px">
        <h2 id="typeLbl" style="margin: 0; font-family: Fredoka, sans-serif; font-weight: 600; font-size: 24px">2. Kind of writing</h2>
        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(230px, 1fr)); gap: 16px">

          <button type="button" class="pick" onClick=${v.cards.narrative.pick} aria-pressed=${v.cards.narrative.pressed} style="text-align: left; display: flex; flex-direction: column; gap: 12px; padding: 22px; border-radius: 20px; border: 2px solid ${v.cards.narrative.border}; background: ${v.cards.narrative.bg}; color: #1E2638; cursor: pointer">
            <span style="width: 52px; height: 52px; border-radius: 14px; background: #FDE6D3; display: flex; align-items: center; justify-content: center"><svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#B4501A" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="7" r="4"></circle><path d="M4 21c0-4 3.6-7 8-7s8 3 8 7"></path></svg></span>
            <span style="font-size: 13px; font-weight: 600; letter-spacing: 0.8px; text-transform: uppercase; color: #8A3B10">Narrative</span>
            <span style="font-family: Fredoka, sans-serif; font-weight: 600; font-size: 24px">Personal Narrative</span>
            <span style="font-size: 16px; line-height: 1.45; color: #4A5468">A true story about something that happened to you.</span>
          </button>

          <button type="button" class="pick" onClick=${v.cards.howto.pick} aria-pressed=${v.cards.howto.pressed} style="text-align: left; display: flex; flex-direction: column; gap: 12px; padding: 22px; border-radius: 20px; border: 2px solid ${v.cards.howto.border}; background: ${v.cards.howto.bg}; color: #1E2638; cursor: pointer">
            <span style="width: 52px; height: 52px; border-radius: 14px; background: #DCE7FB; display: flex; align-items: center; justify-content: center"><svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#2448B8" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 6h10M10 12h10M10 18h10"></path><path d="M4 5l1-1v4M3.5 11.5c.5-1 2.5-1 2.5.3 0 1-2.5 1.7-2.5 2.7H6M3.5 17h2.5l-1.3 1.5c1 0 1.6.4 1.6 1.1 0 1.2-2 1.4-2.8.6"></path></svg></span>
            <span style="font-size: 13px; font-weight: 600; letter-spacing: 0.8px; text-transform: uppercase; color: #2448B8">Informative</span>
            <span style="font-family: Fredoka, sans-serif; font-weight: 600; font-size: 24px">How-To Instructions</span>
            <span style="font-size: 16px; line-height: 1.45; color: #4A5468">Teach your reader how to make or do something, step by step.</span>
          </button>

          <button type="button" class="pick" onClick=${v.cards.bio.pick} aria-pressed=${v.cards.bio.pressed} style="text-align: left; display: flex; flex-direction: column; gap: 12px; padding: 22px; border-radius: 20px; border: 2px solid ${v.cards.bio.border}; background: ${v.cards.bio.bg}; color: #1E2638; cursor: pointer">
            <span style="width: 52px; height: 52px; border-radius: 14px; background: #DCE7FB; display: flex; align-items: center; justify-content: center"><svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#2448B8" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2"></rect><circle cx="9" cy="10" r="2.5"></circle><path d="M5.5 17c.6-2 2-3 3.5-3s2.9 1 3.5 3M15 9h3M15 13h3"></path></svg></span>
            <span style="font-size: 13px; font-weight: 600; letter-spacing: 0.8px; text-transform: uppercase; color: #2448B8">Informative</span>
            <span style="font-family: Fredoka, sans-serif; font-weight: 600; font-size: 24px">Biography</span>
            <span style="font-size: 16px; line-height: 1.45; color: #4A5468">Tell the true story of another person’s life.</span>
          </button>

          <button type="button" class="pick" onClick=${v.cards.creative.pick} aria-pressed=${v.cards.creative.pressed} style="text-align: left; display: flex; flex-direction: column; gap: 12px; padding: 22px; border-radius: 20px; border: 2px solid ${v.cards.creative.border}; background: ${v.cards.creative.bg}; color: #1E2638; cursor: pointer">
            <span style="width: 52px; height: 52px; border-radius: 14px; background: #E8E0FA; display: flex; align-items: center; justify-content: center"><svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#5B3CB0" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 20L15 9"></path><path d="M17 3l.9 2.1L20 6l-2.1.9L17 9l-.9-2.1L14 6l2.1-.9z"></path><path d="M9 4l.5 1.2 1.2.5-1.2.5L9 7.4l-.5-1.2-1.2-.5 1.2-.5zM19 13l.5 1.2 1.2.5-1.2.5-.5 1.2-.5-1.2-1.2-.5 1.2-.5z"></path></svg></span>
            <span style="font-size: 13px; font-weight: 600; letter-spacing: 0.8px; text-transform: uppercase; color: #5B3CB0">Creative</span>
            <span style="font-family: Fredoka, sans-serif; font-weight: 600; font-size: 24px">Creative Story</span>
            <span style="font-size: 16px; line-height: 1.45; color: #4A5468">Invent characters, a world and a problem to solve.</span>
          </button>

        </div>
      </section>

      <div style="display: flex; align-items: center; gap: 16px; flex-wrap: wrap">
        <button type="button" onClick=${v.goBuddy} disabled=${v.noNext} style="height: 56px; padding: 0 30px; border-radius: 16px; border: 0; background: ${v.nextBg}; color: #FFFFFF; font-family: Fredoka, sans-serif; font-weight: 600; font-size: 22px; cursor: pointer">Next</button>
        <span style="font-size: 16px; color: #4A5468">${v.startHelp}</span>
      </div>
    </div>
  ` : null}

  
  ${v.isBuddy ? html`
    <div style="max-width: 1120px; margin: 0 auto; padding: 40px 24px 64px; box-sizing: border-box; display: flex; flex-direction: column; gap: 36px">
      <header style="display: flex; align-items: center; gap: 12px">
        <svg width="40" height="40" viewBox="0 0 40 40" aria-hidden="true"><rect x="4" y="6" width="26" height="30" rx="4" fill="#FFFFFF" stroke="#1E2638" stroke-width="2.5"></rect><path d="M10 15h14M10 21h14M10 27h9" stroke="#2448B8" stroke-width="2.5" stroke-linecap="round"></path><path d="M30 8l6 6-12 12-7 1 1-7z" fill="#F2A93B" stroke="#1E2638" stroke-width="2.5" stroke-linejoin="round"></path></svg>
        <span style="font-family: Fredoka, sans-serif; font-weight: 700; font-size: 26px">Story Studio</span>
      </header>
      <div style="display: flex; flex-direction: column; gap: 12px; max-width: 720px">
        <h1 style="margin: 0; font-family: Fredoka, sans-serif; font-weight: 600; font-size: 52px; line-height: 1.05">Pick a writing buddy</h1>
        <p style="margin: 0; font-size: 20px; line-height: 1.5; color: #4A5468">Every writer needs a buddy. Who will keep you company on the page today?</p>
      </div>
      <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(160px, 1fr)); gap: 16px">
        ${v.animalCards.map((a) => html`
          <button type="button" class="pick" onClick=${a.pick} aria-pressed=${a.pressed} style="display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 22px 12px 18px; border-radius: 20px; border: 2px solid ${a.border}; background: ${a.bg}; color: #1E2638; cursor: pointer">
            <svg class="idle" width="132" height="111" viewBox="0 -12 124 104" aria-hidden="true">
              <g class="bob">
                <path d=${a.tail} fill=${a.body} stroke=${a.line} stroke-width="1.4" stroke-linejoin="round"></path>
                <path d=${a.tailMark} fill=${a.tailMarkColor}></path>
                <path d=${a.tailLine} fill="none" stroke=${a.tailLineColor} stroke-width=${a.tailLineW} stroke-linecap="round"></path>
                <path class="leg" d=${a.legBF} fill=${a.legFar} stroke=${a.line} stroke-width="1.2" stroke-linejoin="round"></path>
                <path class="leg" d=${a.legFF} fill=${a.legFar} stroke=${a.line} stroke-width="1.2" stroke-linejoin="round"></path>
                <path class="leg" d=${a.legBN} fill=${a.leg} stroke=${a.line} stroke-width="1.2" stroke-linejoin="round"></path>
                <path class="leg" d=${a.legFN} fill=${a.leg} stroke=${a.line} stroke-width="1.2" stroke-linejoin="round"></path>
                <path d=${a.bodyD} fill=${a.body} stroke=${a.line} stroke-width="1.4" stroke-linejoin="round"></path>
                <path d=${a.bodyShade} fill=${a.shade}></path>
                <path d=${a.bodyMark} fill=${a.mark}></path>
                <path d=${a.stripes} fill="none" stroke=${a.line} stroke-opacity="0.45" stroke-width="2.2" stroke-linecap="round"></path>
                <g class="headg">
                  <path d=${a.earFar} fill=${a.earFarColor} stroke=${a.line} stroke-width="1.2" stroke-linejoin="round"></path>
                  <path d=${a.earNear} fill=${a.body} stroke=${a.line} stroke-width="1.2" stroke-linejoin="round"></path>
                  <path d=${a.earIn} fill=${a.inner}></path>
                  <path d=${a.head} fill=${a.body} stroke=${a.line} stroke-width="1.4" stroke-linejoin="round"></path>
                  <path d=${a.headMark} fill=${a.mark}></path>
                  <path d=${a.brow} fill=${a.mark}></path>
                  <path d=${a.mask} fill="#2B2A2F"></path>
                  <ellipse cx=${a.eyeX} cy=${a.eyeY} rx=${a.eyeRx} ry=${a.eyeRy} fill=${a.eye}></ellipse>
                  <ellipse cx=${a.eyeX} cy=${a.eyeY} rx=${a.pupilRx} ry=${a.eyeRy} fill="#0C0A08"></ellipse>
                  <circle cx=${a.glintX} cy=${a.glintY} r="0.75" fill="#FFFFFF"></circle>
                  <circle cx=${a.noseX} cy=${a.noseY} r=${a.noseR} fill=${a.nose}></circle>
                  <path d=${a.whiskers} fill="none" stroke=${a.line} stroke-opacity="0.6" stroke-width="0.7" stroke-linecap="round"></path>
                </g>
              </g>
            </svg>
            <span style="font-family: Fredoka, sans-serif; font-weight: 600; font-size: 22px">${a.name}</span>
          </button>
        `)}
      </div>
      <div style="display: flex; align-items: center; gap: 14px; flex-wrap: wrap">
        <button type="button" class="tool" onClick=${v.goStart} style="height: 56px; padding: 0 24px; border-radius: 16px; border: 2px solid #C9D2E3; background: #FFFFFF; color: #1E2638; font-family: Fredoka, sans-serif; font-weight: 600; font-size: 20px; cursor: pointer">Back</button>
        <button type="button" onClick=${v.goWrite} disabled=${v.noBuddy} style="height: 56px; padding: 0 30px; border-radius: 16px; border: 0; background: ${v.writeBg}; color: #FFFFFF; font-family: Fredoka, sans-serif; font-weight: 600; font-size: 22px; cursor: pointer">Start writing</button>
      </div>
    </div>
  ` : null}

  
  ${v.isWrite ? html`
    <div style="display: flex; flex-direction: column; min-height: 100vh">

      <header style="background: #FFFFFF; border-bottom: 1px solid #D5DCE8">
        <div style="max-width: 1440px; margin: 0 auto; padding: 10px 20px; box-sizing: border-box; display: flex; align-items: center; gap: 14px; flex-wrap: wrap">
          <span style="display: flex; align-items: center; gap: 10px">
            <svg width="34" height="34" viewBox="0 0 40 40" aria-hidden="true"><rect x="4" y="6" width="26" height="30" rx="4" fill="#FFFFFF" stroke="#1E2638" stroke-width="2.5"></rect><path d="M10 15h14M10 21h14M10 27h9" stroke="#2448B8" stroke-width="2.5" stroke-linecap="round"></path><path d="M30 8l6 6-12 12-7 1 1-7z" fill="#F2A93B" stroke="#1E2638" stroke-width="2.5" stroke-linejoin="round"></path></svg>
            <span style="font-family: Fredoka, sans-serif; font-weight: 700; font-size: 22px">Story Studio</span>
          </span>
          <span style="padding: 6px 12px; border-radius: 999px; background: #EEF2F8; font-size: 15px; font-weight: 500">${v.setupLabel}</span>
          <button type="button" class="tool" onClick=${v.goStart} style="height: 44px; padding: 0 14px; border-radius: 12px; border: 1px solid #C9D2E3; background: #FFFFFF; color: #1E2638; font-size: 15px; cursor: pointer">Change setup</button>
          <span style="flex: 1 1 auto"></span>
          <span style="font-size: 15px; color: #4A5468">${v.wordCount}</span>
          <button type="button" onClick=${v.openSend} style="height: 44px; padding: 0 18px; border-radius: 12px; border: 0; background: #2448B8; color: #FFFFFF; font-weight: 600; font-size: 15px; cursor: pointer; display: flex; align-items: center; gap: 8px">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 15V3M7 8l5-5 5 5"></path><path d="M5 13v6a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-6"></path></svg>
            Send to Google Classroom
          </button>
        </div>
      </header>

      <div style="max-width: 1440px; width: 100%; margin: 0 auto; padding: 20px; box-sizing: border-box; display: flex; flex-wrap: wrap; gap: 20px; align-items: flex-start">

        
        <aside aria-label="Planning hints" style="flex: 1 1 250px; max-width: 320px; min-width: 0; display: flex; flex-direction: column; gap: 10px">
          <div style="display: flex; align-items: center; justify-content: space-between; gap: 8px">
            <h2 style="margin: 0; font-family: Fredoka, sans-serif; font-weight: 600; font-size: 20px">Plan it</h2>
            <button type="button" class="tool" onClick=${v.toggleAllPlan} style="height: 36px; padding: 0 10px; border-radius: 10px; border: 1px solid #C9D2E3; background: #FFFFFF; color: #2448B8; font-size: 13px; cursor: pointer">${v.planAllLabel}</button>
          </div>
          ${v.planHints.map((h) => html`
            <div style="background: #FFFFFF; border: 1px solid #D5DCE8; border-radius: 14px; overflow: hidden">
              <button type="button" class="tool" onClick=${h.toggle} aria-expanded=${h.expanded} style="width: 100%; min-height: 48px; padding: 10px 12px; border: 0; background: transparent; display: flex; align-items: center; gap: 10px; text-align: left; cursor: pointer; color: #1E2638">
                <span style="flex: none; width: 26px; height: 26px; border-radius: 8px; background: #FDE6D3; color: #8A3B10; font-weight: 600; font-size: 14px; display: flex; align-items: center; justify-content: center">${h.num}</span>
                <span style="flex: 1 1 auto; font-weight: 600; font-size: 15px; line-height: 1.3">${h.title}</span>
                <span style="flex: none; font-size: 12px; color: #2448B8">${h.cue}</span>
              </button>
              ${h.open ? html`
                <p style="margin: 0; padding: 0 14px 14px 48px; font-size: 15px; line-height: 1.55; color: #33405A; white-space: pre-line">${h.body}</p>
              ` : null}
            </div>
          `)}
        </aside>

        
        <main style="flex: 999 1 560px; min-width: 0; display: flex; flex-direction: column; gap: 12px">

          <div role="toolbar" aria-label="Writing tools" style="background: #FFFFFF; border: 1px solid #D5DCE8; border-radius: 14px; padding: 8px; display: flex; flex-wrap: wrap; align-items: center; gap: 6px">
            <label style="display: flex; align-items: center; gap: 6px; font-size: 13px; color: #4A5468">Font
              <select value=${v.font} onChange=${v.onFont} style="height: 44px; border-radius: 10px; border: 1px solid #C9D2E3; background: #FFFFFF; color: #1E2638; padding: 0 8px; font-size: 15px">
                <option value="lexend">Lexend</option>
                <option value="andika">Andika</option>
                <option value="comic">Comic Neue</option>
                <option value="atkinson">Atkinson Hyperlegible</option>
                <option value="patrick">Patrick Hand</option>
                <option value="literata">Literata</option>
              </select>
            </label>
            <label style="display: flex; align-items: center; gap: 6px; font-size: 13px; color: #4A5468">Size
              <select value=${v.sizeStr} onChange=${v.onSize} style="height: 44px; border-radius: 10px; border: 1px solid #C9D2E3; background: #FFFFFF; color: #1E2638; padding: 0 8px; font-size: 15px">
                <option value="16">16</option>
                <option value="18">18</option>
                <option value="20">20</option>
                <option value="24">24</option>
                <option value="28">28</option>
                <option value="32">32</option>
              </select>
            </label>
            <label style="display: flex; align-items: center; gap: 6px; font-size: 13px; color: #4A5468">Spacing
              <select value=${v.spacingStr} onChange=${v.onSpacing} style="height: 44px; border-radius: 10px; border: 1px solid #C9D2E3; background: #FFFFFF; color: #1E2638; padding: 0 8px; font-size: 15px">
                <option value="1.5">1.5</option>
                <option value="2">2</option>
                <option value="2.5">2.5</option>
              </select>
            </label>
            <span aria-hidden="true" style="width: 1px; height: 28px; background: #D5DCE8; margin: 0 4px"></span>
            ${v.alignBtns.map((b) => html`
              <button type="button" class="tool" onClick=${b.pick} aria-label=${b.label} aria-pressed=${b.pressed} title=${b.label} style="width: 44px; height: 44px; border-radius: 10px; border: 0; background: ${b.bg}; color: #1E2638; display: flex; align-items: center; justify-content: center; cursor: pointer">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d=${b.d}></path></svg>
              </button>
            `)}
            <span aria-hidden="true" style="width: 1px; height: 28px; background: #D5DCE8; margin: 0 4px"></span>
            <button type="button" class="tool" onClick=${v.doBullets} aria-label="Bulleted list" title="Bulleted list" style="width: 44px; height: 44px; border-radius: 10px; border: 0; background: transparent; color: #1E2638; display: flex; align-items: center; justify-content: center; cursor: pointer">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M9 6h12M9 12h12M9 18h12"></path><circle cx="4" cy="6" r="1.3" fill="currentColor"></circle><circle cx="4" cy="12" r="1.3" fill="currentColor"></circle><circle cx="4" cy="18" r="1.3" fill="currentColor"></circle></svg>
            </button>
            <button type="button" class="tool" onClick=${v.doNumbers} aria-label="Numbered list" title="Numbered list" style="width: 44px; height: 44px; border-radius: 10px; border: 0; background: transparent; color: #1E2638; display: flex; align-items: center; justify-content: center; cursor: pointer">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 6h11M10 12h11M10 18h11"></path><path d="M4 4.5l1-.8V8M3.4 10.8c.4-.9 2.4-.9 2.4.3 0 1-2.4 1.6-2.4 2.6h2.6M3.4 16.3h2.4L4.6 17.7c1 0 1.5.4 1.5 1 0 1.1-1.9 1.3-2.7.6"></path></svg>
            </button>
            <button type="button" class="tool" onClick=${v.doOutdent} aria-label="Move left" title="Move left" style="width: 44px; height: 44px; border-radius: 10px; border: 0; background: transparent; color: #1E2638; display: flex; align-items: center; justify-content: center; cursor: pointer">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 5H11M21 12H11M21 19H3M3 5h3"></path><path d="M7 9l-4 3 4 3"></path></svg>
            </button>
            <button type="button" class="tool" onClick=${v.doIndent} aria-label="Move right" title="Move right" style="width: 44px; height: 44px; border-radius: 10px; border: 0; background: transparent; color: #1E2638; display: flex; align-items: center; justify-content: center; cursor: pointer">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 5H11M21 12H11M21 19H3M3 5h3"></path><path d="M3 9l4 3-4 3"></path></svg>
            </button>
            <span aria-hidden="true" style="width: 1px; height: 28px; background: #D5DCE8; margin: 0 4px"></span>
            <button type="button" class="tool" onClick=${v.doUndo} aria-label="Undo" title="Undo" style="width: 44px; height: 44px; border-radius: 10px; border: 0; background: transparent; color: #1E2638; display: flex; align-items: center; justify-content: center; cursor: pointer">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 14L4 9l5-5"></path><path d="M4 9h10a6 6 0 0 1 0 12h-3"></path></svg>
            </button>
            <button type="button" class="tool" onClick=${v.doRedo} aria-label="Redo" title="Redo" style="width: 44px; height: 44px; border-radius: 10px; border: 0; background: transparent; color: #1E2638; display: flex; align-items: center; justify-content: center; cursor: pointer">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 14l5-5-5-5"></path><path d="M20 9H10a6 6 0 0 0 0 12h3"></path></svg>
            </button>
          </div>

          
          <div ref=${v.setPaper} style="position: relative; background: #FFFFFF; border-radius: 8px; box-shadow: 0 1px 2px rgba(30,38,56,.08), 0 12px 32px rgba(30,38,56,.08); padding: 36px 40px 56px 76px; box-sizing: border-box">
            <div aria-hidden="true" style="position: absolute; left: 56px; top: 0; bottom: 0; width: 2px; background: #F3B5B5"></div>
            <label for="ssTitle" style="position: absolute; left: -9999px">Title</label>
            <input id="ssTitle" class="ss-title" value=${v.title} onInput=${v.onTitle} placeholder=${v.titlePh} autocomplete="off" style="display: block; width: 100%; box-sizing: border-box; border: 0; outline: none; background: transparent; padding: 0 0 14px; margin: 0; font-family: ${v.fontCss}; font-weight: 700; font-size: ${v.titleSize}px; text-align: ${v.align}; color: #1E2638" />
            <div style="position: relative; background-image: linear-gradient(to bottom, transparent calc(100% - 1px), #DCE6F3 calc(100% - 1px)); background-size: 100% ${v.lineH}px; background-position: 0 ${v.lineOffset}px">
              <div ref=${v.setMirror} aria-hidden="true" style="visibility: hidden; white-space: pre-wrap; overflow-wrap: break-word; word-wrap: break-word; font-family: ${v.fontCss}; font-size: ${v.size}px; line-height: ${v.lineH}px; text-align: ${v.align}; min-height: ${v.minH}px; padding: 8px 0; margin: 0; box-sizing: border-box; tab-size: 4">${v.mBefore}<span ref=${v.setTarget}>${v.mWord}</span>${v.mAfter}</div>
              <label for="ssText" style="position: absolute; left: -9999px">Your writing</label>
              <textarea id="ssText" class="ss-ta" ref=${v.setTa} value=${v.text} onInput=${v.onText} onKeyDown=${v.onKey} onSelect=${v.onSel} placeholder=${v.textPh} spellcheck="true" style="position: absolute; left: 0; top: 0; width: 100%; height: 100%; box-sizing: border-box; resize: none; border: 0; outline: none; background: transparent; overflow: hidden; padding: 8px 0; margin: 0; font-family: ${v.fontCss}; font-size: ${v.size}px; line-height: ${v.lineH}px; text-align: ${v.align}; color: #1E2638; tab-size: 4"></textarea>
            </div>

            
            <div ref=${v.setOverlay} aria-hidden="true" style="position: absolute; left: 0; top: 0; right: 0; bottom: 0; overflow: hidden; pointer-events: none; border-radius: 8px">
              ${v.scars.map((s) => html`
                <div style="position: absolute; left: ${s.x}px; top: ${s.y}px; width: ${s.w}px; height: ${s.h}px; background: #EFE6D2; box-shadow: inset 0 0 6px rgba(120,90,40,.35); clip-path: polygon(0 12%,12% 0,25% 14%,38% 2%,50% 12%,62% 0,75% 12%,88% 2%,100% 10%,100% 90%,88% 100%,75% 86%,62% 100%,50% 88%,38% 100%,25% 86%,12% 100%,0 90%); animation: ssScar 2.6s ease-in forwards"></div>
              `)}
              ${v.prints.map((p) => html`
                <div style="position: absolute; left: ${p.x}px; top: ${p.y}px; width: 14px; height: 14px; transform: rotate(90deg); animation: ssPrint 3.4s linear forwards">
                  <svg width="14" height="14" viewBox="0 0 20 20"><ellipse cx="10" cy="13.5" rx="5" ry="4.2" fill=${v.printColor}></ellipse><circle cx="3.8" cy="7.5" r="2.1" fill=${v.printColor}></circle><circle cx="7.6" cy="3.8" r="2.1" fill=${v.printColor}></circle><circle cx="12.4" cy="3.8" r="2.1" fill=${v.printColor}></circle><circle cx="16.2" cy="7.5" r="2.1" fill=${v.printColor}></circle></svg>
                </div>
              `)}
              ${v.showTearChip ? html`
                <span style="position: absolute; left: ${v.chipX}px; top: ${v.chipY}px; padding: 0 3px; background: #FFFFFF; box-shadow: 0 2px 6px rgba(30,38,56,.25); font-family: ${v.fontCss}; font-size: ${v.size}px; line-height: ${v.chipH}px; color: #1E2638; white-space: nowrap; animation: ssRip .9s ease-in-out forwards">${v.chipWord}</span>
              ` : null}
              ${v.hasWalker ? html`
                <div style="position: absolute; left: ${v.walkX}px; top: ${v.walkY}px; width: 100px; height: 84px">
                  <svg class=${v.walkClass} width="100" height="84" viewBox="0 -12 124 104" style="overflow: visible">
                    <g class="bob">
                      <path d=${v.buddy.tail} fill=${v.buddy.body} stroke=${v.buddy.line} stroke-width="1.4" stroke-linejoin="round"></path>
                      <path d=${v.buddy.tailMark} fill=${v.buddy.tailMarkColor}></path>
                      <path d=${v.buddy.tailLine} fill="none" stroke=${v.buddy.tailLineColor} stroke-width=${v.buddy.tailLineW} stroke-linecap="round"></path>
                      <path class="leg leg-b" d=${v.buddy.legBF} fill=${v.buddy.legFar} stroke=${v.buddy.line} stroke-width="1.2" stroke-linejoin="round"></path>
                      <path class="leg leg-a" d=${v.buddy.legFF} fill=${v.buddy.legFar} stroke=${v.buddy.line} stroke-width="1.2" stroke-linejoin="round"></path>
                      <path class="leg leg-a" d=${v.buddy.legBN} fill=${v.buddy.leg} stroke=${v.buddy.line} stroke-width="1.2" stroke-linejoin="round"></path>
                      <path class="leg leg-b" d=${v.buddy.legFN} fill=${v.buddy.leg} stroke=${v.buddy.line} stroke-width="1.2" stroke-linejoin="round"></path>
                      <path d=${v.buddy.bodyD} fill=${v.buddy.body} stroke=${v.buddy.line} stroke-width="1.4" stroke-linejoin="round"></path>
                      <path d=${v.buddy.bodyShade} fill=${v.buddy.shade}></path>
                      <path d=${v.buddy.bodyMark} fill=${v.buddy.mark}></path>
                      <path d=${v.buddy.stripes} fill="none" stroke=${v.buddy.line} stroke-opacity="0.45" stroke-width="2.2" stroke-linecap="round"></path>
                      <g class="headg">
                        <path d=${v.buddy.earFar} fill=${v.buddy.earFarColor} stroke=${v.buddy.line} stroke-width="1.2" stroke-linejoin="round"></path>
                        <path d=${v.buddy.earNear} fill=${v.buddy.body} stroke=${v.buddy.line} stroke-width="1.2" stroke-linejoin="round"></path>
                        <path d=${v.buddy.earIn} fill=${v.buddy.inner}></path>
                        <path d=${v.buddy.head} fill=${v.buddy.body} stroke=${v.buddy.line} stroke-width="1.4" stroke-linejoin="round"></path>
                        <path d=${v.buddy.headMark} fill=${v.buddy.mark}></path>
                        <path d=${v.buddy.brow} fill=${v.buddy.mark}></path>
                        <path d=${v.buddy.mask} fill="#2B2A2F"></path>
                        <ellipse cx=${v.buddy.eyeX} cy=${v.buddy.eyeY} rx=${v.buddy.eyeRx} ry=${v.buddy.eyeRy} fill=${v.buddy.eye}></ellipse>
                        <ellipse cx=${v.buddy.eyeX} cy=${v.buddy.eyeY} rx=${v.buddy.pupilRx} ry=${v.buddy.eyeRy} fill="#0C0A08"></ellipse>
                        <circle cx=${v.buddy.glintX} cy=${v.buddy.glintY} r="0.75" fill="#FFFFFF"></circle>
                        <circle cx=${v.buddy.noseX} cy=${v.buddy.noseY} r=${v.buddy.noseR} fill=${v.buddy.nose}></circle>
                        <path d=${v.buddy.whiskers} fill="none" stroke=${v.buddy.line} stroke-opacity="0.6" stroke-width="0.7" stroke-linecap="round"></path>
                      </g>
                    </g>
                  </svg>
                  ${v.carrying ? html`
                    <span style="position: absolute; left: ${v.carryX}px; top: ${v.carryY}px; padding: 0 3px; background: #FFFFFF; box-shadow: 0 2px 5px rgba(30,38,56,.3); font-family: ${v.fontCss}; font-size: ${v.carrySize}px; line-height: 1.25; color: #1E2638; white-space: nowrap; transform: rotate(14deg); transform-origin: 0 50%; clip-path: polygon(0 8%,14% 0,28% 12%,42% 0,58% 10%,72% 0,86% 12%,100% 4%,100% 92%,86% 100%,72% 88%,58% 100%,42% 90%,28% 100%,14% 88%,0 96%)">${v.chipWord}</span>
                  ` : null}
                </div>
              ` : null}
            </div>
          </div>
        </main>

        
        <aside aria-label="Word hints" style="flex: 1 1 250px; max-width: 320px; min-width: 0; display: flex; flex-direction: column; gap: 10px">
          ${v.hasEaten ? html`
            <section aria-label="Words your buddy took" style="background: #FFF4DF; border: 1px solid #F0CD8E; border-radius: 14px; padding: 14px; display: flex; flex-direction: column; gap: 10px">
              <div style="display: flex; align-items: center; gap: 10px">
                <svg width="44" height="40" viewBox="0 0 124 104" aria-hidden="true">
                  <g transform="translate(-62 -6) scale(1.5)">
                  <path d=${v.buddy.earFar} fill=${v.buddy.earFarColor} stroke=${v.buddy.line} stroke-width="1.2"></path>
                  <path d=${v.buddy.earNear} fill=${v.buddy.body} stroke=${v.buddy.line} stroke-width="1.2"></path>
                  <path d=${v.buddy.earIn} fill=${v.buddy.inner}></path>
                  <path d=${v.buddy.head} fill=${v.buddy.body} stroke=${v.buddy.line} stroke-width="1.4"></path>
                  <path d=${v.buddy.headMark} fill=${v.buddy.mark}></path>
                  <path d=${v.buddy.brow} fill=${v.buddy.mark}></path>
                  <path d=${v.buddy.mask} fill="#2B2A2F"></path>
                  <ellipse cx=${v.buddy.eyeX} cy=${v.buddy.eyeY} rx=${v.buddy.eyeRx} ry=${v.buddy.eyeRy} fill=${v.buddy.eye}></ellipse>
                  <ellipse cx=${v.buddy.eyeX} cy=${v.buddy.eyeY} rx=${v.buddy.pupilRx} ry=${v.buddy.eyeRy} fill="#0C0A08"></ellipse>
                  <circle cx=${v.buddy.noseX} cy=${v.buddy.noseY} r=${v.buddy.noseR} fill=${v.buddy.nose}></circle>
                  </g>
                </svg>
                <h2 style="margin: 0; font-family: Fredoka, sans-serif; font-weight: 600; font-size: 18px; line-height: 1.2">${v.snackTitle}</h2>
              </div>
              ${v.eaten.map((e) => html`
                <div style="background: #FFFFFF; border-radius: 10px; padding: 10px 12px; display: flex; flex-direction: column; gap: 4px; animation: ssPop .3s ease-out">
                  <span style="font-weight: 600; font-size: 16px">“${e.word}” <span style="font-weight: 400; color: #6B5320; font-size: 13px">${e.times}</span></span>
                  <span style="font-size: 14px; line-height: 1.45; color: #33405A">${e.tip}</span>
                </div>
              `)}
            </section>
          ` : null}
          <div style="display: flex; align-items: center; justify-content: space-between; gap: 8px">
            <h2 style="margin: 0; font-family: Fredoka, sans-serif; font-weight: 600; font-size: 20px">Word power</h2>
            <button type="button" class="tool" onClick=${v.toggleAllWords} style="height: 36px; padding: 0 10px; border-radius: 10px; border: 1px solid #C9D2E3; background: #FFFFFF; color: #2448B8; font-size: 13px; cursor: pointer">${v.wordsAllLabel}</button>
          </div>
          ${v.wordHints.map((h) => html`
            <div style="background: #FFFFFF; border: 1px solid #D5DCE8; border-radius: 14px; overflow: hidden">
              <button type="button" class="tool" onClick=${h.toggle} aria-expanded=${h.expanded} style="width: 100%; min-height: 48px; padding: 10px 12px; border: 0; background: transparent; display: flex; align-items: center; gap: 10px; text-align: left; cursor: pointer; color: #1E2638">
                <span style="flex: none; width: 26px; height: 26px; border-radius: 8px; background: #DCE7FB; display: flex; align-items: center; justify-content: center"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#2448B8" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 18h6M10 22h4M12 2a7 7 0 0 0-4 12.7V17h8v-2.3A7 7 0 0 0 12 2z"></path></svg></span>
                <span style="flex: 1 1 auto; font-weight: 600; font-size: 15px; line-height: 1.3">${h.title}</span>
                <span style="flex: none; font-size: 12px; color: #2448B8">${h.cue}</span>
              </button>
              ${h.open ? html`
                <p style="margin: 0; padding: 0 14px 14px 48px; font-size: 15px; line-height: 1.55; color: #33405A; white-space: pre-line">${h.body}</p>
              ` : null}
            </div>
          `)}
        </aside>
      </div>

      
      ${v.showSend ? html`
        <div style="position: fixed; left: 0; top: 0; right: 0; bottom: 0; background: rgba(30,38,56,.45); display: flex; align-items: center; justify-content: center; padding: 20px; box-sizing: border-box; z-index: 20">
          <div role="dialog" aria-modal="true" aria-labelledby="sendTitle" style="background: #FFFFFF; border-radius: 20px; padding: 28px; width: 100%; max-width: 520px; box-sizing: border-box; display: flex; flex-direction: column; gap: 18px; box-shadow: 0 20px 50px rgba(30,38,56,.3)">
            <h2 id="sendTitle" style="margin: 0; font-family: Fredoka, sans-serif; font-weight: 600; font-size: 28px">Send to Google Classroom</h2>
            <ol style="margin: 0; padding-left: 22px; display: flex; flex-direction: column; gap: 14px; font-size: 16px; line-height: 1.5">
              <li>
                <span>Copy your writing. Your title, font, size and lists come too.</span>
                <div style="display: flex; align-items: center; gap: 12px; margin-top: 8px; flex-wrap: wrap">
                  <button type="button" onClick=${v.doCopy} style="height: 48px; padding: 0 20px; border-radius: 12px; border: 0; background: #2448B8; color: #FFFFFF; font-weight: 600; font-size: 16px; cursor: pointer">Copy my writing</button>
                  <span role="status" style="font-size: 15px; color: ${v.copyColor}">${v.copyMsg}</span>
                </div>
              </li>
              <li>
                <span>Open your class, then open the assignment and your Google Doc.</span>
                <div style="margin-top: 8px"><a href="https://classroom.google.com/" target="_blank" rel="noopener" style="display: inline-flex; align-items: center; height: 48px; padding: 0 18px; border-radius: 12px; border: 2px solid #2448B8; color: #2448B8; font-weight: 600; text-decoration: none">Open Google Classroom</a></div>
              </li>
              <li><span>Click inside the doc and paste: press <strong>Ctrl + V</strong> (or <strong>⌘ + V</strong> on a Mac). Then hand it in.</span></li>
            </ol>
            <p style="margin: 0; font-size: 14px; color: #4A5468">No assignment yet? <a href="https://docs.new" target="_blank" rel="noopener">Start a new Google Doc</a> and paste there.</p>
            <div style="display: flex; justify-content: flex-end">
              <button type="button" class="tool" onClick=${v.closeSend} style="height: 44px; padding: 0 18px; border-radius: 12px; border: 1px solid #C9D2E3; background: #FFFFFF; color: #1E2638; font-size: 15px; cursor: pointer">Close</button>
            </div>
          </div>
        </div>
      ` : null}
    </div>
  ` : null}
</div>`;
  }
}

render(html`<${App} />`, document.getElementById("app"));
