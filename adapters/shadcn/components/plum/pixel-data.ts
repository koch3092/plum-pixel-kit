// Plum Pixel — pixel data: the 8×8 pixel icons, the 24×24 line icons (SVG paths) and the 16×16 portraits.
// General-purpose defaults; add your own product's icons and portraits freely (same grammar).

/** 8×8 pixel icons: "#" is ink (currentColor). */
export const PIXEL_ICONS: Record<string, string[]> = {
  "dashboard": [
    "########",
    "#..#..##",
    "#..#..##",
    "########",
    "##..#..#",
    "##..#..#",
    "########",
    "........"
  ],
  "puzzle": [
    "..##....",
    ".####...",
    "..##.##.",
    "#######.",
    "#######.",
    "..##.##.",
    ".####...",
    "..##...."
  ],
  "target": [
    "..####..",
    ".#....#.",
    "#..##..#",
    "#.#..#.#",
    "#.#..#.#",
    "#..##..#",
    ".#....#.",
    "..####.."
  ],
  "grid": [
    "###.###.",
    "#.#.#.#.",
    "###.###.",
    "........",
    "###.###.",
    "#.#.#.#.",
    "###.###.",
    "........"
  ],
  "replay": [
    "..###...",
    ".#...#..",
    "#.....#.",
    "#..#..#.",
    "#..##.#.",
    "#.....#.",
    ".#...#..",
    "..###..."
  ],
  "person": [
    "..###...",
    ".#####..",
    ".#####..",
    "..###...",
    "........",
    ".#####..",
    "#######.",
    "#######."
  ],
  "friends": [
    "..##....",
    ".####...",
    ".####.#.",
    "..##.###",
    "......#.",
    ".####...",
    "######..",
    "######.."
  ],
  "login": [
    "...####.",
    "...#..#.",
    "#..#..#.",
    "####..#.",
    "#..#..#.",
    "...#..#.",
    "...####.",
    "........"
  ],
  "gear": [
    "..#..#..",
    ".######.",
    "##....##",
    ".#.##.#.",
    ".#.##.#.",
    "##....##",
    ".######.",
    "..#..#.."
  ],
  "book": [
    "######..",
    "#....##.",
    "#.##.#.#",
    "#....#.#",
    "#.##.#.#",
    "#....#.#",
    "######.#",
    ".#######"
  ]
};

/** 24×24 line icons, stroke 2, round caps: the inner markup of each <svg>. */
export const LINE_ICONS: Record<string, string> = {
  "alert": "<path d=\"M12 4 2.5 20h19L12 4Z\"></path><path d=\"M12 10v4.5M12 17.5h.01\"></path>",
  "chart": "<path d=\"M4 20h16\"></path><path d=\"M7 16v-5M12 16V6M17 16v-8\"></path>",
  "check": "<path d=\"m5 12.5 4.5 4.5L19 7.5\"></path>",
  "close": "<path d=\"M6 6l12 12M18 6 6 18\"></path>",
  "download": "<path d=\"M12 3v12m0 0-4.5-4.5M12 15l4.5-4.5M4 20h16\"></path>",
  "flag": "<path d=\"M5 21V4\"></path><path d=\"M5 4h12l-2.5 4.5L17 13H5\"></path>",
  "history": "<path d=\"M3.5 12a8.5 8.5 0 1 0 2.5-6\"></path><path d=\"M3.5 4v4h4\"></path><path d=\"M12 8v4l3 2\"></path>",
  "info": "<circle cx=\"12\" cy=\"12\" r=\"9\"></circle><path d=\"M12 11v5M12 8h.01\"></path>",
  "key": "<circle cx=\"8\" cy=\"15\" r=\"4\"></circle><path d=\"m11 12 8.5-8.5M16 7l2.5 2.5M13.5 9.5 16 12\"></path>",
  "list": "<rect x=\"4\" y=\"3\" width=\"16\" height=\"18\" rx=\"2\"></rect><path d=\"M8 8h8M8 12h8M8 16h5\"></path>",
  "lock": "<rect x=\"5\" y=\"11\" width=\"14\" height=\"10\" rx=\"2\"></rect><path d=\"M8 11V8a4 4 0 0 1 8 0v3\"></path>",
  "monitor": "<rect x=\"3\" y=\"4\" width=\"18\" height=\"12\" rx=\"2\"></rect><path d=\"M8 20h8M12 16v4\"></path>",
  "phone": "<rect x=\"7\" y=\"2.5\" width=\"10\" height=\"19\" rx=\"2.5\"></rect><path d=\"M11 18h2\"></path>",
  "search": "<circle cx=\"11\" cy=\"11\" r=\"7\"></circle><path d=\"m20 20-3.5-3.5\"></path>",
  "shield": "<path d=\"M12 3 4.5 6v5.5c0 4.6 3.2 8.2 7.5 9.5 4.3-1.3 7.5-4.9 7.5-9.5V6L12 3Z\"></path><path d=\"M12 8v4.5M12 16h.01\"></path>",
  "terminal": "<rect x=\"3\" y=\"4\" width=\"18\" height=\"16\" rx=\"2\"></rect><path d=\"m7 9 3 3-3 3M13 15h4\"></path>",
  "users": "<circle cx=\"9\" cy=\"8\" r=\"3.5\"></circle><path d=\"M2.5 20c0-3.6 2.9-6 6.5-6s6.5 2.4 6.5 6\"></path><path d=\"M16 4.6a3.5 3.5 0 0 1 0 6.8M18 14.4c2 .7 3.5 2.4 3.5 5.6\"></path>"
};

export type PixelArtData = { id: string; name: string; palette: Record<string, string>; rows: string[] };

/** 16×16 pixel avatars. "." is transparent; "k" is the shared ink outline (#291334). */
export const PIXEL_AVATARS: PixelArtData[] = [
  {
    "id": "cat",
    "name": "橘猫",
    "palette": {
      "k": "#291334",
      "o": "#f2a65a",
      "O": "#d9772b",
      "p": "#ef9fbc",
      "P": "#e45b8c",
      "w": "#faf7f5"
    },
    "rows": [
      "................",
      ".k............k.",
      ".kk..........kk.",
      ".kok........kok.",
      ".kpok......kopk.",
      ".koookkkkkkoook.",
      ".koooooOOoooook.",
      ".kooooOooOooook.",
      ".koowkooookwook.",
      ".kookkooookkook.",
      ".kpooooPPoooopk.",
      ".kooookookooook.",
      ".kooooooooooook.",
      "..kooooooooook..",
      "...kkkkkkkkkk...",
      "................"
    ]
  },
  {
    "id": "plant",
    "name": "盆栽",
    "palette": {
      "k": "#291334",
      "g": "#7fb24a",
      "G": "#4f7330",
      "r": "#e07a4f",
      "R": "#b85a35",
      "w": "#faf7f5"
    },
    "rows": [
      "................",
      ".......kk.......",
      "......kggk......",
      "..kk..kggk..kk..",
      ".kggk.kggk.kggk.",
      ".kgGgkkggkkgGgk.",
      "..kgGGkggkGGgk..",
      "...kkGkggkGkk...",
      ".....kkGGkk.....",
      "...kkkkkkkkkk...",
      "..krrrrrrrrrrk..",
      "..kRRRRRRRRRRk..",
      "...krwrrrrrrk...",
      "...krrrrrrrrk...",
      "....krrrrrrk....",
      "....kkkkkkkk...."
    ]
  },
  {
    "id": "rocket",
    "name": "火箭",
    "palette": {
      "k": "#291334",
      "w": "#faf7f5",
      "r": "#e0564f",
      "R": "#b23a36",
      "t": "#65c3c8",
      "T": "#3facb1",
      "y": "#eeaf3a",
      "o": "#f2a65a"
    },
    "rows": [
      ".......kk.......",
      "......krrk......",
      ".....krrrrk.....",
      ".....kwwwwk.....",
      "....kwwwwwwk....",
      "....kwwkkwwk....",
      "....kwktTkwk....",
      "....kwkTTkwk....",
      "....kwwkkwwk....",
      "...kkwwwwwwkk...",
      "..krkwwwwwwkrk..",
      "..krkRRRRRRkrk..",
      "..kkkkkkkkkkkk..",
      ".....kyooyk.....",
      "......kyyk......",
      ".......kk......."
    ]
  },
  {
    "id": "star",
    "name": "星星",
    "palette": {
      "k": "#291334",
      "y": "#eeaf3a",
      "Y": "#da9413",
      "p": "#ef9fbc",
      "w": "#faf7f5"
    },
    "rows": [
      ".......kk.......",
      "......kyYk......",
      "......kyYk......",
      ".....kyyyYk.....",
      ".kkkkkyyyykkkkk.",
      ".kyyyyyyyyyyyYk.",
      "..kyyyyyyyyyYk..",
      "...kykyyyykYk...",
      "...kpyyyyyypk...",
      "....kyykkyYk....",
      "...kyyyyyyyYk...",
      "..kyyyykkyyyYk..",
      "..kyyyk..kyyYk..",
      ".kyyk......kyYk.",
      ".kkk........kkk.",
      "................"
    ]
  },
  {
    "id": "coffee",
    "name": "咖啡",
    "palette": {
      "k": "#291334",
      "w": "#faf7f5",
      "b": "#8b5a2b",
      "t": "#65c3c8",
      "y": "#eeaf3a",
      "m": "#c9b8c9"
    },
    "rows": [
      "................",
      ".....m...m......",
      "......m...m.....",
      ".....m...m......",
      "................",
      "..kkkkkkkkkk....",
      "..kbbbbbbbbk....",
      "..kwwwwwwwwkkk..",
      "..kwwwwwwwwk.k..",
      "..kttttttttk.k..",
      "..kwwwwwwwwkkk..",
      "..kwwwwwwwwk....",
      "...kwwwwwwk.....",
      "....kkkkkk......",
      ".kyyyyyyyyyyk...",
      "..kkkkkkkkkk...."
    ]
  },
  {
    "id": "book",
    "name": "书本",
    "palette": {
      "k": "#291334",
      "p": "#65c3c8",
      "P": "#3facb1",
      "w": "#faf7f5",
      "y": "#eeaf3a"
    },
    "rows": [
      "................",
      "..kkkkkkkkkkk...",
      "..kPppppppppk...",
      "..kPppppppppk...",
      "..kPpkkkkkppk...",
      "..kPpkwwwkppk...",
      "..kPpkkkkkppk...",
      "..kPppppppppk...",
      "..kPppppppppk...",
      "..kPppppppppk...",
      "..kPppppppppk...",
      "..kPkkkkkkkkkk..",
      "..kPwwwwwwwwwk..",
      "..kkkkkkkykkkk..",
      ".........yk.....",
      "................"
    ]
  },
  {
    "id": "planet",
    "name": "星球",
    "palette": {
      "k": "#291334",
      "t": "#65c3c8",
      "T": "#3facb1",
      "w": "#faf7f5",
      "y": "#eeaf3a",
      "Y": "#da9413"
    },
    "rows": [
      "................",
      "................",
      "......kkkk......",
      "....kkttttkk....",
      "...kttwtttttk...",
      "..kttwttttTTTk..",
      "..ktttttttTTTk..",
      "kyyktttttTTTkyyk",
      "kYyyyyyyyyyyyyYk",
      ".kkYYYYYYYYYYkk.",
      "..ktttttTTTTTk..",
      "...kttttTTTTk...",
      "....kkTTTTkk....",
      "......kkkk......",
      "................",
      "................"
    ]
  },
  {
    "id": "heart",
    "name": "爱心",
    "palette": {
      "k": "#291334",
      "p": "#ef9fbc",
      "P": "#e45b8c",
      "w": "#faf7f5"
    },
    "rows": [
      "................",
      "................",
      "..kkkk....kkkk..",
      ".kppppk..kppppk.",
      "kpwwpppkkppppPPk",
      "kpwppppppppppPPk",
      "kppppppppppppPPk",
      "kpppppppppppPPPk",
      ".kppppppppppPPk.",
      "..kppppppppPPk..",
      "...kppppppPPk...",
      "....kppppPPk....",
      ".....kppPPk.....",
      "......kPPk......",
      ".......kk.......",
      "................"
    ]
  }
];
