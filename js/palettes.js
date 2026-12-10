/*
 * Datos de las paletas de Brecaos Color Studio.
 *
 * Para agregar una paleta, copia este bloque y pégalo al final del arreglo:
 *
 * {
 *   id: "mi-paleta",
 *   titleBg: "#FFFFFF",                       // fondo del título
 *   title: [
 *     { text: "Mi", color: "#000000" },     // palabra del título y su color
 *     { text: "Paleta", color: "#333333" }
 *   ],
 *   swatches: [                               // de 2 a 6 colores recomendado
 *     { name: "Nombre", color: "#112233", hover: "#FFFFFF" }
 *   ]
 * },
 *
 * hover: color del texto que aparece al pasar el cursor sobre el color.
 */
const PALETTES = [
  {
    "id": "oceanic-breeze",
    "titleBg": "#407c87",
    "title": [
      {
        "text": "Oceanic",
        "color": "#eef1f6"
      },
      {
        "text": "Breeze",
        "color": "#d3e1e2"
      }
    ],
    "swatches": [
      {
        "name": "Jelly Bean Blue",
        "color": "#407c87",
        "hover": "#d3e1e2"
      },
      {
        "name": "Crystal",
        "color": "#a5dbdd",
        "hover": "#407c87"
      },
      {
        "name": "Gainsboro",
        "color": "#d3e1e2",
        "hover": "#407c87"
      },
      {
        "name": "Anti-Flash White",
        "color": "#eef1f6",
        "hover": "#407c87"
      }
    ]
  },
  {
    "id": "pastel-harmony",
    "titleBg": "#89687D",
    "title": [
      {
        "text": "Pastel",
        "color": "#FCD8CC"
      },
      {
        "text": "Harmony",
        "color": "#A7E0E9"
      }
    ],
    "swatches": [
      {
        "name": "Chinese Violet",
        "color": "#89687D",
        "hover": "#A7E0E9"
      },
      {
        "name": "Unbleached Silk",
        "color": "#FCD8CC",
        "hover": "#89687D"
      },
      {
        "name": "Seashell",
        "color": "#FFF7EC",
        "hover": "#89687D"
      },
      {
        "name": "Non-Photo Blue",
        "color": "#A7E0E9",
        "hover": "#89687D"
      }
    ]
  },
  {
    "id": "earthy-elegance",
    "titleBg": "#3C3D42",
    "title": [
      {
        "text": "Earthy",
        "color": "#9CCD62"
      },
      {
        "text": "Elegance",
        "color": "#E0DDCA"
      }
    ],
    "swatches": [
      {
        "name": "Arsenic",
        "color": "#3C3D42",
        "hover": "#9CCD62"
      },
      {
        "name": "Pistachio",
        "color": "#9CCD62",
        "hover": "#3C3D42"
      },
      {
        "name": "Beige",
        "color": "#F6F8E2",
        "hover": "#3C3D42"
      },
      {
        "name": "Bone",
        "color": "#E0DDCA",
        "hover": "#3C3D42"
      }
    ]
  },
  {
    "id": "vibrant-sunset",
    "titleBg": "#F57C51",
    "title": [
      {
        "text": "Vibrant",
        "color": "#FCBC58"
      },
      {
        "text": "Sunset",
        "color": "#E0DDCA"
      }
    ],
    "swatches": [
      {
        "name": "Mandarin",
        "color": "#F57C51",
        "hover": "#FCBC58"
      },
      {
        "name": "Maximum Yellow Red",
        "color": "#FCBC58",
        "hover": "#F57C51"
      },
      {
        "name": "Beige",
        "color": "#F6F8E2",
        "hover": "#F57C51"
      },
      {
        "name": "Bone",
        "color": "#E0DDCA",
        "hover": "#F57C51"
      }
    ]
  },
  {
    "id": "vintage-elegance",
    "titleBg": "#2FA1DA",
    "title": [
      {
        "text": "Vintage",
        "color": "#F1D39D"
      },
      {
        "text": "Elegance",
        "color": "#F8CBC5"
      }
    ],
    "swatches": [
      {
        "name": "Battery Charged Blue",
        "color": "#2EA1DA",
        "hover": "#F8CBC5"
      },
      {
        "name": "Deep Champagne",
        "color": "#F1D39D",
        "hover": "#2EA1DA"
      },
      {
        "name": "Old Lace",
        "color": "#FCF5E5",
        "hover": "#2EA1DA"
      },
      {
        "name": "Light Red",
        "color": "#F8CBC5",
        "hover": "#2EA1DA"
      }
    ]
  },
  {
    "id": "coton-candy-seascape",
    "titleBg": "#38B4D0",
    "title": [
      {
        "text": "Coton Candy",
        "color": "#FAC7C3"
      },
      {
        "text": "Seascape",
        "color": "#A9E2F5"
      }
    ],
    "swatches": [
      {
        "name": "Maximum Blue",
        "color": "#38B4D0",
        "hover": "#FAC7C3"
      },
      {
        "name": "Baby Pink",
        "color": "#FAC7C3",
        "hover": "#38B4D0"
      },
      {
        "name": "Seashell",
        "color": "#FFF7EC",
        "hover": "#38B4D0"
      },
      {
        "name": "Blizzard Blue",
        "color": "#A9E2F5",
        "hover": "#38B4D0"
      }
    ]
  },
  {
    "id": "monochromatic-tranquility",
    "titleBg": "#555A54",
    "title": [
      {
        "text": "Monochromatic",
        "color": "#E1DDD2"
      },
      {
        "text": "Tranquility",
        "color": "#F7F2EF"
      }
    ],
    "swatches": [
      {
        "name": "Ebony",
        "color": "#555A54",
        "hover": "#E1DDD2"
      },
      {
        "name": "Black Shadows",
        "color": "#BFBBAF",
        "hover": "#555A54"
      },
      {
        "name": "White Coffee",
        "color": "#E1DDD2",
        "hover": "#555A54"
      },
      {
        "name": "Isabelline",
        "color": "#F7F2EF",
        "hover": "#555A54"
      }
    ]
  },
  {
    "id": "floral-elegance",
    "titleBg": "#D1114D",
    "title": [
      {
        "text": "Floral",
        "color": "#F38592"
      },
      {
        "text": "Elegance",
        "color": "#EED5D1"
      }
    ],
    "swatches": [
      {
        "name": "Debian Red",
        "color": "#D1114D",
        "hover": "#EED5D1"
      },
      {
        "name": "Mystic",
        "color": "#D6517C",
        "hover": "#EED5D1"
      },
      {
        "name": "Champagne Pink",
        "color": "#EED5D1",
        "hover": "#D1114D"
      },
      {
        "name": "Tulip",
        "color": "#F38592",
        "hover": "#EED5D1"
      }
    ]
  },
  {
    "id": "tropical-zest",
    "titleBg": "#035A53",
    "title": [
      {
        "text": "Tropical",
        "color": "#FEFEE3"
      },
      {
        "text": "Zest",
        "color": "#FCFAEF"
      }
    ],
    "swatches": [
      {
        "name": "Floral White",
        "color": "#FCFAEF",
        "hover": "#035A53"
      },
      {
        "name": "Bitter Lime",
        "color": "#BDF606",
        "hover": "#035A53"
      },
      {
        "name": "Booger Buster",
        "color": "#D8E267",
        "hover": "#035A53"
      },
      {
        "name": "Bangladesh Green",
        "color": "#035A53",
        "hover": "#FCFAEF"
      }
    ]
  },
  {
    "id": "vintage-charm",
    "titleBg": "#D67888",
    "title": [
      {
        "text": "Vintage",
        "color": "#FDEADC"
      },
      {
        "text": "Charm",
        "color": "#FDEADC"
      }
    ],
    "swatches": [
      {
        "name": "Charm",
        "color": "#D67888",
        "hover": "#FDEADC"
      },
      {
        "name": "Antique White",
        "color": "#FDEADC",
        "hover": "#D67888"
      }
    ]
  },
  {
    "id": "autumn-confections",
    "titleBg": "#191007",
    "title": [
      {
        "text": "Autumn",
        "color": "#FDEADC"
      },
      {
        "text": "Confections",
        "color": "#FDEADC"
      }
    ],
    "swatches": [
      {
        "name": "Licorice",
        "color": "#191007",
        "hover": "#F4C198"
      },
      {
        "name": "Peach-Orange",
        "color": "#F4C198",
        "hover": "#191007"
      },
      {
        "name": "Eggshell",
        "color": "#F4E5D7",
        "hover": "#191007"
      }
    ]
  },
  {
    "id": "soothing-greens",
    "titleBg": "#2D452F",
    "title": [
      {
        "text": "Soothing",
        "color": "#6B9D4A"
      },
      {
        "text": "Greens",
        "color": "#CFE2CE"
      }
    ],
    "swatches": [
      {
        "name": "Kombu Green",
        "color": "#2D452F",
        "hover": "#CFE2CE"
      },
      {
        "name": "Feldgrau",
        "color": "#4C6A4B",
        "hover": "#CFE2CE"
      },
      {
        "name": "Palm Leaf",
        "color": "#6B9D4A",
        "hover": "#CFE2CE"
      },
      {
        "name": "Light Gray",
        "color": "#CFE2CE",
        "hover": "#2D452F"
      }
    ]
  },
  {
    "id": "urban-tranquility",
    "titleBg": "#0F0F0F",
    "title": [
      {
        "text": "Urban",
        "color": "#89EF78"
      },
      {
        "text": "Tranquility",
        "color": "#F7F7F7"
      }
    ],
    "swatches": [
      {
        "name": "Smoky Black",
        "color": "#0F0F0F",
        "hover": "#89EF78"
      },
      {
        "name": "Light Green",
        "color": "#89EF78",
        "hover": "#0F0F0F"
      },
      {
        "name": "Cultured",
        "color": "#F7F7F7",
        "hover": "#0F0F0F"
      }
    ]
  },
  {
    "id": "nocturnal-neon",
    "titleBg": "#000000",
    "title": [
      {
        "text": "Nocturnal",
        "color": "#C4F112"
      },
      {
        "text": "Neon",
        "color": "#C4F112"
      }
    ],
    "swatches": [
      {
        "name": "Smoky Black",
        "color": "#000000",
        "hover": "#C4F112"
      },
      {
        "name": "Eerie Black",
        "color": "#1E1E1E",
        "hover": "#C4F112"
      },
      {
        "name": "Arctic Lime",
        "color": "#C4F112",
        "hover": "#000000"
      }
    ],
    "theme": {
      "light": "#1E1E1E",
      "dark": "#000000",
      "mid": "#1E1E1E",
      "soft": "#C4F112",
      "ink": "#C4F112",
      "onDark": "#C4F112",
      "onMid": "#C4F112",
      "onSoft": "#000000",
      "line": "#000000",
      "shadow": "#000000"
    }
  },
  {
    "id": "tropical-sunshine",
    "titleBg": "#FF4242",
    "title": [
      {
        "text": "Tropical",
        "color": "#FEFEE3"
      },
      {
        "text": "Sunshine",
        "color": "#261C15"
      }
    ],
    "swatches": [
      {
        "name": "Coral Red",
        "color": "#FF4242",
        "hover": "#261C15"
      },
      {
        "name": "Light Yellow",
        "color": "#FEFEE3",
        "hover": "#261C15"
      },
      {
        "name": "Black Chocolate",
        "color": "#261C15",
        "hover": "#FF4242"
      }
    ]
  },
  {
    "id": "netflix",
    "font": "Bebas Neue",
    "titleBg": "#21201E",
    "title": [
      {
        "text": "NETFLIX",
        "color": "#E20A17"
      }
    ],
    "swatches": [
      {
        "name": "Cadmium Red",
        "color": "#E20A17",
        "hover": "#21201E"
      },
      {
        "name": "Firebrick",
        "color": "#B71C22",
        "hover": "#21201E"
      },
      {
        "name": "Raisin Black",
        "color": "#21201E",
        "hover": "#E20A17"
      },
      {
        "name": "Anti-Flash White",
        "color": "#F4F5EF",
        "hover": "#E20A17"
      }
    ]
  },
  {
    "id": "mystic-orchid",
    "titleBg": "#C8A3DD",
    "title": [
      {
        "text": "Mystic",
        "color": "#3C2035"
      },
      {
        "text": "Orchid",
        "color": "#64419A"
      }
    ],
    "swatches": [
      {
        "name": "Wisteria",
        "color": "#C8A3DD",
        "hover": "#3C2035"
      },
      {
        "name": "Dark Purple",
        "color": "#3C2035",
        "hover": "#C8A3DD"
      },
      {
        "name": "Purple Heart",
        "color": "#64419A",
        "hover": "#C8A3DD"
      }
    ]
  },
  {
    "id": "clean-spring-morning",
    "titleBg": "#151515",
    "title": [
      {
        "text": "Clean Spring",
        "color": "#85DD74"
      },
      {
        "text": "Morning",
        "color": "#E1F782"
      }
    ],
    "swatches": [
      {
        "name": "Chinese Black",
        "color": "#151515",
        "hover": "#85DD74"
      },
      {
        "name": "Pastel Green",
        "color": "#85DD74",
        "hover": "#151515"
      },
      {
        "name": "Mindaro",
        "color": "#E1F782",
        "hover": "#151515"
      },
      {
        "name": "White",
        "color": "#FFFFFF",
        "hover": "#151515"
      }
    ]
  },
  {
    "id": "deep-blue-skies",
    "titleBg": "#04B2D9",
    "title": [
      {
        "text": "Deep Blue",
        "color": "#048ABF"
      },
      {
        "text": "Skies",
        "color": "#023859"
      }
    ],
    "swatches": [
      {
        "name": "Cyan (Process)",
        "color": "#04B2D9",
        "hover": "#023859"
      },
      {
        "name": "Blue (NCS)",
        "color": "#048ABF",
        "hover": "#023859"
      },
      {
        "name": "Prussian Blue",
        "color": "#023859",
        "hover": "#04B2D9"
      }
    ]
  },
  {
    "id": "oceanic-radiance",
    "titleBg": "#05DBF2",
    "title": [
      {
        "text": "Oceanic",
        "color": "#020659"
      },
      {
        "text": "Radiance",
        "color": "#0486B9"
      }
    ],
    "swatches": [
      {
        "name": "Vivid Sky Blue",
        "color": "#05DBF2",
        "hover": "#020659"
      },
      {
        "name": "Cetacean Blue",
        "color": "#020659",
        "hover": "#0486B9"
      },
      {
        "name": "Blue (NCS)",
        "color": "#0486B9",
        "hover": "#020659"
      }
    ]
  },
  {
    "id": "mystic-monochrome",
    "titleBg": "#0D0F0E",
    "title": [
      {
        "text": "Mystic",
        "color": "#C469AC"
      },
      {
        "text": "Monochrome",
        "color": "#D7D2D6"
      }
    ],
    "swatches": [
      {
        "name": "Smoky Black",
        "color": "#0D0F0E",
        "hover": "#C469AC"
      },
      {
        "name": "Super Pink",
        "color": "#C469AC",
        "hover": "#0D0F0E"
      },
      {
        "name": "Light Gray",
        "color": "#D7D2D6",
        "hover": "#0D0F0E"
      }
    ]
  },
  {
    "id": "subtle-neutrals",
    "titleBg": "#043C4B",
    "title": [
      {
        "text": "Subtle",
        "color": "#DCB187"
      },
      {
        "text": "Neutrals",
        "color": "#F4EDE6"
      }
    ],
    "swatches": [
      {
        "name": "Warm Black",
        "color": "#043C4B",
        "hover": "#DCB187"
      },
      {
        "name": "Burlywood",
        "color": "#DCB187",
        "hover": "#043C4B"
      },
      {
        "name": "Alabaster",
        "color": "#F4EDE6",
        "hover": "#043C4B"
      }
    ]
  },
  {
    "id": "serenity-in-nature",
    "titleBg": "#0C2A28",
    "title": [
      {
        "text": "Serenity",
        "color": "#CD5B43"
      },
      {
        "text": "in Nature",
        "color": "#E4E1B6"
      }
    ],
    "swatches": [
      {
        "name": "Phthalo Green",
        "color": "#0C2A28",
        "hover": "#E4E1B6"
      },
      {
        "name": "Dark Coral",
        "color": "#CD5B43",
        "hover": "#E4E1B6"
      },
      {
        "name": "Cookies and Cream",
        "color": "#E4E1B6",
        "hover": "#0C2A28"
      }
    ]
  },
  {
    "id": "celestial-harvest",
    "titleBg": "#5a3d2b",
    "title": [
      {
        "text": "Celestial",
        "color": "#FBBA00"
      },
      {
        "text": "Harvest",
        "color": "#E5781E"
      }
    ],
    "swatches": [
      {
        "name": "Cosmic Latte",
        "color": "#FDF9E3",
        "hover": "#5A3D2B"
      },
      {
        "name": "Selective Yellow",
        "color": "#FBBA00",
        "hover": "#5A3D2B"
      },
      {
        "name": "Vivid Tangelo",
        "color": "#E5781E",
        "hover": "#FDF9E3"
      },
      {
        "name": "Royal Brown",
        "color": "#5A3D2B",
        "hover": "#FDF9E3"
      }
    ]
  },
  {
    "id": "pastel-oasis",
    "titleBg": "#004F40",
    "title": [
      {
        "text": "Pastel",
        "color": "#EDBB6C"
      },
      {
        "text": "Oasis",
        "color": "#FFFFFC"
      }
    ],
    "swatches": [
      {
        "name": "Blue-Green (Color Wheel)",
        "color": "#004F40",
        "hover": "#FFFFFC"
      },
      {
        "name": "Middle Yellow Red",
        "color": "#EDBB6C",
        "hover": "#004F40"
      },
      {
        "name": "Baby Powder",
        "color": "#FFFFFC",
        "hover": "#004F40"
      }
    ]
  },
  {
    "id": "autumnal-glow",
    "titleBg": "#01605A",
    "title": [
      {
        "text": "Autumnal",
        "color": "#FFD0A8"
      },
      {
        "text": "Glow",
        "color": "#FFD0A8"
      }
    ],
    "swatches": [
      {
        "name": "Princeton Orange",
        "color": "#FF862D",
        "hover": "#FFFFFC"
      },
      {
        "name": "Bangladesh Green",
        "color": "#01605A",
        "hover": "#FFD0A8"
      },
      {
        "name": "Deep Peach",
        "color": "#FFD0A8",
        "hover": "#01605A"
      }
    ]
  },
  {
    "id": "springtime-serenity",
    "titleBg": "#1C1C1A",
    "title": [
      {
        "text": "Springtime",
        "color": "#8AD167"
      },
      {
        "text": "Serenity",
        "color": "#DFDE9F"
      }
    ],
    "swatches": [
      {
        "name": "Eerie Black",
        "color": "#1C1C1A",
        "hover": "#8AD167"
      },
      {
        "name": "Pistachio",
        "color": "#8AD167",
        "hover": "#1C1C1A"
      },
      {
        "name": "Pale Goldenrod",
        "color": "#DFDE9F",
        "hover": "#1C1C1A"
      },
      {
        "name": "White",
        "color": "#FFFFFF",
        "hover": "#1C1C1A"
      }
    ]
  },
  {
    "id": "vivid-contrast",
    "titleBg": "#252422",
    "title": [
      {
        "text": "Vivid",
        "color": "#F24B4B"
      },
      {
        "text": "Contrast",
        "color": "#F2F0D8"
      }
    ],
    "swatches": [
      {
        "name": "Raisin Black",
        "color": "#252422",
        "hover": "#F24B4B"
      },
      {
        "name": "Tart Orange",
        "color": "#F24B4B",
        "hover": "#252422"
      },
      {
        "name": "Eggshell",
        "color": "#F2F0D8",
        "hover": "#252422"
      }
    ]
  },
  {
    "id": "eclat-morado",
    "titleBg": "#DFD0E7",
    "title": [
      {
        "text": "Éclat",
        "color": "#AC84C2"
      },
      {
        "text": "Morado",
        "color": "#8451A0"
      }
    ],
    "swatches": [
      {
        "name": "Languid Lavender",
        "color": "#DFD0E7",
        "hover": "#8451A0"
      },
      {
        "name": "African Violet",
        "color": "#AC84C2",
        "hover": "#DFD0E7"
      },
      {
        "name": "Royal Purple",
        "color": "#8451A0",
        "hover": "#DFD0E7"
      }
    ]
  },
  {
    "id": "vivid-cyber-twilight",
    "titleBg": "#4B3F72",
    "title": [
      {
        "text": "Vivid Cyber",
        "color": "#FF6200"
      },
      {
        "text": "Twilight",
        "color": "#5C5D8D"
      }
    ],
    "swatches": [
      {
        "name": "Vivid Orange",
        "color": "#FF6200",
        "hover": "#4B3F72"
      },
      {
        "name": "UCLA Blue",
        "color": "#5C5D8D",
        "hover": "#FF6200"
      },
      {
        "name": "Cyber Grape",
        "color": "#4B3F72",
        "hover": "#FF6200"
      }
    ]
  },
  {
    "id": "energetic-horizon",
    "titleBg": "#2E7EB1",
    "title": [
      {
        "text": "Energetic",
        "color": "#16AED4"
      },
      {
        "text": "Horizon",
        "color": "#16AED4"
      }
    ],
    "swatches": [
      {
        "name": "Steel Blue",
        "color": "#2E7EB1",
        "hover": "#16AED4"
      },
      {
        "name": "Battery Charged Blue",
        "color": "#16AED4",
        "hover": "#FFFFFF"
      },
      {
        "name": "Royal Orange",
        "color": "#EE983B",
        "hover": "#FFFFFF"
      }
    ]
  },
  {
    "id": "persian-lava-red",
    "titleBg": "#DB965D",
    "title": [
      {
        "text": "Persian",
        "color": "#592615"
      },
      {
        "text": "Lava Red",
        "color": "#D01820"
      }
    ],
    "swatches": [
      {
        "name": "Seal Brown",
        "color": "#592615",
        "hover": "#DB965D"
      },
      {
        "name": "Lava",
        "color": "#D01820",
        "hover": "#DB965D"
      },
      {
        "name": "Persian Orange",
        "color": "#DB965D",
        "hover": "#592615"
      }
    ]
  },
  {
    "id": "moonlit-harmony",
    "titleBg": "#145858",
    "title": [
      {
        "text": "Moonlit",
        "color": "#F7B318"
      },
      {
        "text": "Harmony",
        "color": "#C8E0CA"
      }
    ],
    "swatches": [
      {
        "name": "Midnight Green (Eagle Green)",
        "color": "#145858",
        "hover": "#C8E0CA"
      },
      {
        "name": "American Silver",
        "color": "#C8E0CA",
        "hover": "#145858"
      },
      {
        "name": "Spanish Yellow",
        "color": "#F7B318",
        "hover": "#145858"
      },
      {
        "name": "White",
        "color": "#FFFFFF",
        "hover": "#145858"
      }
    ]
  },
  {
    "id": "regal-earth-tones",
    "titleBg": "#F6B25A",
    "title": [
      {
        "text": "Regal Earth",
        "color": "#AA5039"
      },
      {
        "text": "Tones",
        "color": "#563B2C"
      }
    ],
    "swatches": [
      {
        "name": "Brown (Crayola)",
        "color": "#AA5039",
        "hover": "#F6B25A"
      },
      {
        "name": "Rajah",
        "color": "#F6B25A",
        "hover": "#563B2C"
      },
      {
        "name": "Royal Brown",
        "color": "#563B2C",
        "hover": "#F6B25A"
      }
    ]
  },
  {
    "id": "mocca-harmony",
    "titleBg": "#45312A",
    "title": [
      {
        "text": "Mocca",
        "color": "#977358"
      },
      {
        "text": "Harmony",
        "color": "#C1A387"
      }
    ],
    "swatches": [
      {
        "name": "Old Burgundy",
        "color": "#45312A",
        "hover": "#C1A387"
      },
      {
        "name": "Liver Chestnut",
        "color": "#977358",
        "hover": "#45312A"
      },
      {
        "name": "Light French Beige",
        "color": "#C1A387",
        "hover": "#45312A"
      }
    ]
  },
  {
    "id": "antiqua-lux-linae",
    "titleBg": "#413029",
    "title": [
      {
        "text": "Antiqua",
        "color": "#ECD592"
      },
      {
        "text": "Lux Linae",
        "color": "#D7CAB8"
      }
    ],
    "swatches": [
      {
        "name": "Old Burgundy",
        "color": "#413029",
        "hover": "#ECD592"
      },
      {
        "name": "Flax",
        "color": "#ECD592",
        "hover": "#413029"
      },
      {
        "name": "Pastel Gray",
        "color": "#D7CAB8",
        "hover": "#413029"
      }
    ]
  },
  {
    "id": "nox-atrum-carota",
    "titleBg": "#01385F",
    "title": [
      {
        "text": "Nox Atrum",
        "color": "#ECE5D2"
      },
      {
        "text": "Carota",
        "color": "#ED8B26"
      }
    ],
    "swatches": [
      {
        "name": "Dark Midnight Blue",
        "color": "#01385F",
        "hover": "#ECE5D2"
      },
      {
        "name": "Carrot Orange",
        "color": "#ED8B26",
        "hover": "#01385F"
      },
      {
        "name": "White Chocolate",
        "color": "#ECE5D2",
        "hover": "#01385F"
      }
    ]
  },
  {
    "id": "coastal-sunset",
    "titleBg": "#0B4B66",
    "title": [
      {
        "text": "Coastal",
        "color": "#B8EFF2"
      },
      {
        "text": "Sunset",
        "color": "#F5841A"
      }
    ],
    "swatches": [
      {
        "name": "Ateneo Blue",
        "color": "#0B4B66",
        "hover": "#B8EFF2"
      },
      {
        "name": "Pale Blue",
        "color": "#B8EFF2",
        "hover": "#0B4B66"
      },
      {
        "name": "Beer",
        "color": "#F5841A",
        "hover": "#B8EFF2"
      },
      {
        "name": "Chinese Black",
        "color": "#0D0D25",
        "hover": "#B8EFF2"
      }
    ]
  },
  {
    "id": "eternal-contrast",
    "titleBg": "#000000",
    "title": [
      {
        "text": "Eternal",
        "color": "#67D3DF"
      },
      {
        "text": "Contrast",
        "color": "#FFFFFF"
      }
    ],
    "swatches": [
      {
        "name": "Black",
        "color": "#000000",
        "hover": "#67D3DF"
      },
      {
        "name": "Sky Blue (Crayola)",
        "color": "#67D3DF",
        "hover": "#000000"
      },
      {
        "name": "White",
        "color": "#FFFFFF",
        "hover": "#000000"
      }
    ]
  },
  {
    "id": "nuit-dargent-olive",
    "titleBg": "#000000",
    "title": [
      {
        "text": "Nuit d'Argent",
        "color": "#706E6F"
      },
      {
        "text": "Olive",
        "color": "#3C3C3C"
      }
    ],
    "swatches": [
      {
        "name": "Black",
        "color": "#000000",
        "hover": "#706E6F"
      },
      {
        "name": "Eerie Black",
        "color": "#1D1D1B",
        "hover": "#706E6F"
      },
      {
        "name": "Black Olive",
        "color": "#3C3C3C",
        "hover": "#000000"
      },
      {
        "name": "Davy's Gray",
        "color": "#575757",
        "hover": "#000000"
      },
      {
        "name": "Dark Silver",
        "color": "#706E6F",
        "hover": "#000000"
      }
    ]
  },
  {
    "id": "ember-essence",
    "titleBg": "#30475E",
    "title": [
      {
        "text": "Ember",
        "color": "#F7F7F7"
      },
      {
        "text": "Essence",
        "color": "#F05454"
      }
    ],
    "swatches": [
      {
        "name": "Charcoal",
        "color": "#30475E",
        "hover": "#F7F7F7"
      },
      {
        "name": "Fire Opal",
        "color": "#F05454",
        "hover": "#F7F7F7"
      },
      {
        "name": "Cultured",
        "color": "#F7F7F7",
        "hover": "#30475E"
      }
    ]
  },
  {
    "id": "rustic-twilight",
    "titleBg": "#181F30",
    "title": [
      {
        "text": "Rustic",
        "color": "#E77E58"
      },
      {
        "text": "Twilight",
        "color": "#EACECB"
      }
    ],
    "swatches": [
      {
        "name": "Dark Gunmetal",
        "color": "#181F30",
        "hover": "#EACECB"
      },
      {
        "name": "Burnt Sienna",
        "color": "#E77E58",
        "hover": "#181F30"
      },
      {
        "name": "Dust Storm",
        "color": "#EACECB",
        "hover": "#181F30"
      }
    ]
  },
  {
    "id": "vintage-whispers",
    "titleBg": "#1B1B1B",
    "title": [
      {
        "text": "Vintage",
        "color": "#D2AC7F"
      },
      {
        "text": "Whispers",
        "color": "#FFEFDD"
      }
    ],
    "swatches": [
      {
        "name": "Eerie Black",
        "color": "#1B1B1B",
        "hover": "#D2AC7F"
      },
      {
        "name": "Light French Beige",
        "color": "#D2AC7F",
        "hover": "#1B1B1B"
      },
      {
        "name": "Papaya Whip",
        "color": "#FFEFDD",
        "hover": "#1B1B1B"
      }
    ]
  },
  {
    "id": "eclat-de-lespace",
    "titleBg": "#DAE1E7",
    "title": [
      {
        "text": "Éclat de",
        "color": "#142850"
      },
      {
        "text": "l'Espace",
        "color": "#00909E"
      }
    ],
    "swatches": [
      {
        "name": "Gainsboro",
        "color": "#DAE1E7",
        "hover": "#142850"
      },
      {
        "name": "Space Cadet",
        "color": "#142850",
        "hover": "#DAE1E7"
      },
      {
        "name": "Viridian Green",
        "color": "#00909E",
        "hover": "#DAE1E7"
      }
    ]
  },
  {
    "id": "vintage-twilight",
    "titleBg": "#355070",
    "title": [
      {
        "text": "Vintage",
        "color": "#E56B6F"
      },
      {
        "text": "Twilight",
        "color": "#EAAC8B"
      }
    ],
    "swatches": [
      {
        "name": "Police Blue",
        "color": "#355070",
        "hover": "#E56B6F"
      },
      {
        "name": "Old Lavender",
        "color": "#6D597A",
        "hover": "#E88C7D"
      },
      {
        "name": "Rose Gold",
        "color": "#B56576",
        "hover": "#EAAC8B"
      },
      {
        "name": "Light Carmine Pink",
        "color": "#E56B6F",
        "hover": "#355070"
      },
      {
        "name": "Dark Salmon",
        "color": "#E88C7D",
        "hover": "#6D597A"
      },
      {
        "name": "Tumbleweed",
        "color": "#EAAC8B",
        "hover": "#6D597A"
      }
    ]
  },
  {
    "id": "serenade-in-the-desert",
    "titleBg": "#1C1C1C",
    "title": [
      {
        "text": "Serenade in",
        "color": "#23714D"
      },
      {
        "text": "the Desert",
        "color": "#F1CCBA"
      }
    ],
    "swatches": [
      {
        "name": "Eerie Black",
        "color": "#1C1C1C",
        "hover": "#D2AC7F"
      },
      {
        "name": "Dark Spring Green",
        "color": "#23714D",
        "hover": "#1B1B1B"
      },
      {
        "name": "Desert Sand",
        "color": "#F1CCBA",
        "hover": "#1B1B1B"
      }
    ]
  },
  {
    "id": "nigra-uva-salsamentum",
    "titleBg": "#2F2228",
    "title": [
      {
        "text": "Nigra Uva",
        "color": "#E59C71"
      },
      {
        "text": "Salsamentum",
        "color": "#CCAC94"
      }
    ],
    "swatches": [
      {
        "name": "Raisin Black",
        "color": "#2F2228",
        "hover": "#E59C71"
      },
      {
        "name": "Dark Salmon",
        "color": "#E59C71",
        "hover": "#2F2228"
      },
      {
        "name": "Khaki (HTML/CSS)",
        "color": "#CCAC94",
        "hover": "#2F2228"
      }
    ]
  },
  {
    "id": "midnight-tranquility",
    "titleBg": "#72AFC1",
    "title": [
      {
        "text": "Midnight",
        "color": "#0A082D"
      },
      {
        "text": "Tranquility",
        "color": "#16446A"
      }
    ],
    "swatches": [
      {
        "name": "Cetacean Blue",
        "color": "#0A082D",
        "hover": "#72AFC1"
      },
      {
        "name": "Indigio (Rainbow)",
        "color": "#16446A",
        "hover": "#72AFC1"
      },
      {
        "name": "Moonstone Blue",
        "color": "#72AFC1",
        "hover": "#0A082D"
      }
    ]
  },
  {
    "id": "luminous-jungle-nights",
    "titleBg": "#EAF205",
    "title": [
      {
        "text": "Luminous",
        "color": "#010326"
      },
      {
        "text": "Jungle Nights",
        "color": "#02735E"
      }
    ],
    "swatches": [
      {
        "name": "Rich Black (FOGRA29)",
        "color": "#010326",
        "hover": "#EAF205"
      },
      {
        "name": "Titanium Yellow",
        "color": "#EAF205",
        "hover": "#010326"
      },
      {
        "name": "Tropical Rain Forest",
        "color": "#02735E",
        "hover": "#EAF205"
      }
    ]
  },
  {
    "id": "urban-silverstone",
    "titleBg": "#1A1A1A",
    "title": [
      {
        "text": "Urban",
        "color": "#808080"
      },
      {
        "text": "Silverstone",
        "color": "#E6E6E6"
      }
    ],
    "swatches": [
      {
        "name": "Eerie Black",
        "color": "#1A1A1A",
        "hover": "#E6E6E6"
      },
      {
        "name": "Gray (HTML/CSS gray)",
        "color": "#808080",
        "hover": "#E6E6E6"
      },
      {
        "name": "Platinum",
        "color": "#E6E6E6",
        "hover": "#1A1A1A"
      }
    ]
  },
  {
    "id": "nocturnal-elegance",
    "titleBg": "#EFEFEF",
    "title": [
      {
        "text": "Nocturnal",
        "color": "#143AB6"
      },
      {
        "text": "Elegance",
        "color": "#010101"
      }
    ],
    "swatches": [
      {
        "name": "Persian Blue",
        "color": "#143AB6",
        "hover": "#EFEFEF"
      },
      {
        "name": "Black",
        "color": "#010101",
        "hover": "#EFEFEF"
      },
      {
        "name": "Bright Gray",
        "color": "#EFEFEF",
        "hover": "#143AB6"
      }
    ]
  },
  {
    "id": "woodland-tranquility",
    "titleBg": "#0F3327",
    "title": [
      {
        "text": "Woodland",
        "color": "#C97D59"
      },
      {
        "text": "Tranquility",
        "color": "#F2E9E2"
      }
    ],
    "swatches": [
      {
        "name": "Phthalo Green",
        "color": "#0F3327",
        "hover": "#F2E9E2"
      },
      {
        "name": "Copper Red",
        "color": "#C97D59",
        "hover": "#0F3327"
      },
      {
        "name": "Alabaster",
        "color": "#F2E9E2",
        "hover": "#0F3327"
      }
    ]
  },
  {
    "id": "sogno-di-primavera",
    "titleBg": "#132FBA",
    "title": [
      {
        "text": "Sogno di",
        "color": "#FFF6D2"
      },
      {
        "text": "Primavera",
        "color": "#799CF0"
      }
    ],
    "swatches": [
      {
        "name": "Baby Powder",
        "color": "#FFFEFA",
        "hover": "#132FBA"
      },
      {
        "name": "Lemon Chiffon",
        "color": "#FFF6D2",
        "hover": "#132FBA"
      },
      {
        "name": "Cornflower Blue",
        "color": "#799CF0",
        "hover": "#FFF6D2"
      },
      {
        "name": "Persian Blue",
        "color": "#132FBA",
        "hover": "#FFF6D2"
      }
    ]
  },
  {
    "id": "sky-blue-sizzle",
    "titleBg": "#03318C",
    "title": [
      {
        "text": "Sky Blue",
        "color": "#0487D9"
      },
      {
        "text": "Sizzle",
        "color": "#F2A477"
      }
    ],
    "swatches": [
      {
        "name": "Air Force Blue (USAF)",
        "color": "#03318C",
        "hover": "#F2A477"
      },
      {
        "name": "Blue Cola",
        "color": "#0487D9",
        "hover": "#03318C"
      },
      {
        "name": "Light Salmon",
        "color": "#F2A477",
        "hover": "#03318C"
      }
    ]
  },
  {
    "id": "modern-rustique",
    "titleBg": "#232126",
    "title": [
      {
        "text": "Modern",
        "color": "#DE9272"
      },
      {
        "text": "Rustique",
        "color": "#A3A1A4"
      }
    ],
    "swatches": [
      {
        "name": "Raisin Black",
        "color": "#232126",
        "hover": "#A3A1A4"
      },
      {
        "name": "Middle Red",
        "color": "#DE9272",
        "hover": "#232126"
      },
      {
        "name": "Quick Silver",
        "color": "#A3A1A4",
        "hover": "#232126"
      }
    ]
  },
  {
    "id": "urban-elegance",
    "titleBg": "#050206",
    "title": [
      {
        "text": "Urban",
        "color": "#9A8174"
      },
      {
        "text": "Elegance",
        "color": "#FFFFFF"
      }
    ],
    "swatches": [
      {
        "name": "Rich Black (FOGRA39)",
        "color": "#050206",
        "hover": "#9A8174"
      },
      {
        "name": "Black Olive",
        "color": "#3B3B3B",
        "hover": "#9A8174"
      },
      {
        "name": "Beaver",
        "color": "#9A8174",
        "hover": "#050206"
      },
      {
        "name": "White",
        "color": "#FFFFFF",
        "hover": "#050206"
      }
    ]
  },
  {
    "id": "summer-delight",
    "titleBg": "#FFF7EF",
    "title": [
      {
        "text": "Summer",
        "color": "#5F7FF5"
      },
      {
        "text": "Delight",
        "color": "#A8C300"
      }
    ],
    "swatches": [
      {
        "name": "Seashell",
        "color": "#FFF7EF",
        "hover": "#5F7FF5"
      },
      {
        "name": "Blueberry",
        "color": "#5F7FF5",
        "hover": "#FFF7EF"
      },
      {
        "name": "Limerick",
        "color": "#A8C300",
        "hover": "#FFF7EF"
      },
      {
        "name": "Booger Buster",
        "color": "#D9EE5F",
        "hover": "#5F7FF5"
      }
    ]
  },
  {
    "id": "urban-nightfall",
    "titleBg": "#191933",
    "title": [
      {
        "text": "Urban",
        "color": "#FCC050"
      },
      {
        "text": "Nightfall",
        "color": "#379FFF"
      }
    ],
    "swatches": [
      {
        "name": "Dark Gunmetal",
        "color": "#191933",
        "hover": "#FCC050"
      },
      {
        "name": "GO Green",
        "color": "#00B264",
        "hover": "#191933"
      },
      {
        "name": "Brilliant Azure",
        "color": "#379FFF",
        "hover": "#191933"
      },
      {
        "name": "Maize (Crayola)",
        "color": "#FCC050",
        "hover": "#191933"
      }
    ]
  },
  {
    "id": "eclat-de-pomme",
    "titleBg": "#F2B705",
    "title": [
      {
        "text": "Éclat de",
        "color": "#A60303"
      },
      {
        "text": "Pomme",
        "color": "#F20544"
      }
    ],
    "swatches": [
      {
        "name": "Dark Candy Apple Red",
        "color": "#A60303",
        "hover": "#F2B705"
      },
      {
        "name": "American Yellow",
        "color": "#F2B705",
        "hover": "#A60303"
      },
      {
        "name": "Red (Munsell)",
        "color": "#F20544",
        "hover": "#F2B705"
      }
    ]
  },
  {
    "id": "serene-skyline",
    "titleBg": "#242948",
    "title": [
      {
        "text": "Serene",
        "color": "#A98F76"
      },
      {
        "text": "Skyline",
        "color": "#96A4D3"
      }
    ],
    "swatches": [
      {
        "name": "Yankees Blue",
        "color": "#242948",
        "hover": "#A98F76"
      },
      {
        "name": "Ceil",
        "color": "#96A4D3",
        "hover": "#242948"
      },
      {
        "name": "Light Taupe",
        "color": "#A98F76",
        "hover": "#242948"
      }
    ]
  },
  {
    "id": "marine-citrus-splash",
    "titleBg": "#0D1055",
    "title": [
      {
        "text": "Marine",
        "color": "#00CEDC"
      },
      {
        "text": "Citrus Splash",
        "color": "#B4FC02"
      }
    ],
    "swatches": [
      {
        "name": "Cetacean Blue",
        "color": "#0D1055",
        "hover": "#B4FC02"
      },
      {
        "name": "Bitter Lime",
        "color": "#B4FC02",
        "hover": "#0D1055"
      },
      {
        "name": "Dark Turquoise",
        "color": "#00CEDC",
        "hover": "#0D1055"
      }
    ]
  },
  {
    "id": "notte-primaverile",
    "titleBg": "#1B1B1B",
    "title": [
      {
        "text": "Notte",
        "color": "#AEFF00"
      },
      {
        "text": "Primaverile",
        "color": "#FFFFFF"
      }
    ],
    "swatches": [
      {
        "name": "Spring Bud",
        "color": "#AEFF00",
        "hover": "#1B1B1B"
      },
      {
        "name": "Eerie Black",
        "color": "#1B1B1B",
        "hover": "#AEFF00"
      },
      {
        "name": "White",
        "color": "#FFFFFF",
        "hover": "#1B1B1B"
      }
    ]
  },
  {
    "id": "enchanted-woodland",
    "titleBg": "#18604A",
    "title": [
      {
        "text": "Enchanted",
        "color": "#6AB29C"
      },
      {
        "text": "Woodland",
        "color": "#E5D56C"
      }
    ],
    "swatches": [
      {
        "name": "Dark Spring Green",
        "color": "#18604A",
        "hover": "#E5D56C"
      },
      {
        "name": "Green Sheen",
        "color": "#6AB29C",
        "hover": "#18604A"
      },
      {
        "name": "Arylide Yellow",
        "color": "#E5D56C",
        "hover": "#18604A"
      },
      {
        "name": "Cinereous",
        "color": "#95877A",
        "hover": "#E5D56C"
      }
    ]
  },
  {
    "id": "jardin-ethere",
    "titleBg": "#7559D9",
    "title": [
      {
        "text": "Jardin",
        "color": "#D1F257"
      },
      {
        "text": "Éthéré",
        "color": "#AF88B8"
      }
    ],
    "swatches": [
      {
        "name": "Maximum Green Yellow",
        "color": "#D1F257",
        "hover": "#7559D9"
      },
      {
        "name": "Slate Blue",
        "color": "#7559D9",
        "hover": "#D1F257"
      },
      {
        "name": "African Violet",
        "color": "#AF88B8",
        "hover": "#D1F257"
      }
    ]
  },
  {
    "id": "tonalita-autunnali",
    "titleBg": "#E5958E",
    "title": [
      {
        "text": "Tonalità",
        "color": "#220440"
      },
      {
        "text": "Autunnali",
        "color": "#FFB902"
      }
    ],
    "swatches": [
      {
        "name": "Ruddy Pink",
        "color": "#E5958E",
        "hover": "#7559D9"
      },
      {
        "name": "Macaroni and Cheese",
        "color": "#FDB096",
        "hover": "#D1F257"
      },
      {
        "name": "Dark Purple",
        "color": "#220440",
        "hover": "#D1F257"
      },
      {
        "name": "Selective Yellow",
        "color": "#FFB902",
        "hover": "transparent"
      }
    ]
  },
  {
    "id": "sandy-delight",
    "titleBg": "#EDE0D4",
    "title": [
      {
        "text": "Sandy",
        "color": "#B08968"
      },
      {
        "text": "Delight",
        "color": "#7F5539"
      }
    ],
    "swatches": [
      {
        "name": "White Chocolate",
        "color": "#EDE0D4",
        "hover": "#B08968"
      },
      {
        "name": "Desert Sand",
        "color": "#E6CCB2",
        "hover": "#7F5539"
      },
      {
        "name": "Burlywood",
        "color": "#DDB892",
        "hover": "#B08968"
      },
      {
        "name": "Light Taupe",
        "color": "#B08968",
        "hover": "#DDB892"
      },
      {
        "name": "Milk Chocolate",
        "color": "#9C6644",
        "hover": "#E6CCB2"
      },
      {
        "name": "Coconut",
        "color": "#7F5539",
        "hover": "#EDE0D4"
      }
    ]
  },
  {
    "id": "notte-del-deserto",
    "titleBg": "#161616",
    "title": [
      {
        "text": "Notte del",
        "color": "#BF957D"
      },
      {
        "text": "Deserto",
        "color": "#EFCBB3"
      }
    ],
    "swatches": [
      {
        "name": "Chinese Black",
        "color": "#161616",
        "hover": "#BF957D"
      },
      {
        "name": "Pale Taupe",
        "color": "#BF957D",
        "hover": "#161616"
      },
      {
        "name": "Desert Sand",
        "color": "#EFCBB3",
        "hover": "#161616"
      }
    ]
  },
  {
    "id": "botanical-bliss",
    "titleBg": "#718355",
    "title": [
      {
        "text": "Botanical",
        "color": "#B5C99A"
      },
      {
        "text": "Bliss",
        "color": "#E9F5DB"
      }
    ],
    "swatches": [
      {
        "name": "Nyanza",
        "color": "#E9F5DB",
        "hover": "#718355"
      },
      {
        "name": "Tea Green",
        "color": "#CFE1B9",
        "hover": "#718355"
      },
      {
        "name": "Laurel Green",
        "color": "#B5C99A",
        "hover": "#718355"
      },
      {
        "name": "Olivine",
        "color": "#97A97C",
        "hover": "#B5C99A"
      },
      {
        "name": "Moss Green",
        "color": "#87986A",
        "hover": "#CFE1B9"
      },
      {
        "name": "Axolotl",
        "color": "#718355",
        "hover": "#E9F5DB"
      }
    ]
  },
  {
    "id": "earthy-cooper-elegance",
    "titleBg": "#F5F5F5",
    "title": [
      {
        "text": "Earthy Cooper",
        "color": "#8D1908"
      },
      {
        "text": "Elegance",
        "color": "#D0742B"
      }
    ],
    "swatches": [
      {
        "name": "Ochre",
        "color": "#8D1908",
        "hover": "#F5F5F5"
      },
      {
        "name": "Kenyan Cooper",
        "color": "#D0742B",
        "hover": "#F5F5F5"
      },
      {
        "name": "Cultured",
        "color": "#F5F5F5",
        "hover": "#8D1908"
      }
    ]
  },
  {
    "id": "tramonto-marino",
    "titleBg": "#104B53",
    "title": [
      {
        "text": "Tramonto",
        "color": "#D99B5E"
      },
      {
        "text": "Marino",
        "color": "#FAD9B8"
      }
    ],
    "swatches": [
      {
        "name": "Midnight Green (Eagle Green)",
        "color": "#104B53",
        "hover": "#FAD9B8"
      },
      {
        "name": "Persian Orange",
        "color": "#D99B5E",
        "hover": "#104B53"
      },
      {
        "name": "Sandy Tan",
        "color": "#FAD9B8",
        "hover": "#104B53"
      }
    ]
  },
  {
    "id": "opulent-elegance",
    "titleBg": "#26292E",
    "title": [
      {
        "text": "Opulent",
        "color": "#FF75B3"
      },
      {
        "text": "Elegance",
        "color": "#EFEDE0"
      }
    ],
    "swatches": [
      {
        "name": "Hot Pink",
        "color": "#FF75B3",
        "hover": "#EFEDE0"
      },
      {
        "name": "Alabaster",
        "color": "#EFEDE0",
        "hover": "#26292E"
      },
      {
        "name": "Charleston Green",
        "color": "#26292E",
        "hover": "#EFEDE0"
      }
    ]
  },
  {
    "id": "cooper-linen-night",
    "titleBg": "#06050D",
    "title": [
      {
        "text": "Cooper",
        "color": "#C16943"
      },
      {
        "text": "Linen Night",
        "color": "#FAF1E0"
      }
    ],
    "swatches": [
      {
        "name": "Cooper Red",
        "color": "#C16943",
        "hover": "#06050D"
      },
      {
        "name": "Linen",
        "color": "#FAF1E0",
        "hover": "#06050D"
      },
      {
        "name": "Vampire Black",
        "color": "#06050D",
        "hover": "#FAF1E0"
      }
    ]
  },
  {
    "id": "metallic-wilderness",
    "titleBg": "#346173",
    "title": [
      {
        "text": "Metallic",
        "color": "#BF7B54"
      },
      {
        "text": "Wilderness",
        "color": "#84AEBF"
      }
    ],
    "swatches": [
      {
        "name": "Metallic Blue",
        "color": "#346173",
        "hover": "#84AEBF"
      },
      {
        "name": "Deer",
        "color": "#BF7B54",
        "hover": "#84AEBF"
      },
      {
        "name": "Pewter Blue",
        "color": "#84AEBF",
        "hover": "#346173"
      }
    ]
  },
  {
    "id": "elegant-neutrals",
    "titleBg": "#8C251C",
    "title": [
      {
        "text": "Elegant",
        "color": "#DBC9B1"
      },
      {
        "text": "Neutrals",
        "color": "#F2F2F2"
      }
    ],
    "swatches": [
      {
        "name": "Vivid Auburn",
        "color": "#8C251C",
        "hover": "#F2F2F2"
      },
      {
        "name": "Dark Vanilla",
        "color": "#DBC9B1",
        "hover": "#8C251C"
      },
      {
        "name": "Anti-Flash White",
        "color": "#F2F2F2",
        "hover": "#8C251C"
      }
    ]
  },
  {
    "id": "celestial-serenity",
    "titleBg": "#024059",
    "title": [
      {
        "text": "Celestial",
        "color": "#9BE2F2"
      },
      {
        "text": "Serenity",
        "color": "#05AFF2"
      }
    ],
    "swatches": [
      {
        "name": "Non-Photo Blue",
        "color": "#9BE2F2",
        "hover": "#024059"
      },
      {
        "name": "Vivid Cerulean",
        "color": "#05AFF2",
        "hover": "#024059"
      },
      {
        "name": "Midnight Green (Eagle Green)",
        "color": "#024059",
        "hover": "#9BE2F2"
      }
    ]
  },
  {
    "id": "mystical-twilight",
    "titleBg": "#F2CEF2",
    "title": [
      {
        "text": "Mystical",
        "color": "#614ED9"
      },
      {
        "text": "Twilight",
        "color": "#2C3A40"
      }
    ],
    "swatches": [
      {
        "name": "Shampoo",
        "color": "#F2CEF2",
        "hover": "#614ED9"
      },
      {
        "name": "Majorelle Blue",
        "color": "#614ED9",
        "hover": "#F2CEF2"
      },
      {
        "name": "Outer Space (Crayola)",
        "color": "#2C3A40",
        "hover": "#F2CEF2"
      }
    ]
  },
  {
    "id": "fiery-jungle",
    "titleBg": "#D4F7B3",
    "title": [
      {
        "text": "Fiery",
        "color": "#FF3300"
      },
      {
        "text": "Jungle",
        "color": "#011A1E"
      }
    ],
    "swatches": [
      {
        "name": "Rich Black (FOGRA29)",
        "color": "#011A1E",
        "hover": "#D4F7B3"
      },
      {
        "name": "Electric Orange",
        "color": "#FF3300",
        "hover": "#D4F7B3"
      },
      {
        "name": "Tea Green",
        "color": "#D4F7B3",
        "hover": "#011A1E"
      }
    ]
  },
  {
    "id": "enchanted-meadow",
    "titleBg": "#151812",
    "title": [
      {
        "text": "Enchanted",
        "color": "#76CA71"
      },
      {
        "text": "Meadow",
        "color": "#0C5446"
      }
    ],
    "swatches": [
      {
        "name": "Chinese Black",
        "color": "#151812",
        "hover": "#76CA71"
      },
      {
        "name": "Mantis",
        "color": "#6148AA",
        "hover": "#FFFFFF"
      },
      {
        "name": "Plump Purple",
        "color": "#76CA71",
        "hover": "#151812"
      },
      {
        "name": "White",
        "color": "#FFFFFF",
        "hover": "#6148AA"
      }
    ]
  },
  {
    "id": "scarlet-shadow",
    "titleBg": "#1C1C1C",
    "title": [
      {
        "text": "Scarlet",
        "color": "#FA3D3B"
      },
      {
        "text": "Shadow",
        "color": "#C6C6C6"
      }
    ],
    "swatches": [
      {
        "name": "Eerie Black",
        "color": "#1C1C1C",
        "hover": "#C6C6C6"
      },
      {
        "name": "Coral Red",
        "color": "#FA3D3B",
        "hover": "#C6C6C6"
      },
      {
        "name": "Silver Sand",
        "color": "#C6C6C6",
        "hover": "#1C1C1C"
      }
    ]
  },
  {
    "id": "silent-mocca-symphony",
    "titleBg": "#3B283B",
    "title": [
      {
        "text": "Silent Mocca",
        "color": "#85A290"
      },
      {
        "text": "Symphony",
        "color": "#E5DAC6"
      }
    ],
    "swatches": [
      {
        "name": "Black Coffee",
        "color": "#3B283B",
        "hover": "#C6C6C6"
      },
      {
        "name": "Liver Chestnut (Horses)",
        "color": "#583A3D",
        "hover": "#C6C6C6"
      },
      {
        "name": "Morning Blue",
        "color": "#85A290",
        "hover": "#1C1C1C"
      },
      {
        "name": "Bone",
        "color": "#E5DAC6",
        "hover": "transparent"
      }
    ]
  },
  {
    "id": "citrus-meadow",
    "titleBg": "#FCFAEF",
    "title": [
      {
        "text": "Citrus",
        "color": "#FF6700"
      },
      {
        "text": "Meadow",
        "color": null
      }
    ],
    "swatches": [
      {
        "name": "Floral White",
        "color": "#FCFAEF",
        "hover": "#0C5446"
      },
      {
        "name": "Safety Orange (Blaze Orange)",
        "color": "#FF6700",
        "hover": "#DBD0BD"
      },
      {
        "name": "Pastel Gray",
        "color": "#DBD0BD",
        "hover": "#0C5446"
      },
      {
        "name": "Blue-Green (Color Wheel)",
        "color": "#0C5446",
        "hover": "#DBD0BD"
      }
    ]
  },
  {
    "id": "oceanic-citrus-burst",
    "titleBg": "#00537A",
    "title": [
      {
        "text": "Oceanic",
        "color": "#A8E8F9"
      },
      {
        "text": "Citrus Burst",
        "color": "#FFD35B"
      }
    ],
    "swatches": [
      {
        "name": "Fresh Air",
        "color": "#A8E8F9",
        "hover": "#013C58"
      },
      {
        "name": "Dark Cerulean",
        "color": "#00537A",
        "hover": "#F5A201"
      },
      {
        "name": "Prussian Blue",
        "color": "#013C58",
        "hover": "#A8E8F9"
      },
      {
        "name": "Vivid Orange Peel",
        "color": "#F5A201",
        "hover": "#FFD35B"
      },
      {
        "name": "Pastel Orange",
        "color": "#FFBA42",
        "hover": "#00537A"
      },
      {
        "name": "Mustard",
        "color": "#FFD35B",
        "hover": "#F5A201"
      }
    ]
  },
  {
    "id": "gilded-glow",
    "titleBg": "#996513",
    "title": [
      {
        "text": "Gilded",
        "color": "#C2E2FF"
      },
      {
        "text": "Glow",
        "color": "#FDEB7D"
      }
    ],
    "swatches": [
      {
        "name": "Lotion",
        "color": "#FFFDFA",
        "hover": "#996513"
      },
      {
        "name": "Diamond",
        "color": "#C2E2FF",
        "hover": "#996513"
      },
      {
        "name": "Yellow (Crayola)",
        "color": "#FDEB7D",
        "hover": "#996513"
      },
      {
        "name": "Golden Brown",
        "color": "#996513",
        "hover": "#FDEB7D"
      }
    ]
  },
  {
    "id": "umbra-noctic",
    "titleBg": "#211F20",
    "title": [
      {
        "text": "Umbra",
        "color": "#2A3B43"
      },
      {
        "text": "Noctic",
        "color": "#3A7680"
      }
    ],
    "swatches": [
      {
        "name": "Raisin Black",
        "color": "#211F20",
        "hover": "#3A7680"
      },
      {
        "name": "Outer Space (Crayola)",
        "color": "#2A3B43",
        "hover": "#3A7680"
      },
      {
        "name": "Ming",
        "color": "#3A7680",
        "hover": "#211F20"
      }
    ]
  },
  {
    "id": "citrus-grove",
    "titleBg": "#FFFDB0",
    "title": [
      {
        "text": "Citrus",
        "color": "#1D471B"
      },
      {
        "text": "Grove",
        "color": "#000000"
      }
    ],
    "swatches": [
      {
        "name": "Calamansi",
        "color": "#FFFDB0",
        "hover": "#1D471B"
      },
      {
        "name": "Cal Poly Pomona Green",
        "color": "#1D471B",
        "hover": "#FFFDB0"
      },
      {
        "name": "Black",
        "color": "#000000",
        "hover": "#FFFDB0"
      }
    ]
  },
  {
    "id": "autumn-embrace",
    "titleBg": "#0B0E14",
    "title": [
      {
        "text": "Autumn",
        "color": "#ED500A"
      },
      {
        "text": "Embrace",
        "color": "#F8E6DE"
      }
    ],
    "swatches": [
      {
        "name": "Rich Black (FOGRA29)",
        "color": "#0B0E14",
        "hover": "#F8E6DE"
      },
      {
        "name": "Persimmon",
        "color": "#ED500A",
        "hover": "#F8E6DE"
      },
      {
        "name": "Misty Rose",
        "color": "#F8E6DE",
        "hover": "#ED500A"
      }
    ]
  },
  {
    "id": "coastal-tranquility",
    "titleBg": "#024744",
    "title": [
      {
        "text": "Coastal",
        "color": "#40ABA4"
      },
      {
        "text": "Tranquility",
        "color": "#FDE6C4"
      }
    ],
    "swatches": [
      {
        "name": "Warm Black",
        "color": "#024744",
        "hover": "#FDE6C4"
      },
      {
        "name": "Keppel",
        "color": "#40ABA4",
        "hover": "#024744"
      },
      {
        "name": "Bisque",
        "color": "#FDE6C4",
        "hover": "#024744"
      }
    ]
  },
  {
    "id": "cotton-candy-skies",
    "titleBg": "#FFFFFF",
    "title": [
      {
        "text": "Cotton Candy",
        "color": "#424B90"
      },
      {
        "text": "Skies",
        "color": "#FF9AB3"
      }
    ],
    "swatches": [
      {
        "name": "White",
        "color": "#FFFFFF",
        "hover": "#424B90"
      },
      {
        "name": "Chinese Blue",
        "color": "#424B90",
        "hover": "#FFFFFF"
      },
      {
        "name": "Baker-Miller Pink",
        "color": "#FF9AB3",
        "hover": "#FFFFFF"
      }
    ]
  },
  {
    "id": "vibrant-jungle-sunset",
    "titleBg": "#FAD9B1",
    "title": [
      {
        "text": "Vibrant Jungle",
        "color": "#14192C"
      },
      {
        "text": "Sunset",
        "color": "#E7633B"
      }
    ],
    "swatches": [
      {
        "name": "Dark Jungle Green",
        "color": "#14192C",
        "hover": "#FAD9B1"
      },
      {
        "name": "Medium Vermilion",
        "color": "#E7633B",
        "hover": "#FAD9B1"
      },
      {
        "name": "Light Orange",
        "color": "#FAD9B1",
        "hover": "#14192C"
      }
    ]
  },
  {
    "id": "ethereal-contrast",
    "titleBg": "#FBFBFB",
    "title": [
      {
        "text": "Ethereal",
        "color": "#EA4C87"
      },
      {
        "text": "Contrast",
        "color": "#333333"
      }
    ],
    "swatches": [
      {
        "name": "Dark Pink",
        "color": "#EA4C87",
        "hover": "#FBFBFB"
      },
      {
        "name": "Lotion",
        "color": "#FBFBFB",
        "hover": "#EA4C87"
      },
      {
        "name": "Cultured",
        "color": "#F5F5F5",
        "hover": "#EA4C87"
      },
      {
        "name": "Dark Charcoal",
        "color": "#333333",
        "hover": "#EA4C87"
      },
      {
        "name": "Raisin Black",
        "color": "#252525",
        "hover": "#EA4C87"
      }
    ]
  },
  {
    "id": "urban-skyline",
    "titleBg": "#3B5A64",
    "title": [
      {
        "text": "Urban",
        "color": "#6D8D97"
      },
      {
        "text": "Skyline",
        "color": "#C9D8DD"
      }
    ],
    "swatches": [
      {
        "name": "Police Blue",
        "color": "#3B5A64",
        "hover": "#C9D8DD"
      },
      {
        "name": "Light Slate Gray",
        "color": "#6D8D97",
        "hover": "#3B5A64"
      },
      {
        "name": "Columbia Blue",
        "color": "#C9D8DD",
        "hover": "#3B5A64"
      }
    ]
  },
  {
    "id": "sunset-symphony",
    "titleBg": "#F4F1DE",
    "title": [
      {
        "text": "Sunset",
        "color": "#E07A5F"
      },
      {
        "text": "Symphony",
        "color": "#3D405B"
      }
    ],
    "swatches": [
      {
        "name": "Beige",
        "color": "#F4F1DE",
        "hover": "#3D405B"
      },
      {
        "name": "Pastel Pink",
        "color": "#EAB69F",
        "hover": "#81B29A"
      },
      {
        "name": "Peach Orange",
        "color": "#F2CC8F",
        "hover": "#E07A5F"
      },
      {
        "name": "Terra Cotta",
        "color": "#E07A5F",
        "hover": "#F2CC8F"
      },
      {
        "name": "Morning Blue",
        "color": "#81B29A",
        "hover": "#EAB69F"
      },
      {
        "name": "Jacarta",
        "color": "#3D405B",
        "hover": "#F4F1DE"
      }
    ]
  },
  {
    "id": "ethereal-emerald",
    "titleBg": "#58C689",
    "title": [
      {
        "text": "Ethereal",
        "color": "#F8F6E9"
      },
      {
        "text": "Emerald",
        "color": "#F8F6E9"
      }
    ],
    "swatches": [
      {
        "name": "Emerald",
        "color": "#58C689",
        "hover": "#F8F6E9"
      },
      {
        "name": "Old Lace",
        "color": "#F8F6E9",
        "hover": "#58C689"
      }
    ]
  },
  {
    "id": "monochrome-blaze",
    "titleBg": "#BDBDBD",
    "title": [
      {
        "text": "Monochrome",
        "color": "#000000"
      },
      {
        "text": "Blaze",
        "color": "#C32727"
      }
    ],
    "swatches": [
      {
        "name": "Black",
        "color": "#000000",
        "hover": "#BDBDBD"
      },
      {
        "name": "Fire Engine Red",
        "color": "#C32727",
        "hover": "#BDBDBD"
      },
      {
        "name": "Gray (X11)",
        "color": "#BDBDBD",
        "hover": "#C32727"
      }
    ]
  },
  {
    "id": "urban-chic",
    "titleBg": "#363636",
    "title": [
      {
        "text": "Urban",
        "color": "#C97590"
      },
      {
        "text": "Chic",
        "color": "#D2406D"
      }
    ],
    "swatches": [
      {
        "name": "Jet",
        "color": "#363636",
        "hover": "#C97590"
      },
      {
        "name": "Charm",
        "color": "#C97590",
        "hover": "#363636"
      },
      {
        "name": "Ruber",
        "color": "#D2406D",
        "hover": "#363636"
      }
    ]
  },
  {
    "id": "verdant-harmony",
    "titleBg": "#2D5A3D",
    "title": [
      {
        "text": "Verdant",
        "color": "#C4D8BF"
      },
      {
        "text": "Harmony",
        "color": "#9BBF82"
      }
    ],
    "swatches": [
      {
        "name": "Pastel Gray",
        "color": "#C4D8BF",
        "hover": "#2D5A3D"
      },
      {
        "name": "Olivine",
        "color": "#9BBF82",
        "hover": "#2D5A3D"
      },
      {
        "name": "Shiny Shamrock",
        "color": "#66A77C",
        "hover": "#2D5A3D"
      },
      {
        "name": "Amazon",
        "color": "#35714B",
        "hover": "#9BBF82"
      },
      {
        "name": "Deep Moss Green",
        "color": "#2D5A3D",
        "hover": "#9BBF82"
      }
    ]
  },
  {
    "id": "rosa-bianca",
    "titleBg": "#401A74",
    "title": [
      {
        "text": "Rosa",
        "color": "#FFADCA"
      },
      {
        "text": "Bianca",
        "color": "#FFFFFF"
      }
    ],
    "swatches": [
      {
        "name": "White",
        "color": "#FFFFFF",
        "hover": "#401A74"
      },
      {
        "name": "Blue-Violet (Color Wheel)",
        "color": "#401A74",
        "hover": "#FFFFFF"
      },
      {
        "name": "Carnation Pink",
        "color": "#FFADCA",
        "hover": "#401A74"
      }
    ]
  },
  {
    "id": "platino-crepuscular",
    "titleBg": "#14213D",
    "title": [
      {
        "text": "Platino",
        "color": "#E5E5E5"
      },
      {
        "text": "Crepuscular",
        "color": "#FCA311"
      }
    ],
    "swatches": [
      {
        "name": "Platinum",
        "color": "#E5E5E5",
        "hover": "#14213D"
      },
      {
        "name": "Yankees Blue",
        "color": "#14213D",
        "hover": "#E5E5E5"
      },
      {
        "name": "Dark Tangerine",
        "color": "#FCA311",
        "hover": "#E5E5E5"
      }
    ]
  },
  {
    "id": "luce-d-inverno",
    "titleBg": "#000000",
    "title": [
      {
        "text": "Luce",
        "color": "#FFE6BC"
      },
      {
        "text": "d’Inverno",
        "color": "#FFFFFF"
      }
    ],
    "swatches": [
      {
        "name": "Black",
        "color": "#000000",
        "hover": "#FFE6BC"
      },
      {
        "name": "Very Pale Orange",
        "color": "#FFE6BC",
        "hover": "#000000"
      },
      {
        "name": "Isabelline",
        "color": "#F7F1EA",
        "hover": "#000000"
      },
      {
        "name": "White",
        "color": "#FFFFFF",
        "hover": "#000000"
      }
    ]
  },
  {
    "id": "blu-olandese-caldo",
    "titleBg": "#08243A",
    "title": [
      {
        "text": "Blu",
        "color": "#F98538"
      },
      {
        "text": "Olandese Caldo",
        "color": "#C69C6C"
      }
    ],
    "swatches": [
      {
        "name": "Maastricht Blue",
        "color": "#08243A",
        "hover": "#C69C6C"
      },
      {
        "name": "Mango Tango",
        "color": "#F98538",
        "hover": "#08243A"
      },
      {
        "name": "Camel",
        "color": "#C69C6C",
        "hover": "#08243A"
      }
    ]
  },
  {
    "id": "forestal-rouge",
    "titleBg": "#8C0303",
    "title": [
      {
        "text": "Forestal",
        "color": "#08C946"
      },
      {
        "text": "Rouge",
        "color": "#F2DBCE"
      }
    ],
    "swatches": [
      {
        "name": "Blood",
        "color": "#8C0303",
        "hover": "#F2DBCE"
      },
      {
        "name": "Dark Pastel Green",
        "color": "#08C946",
        "hover": "#8C0303"
      },
      {
        "name": "Champagne Pink",
        "color": "#F2DBCE",
        "hover": "#8C0303"
      }
    ]
  },
  {
    "id": "jasmin-im-abendlicht",
    "titleBg": "#F2D974",
    "title": [
      {
        "text": "Jasmin",
        "color": "#534E52"
      },
      {
        "text": "im Abendlicht",
        "color": "#965D62"
      }
    ],
    "swatches": [
      {
        "name": "Jasmine",
        "color": "#F2D974",
        "hover": "#534E52"
      },
      {
        "name": "Dark Liver",
        "color": "#534E52",
        "hover": "#F2D974"
      },
      {
        "name": "Rose Taupe",
        "color": "#965D62",
        "hover": "#F2D974"
      }
    ]
  },
  {
    "id": "ciel-bleu-yankees",
    "titleBg": "#E9DDBE",
    "title": [
      {
        "text": "Ciel Bleu",
        "color": "#1D2536"
      },
      {
        "text": "Yankees",
        "color": "#D84F34"
      }
    ],
    "swatches": [
      {
        "name": "Yankees Blue",
        "color": "#1D2536",
        "hover": "#E9DDBE"
      },
      {
        "name": "Cinnabar",
        "color": "#D84F34",
        "hover": "#E9DDBE"
      },
      {
        "name": "Dutch White",
        "color": "#E9DDBE",
        "hover": "#1D2536"
      }
    ]
  },
  {
    "id": "bianco-bordeaux-orchidea",
    "titleBg": "#770624",
    "title": [
      {
        "text": "Bianco",
        "color": "#FFFFFF"
      },
      {
        "text": "Bordeaux Orchidea",
        "color": "#F4C3CF"
      }
    ],
    "swatches": [
      {
        "name": "White",
        "color": "#FFFFFF",
        "hover": "#770624"
      },
      {
        "name": "Burgundy",
        "color": "#770624",
        "hover": "#F4C3CF"
      },
      {
        "name": "Orchid Pink",
        "color": "#F4C3CF",
        "hover": "#770624"
      }
    ]
  },
  {
    "id": "ater-caeruleus-phasma",
    "titleBg": "#131315",
    "title": [
      {
        "text": "Ater",
        "color": "#3C60FC"
      },
      {
        "text": "Caeruleus Phasma",
        "color": "#F5F7FF"
      }
    ],
    "swatches": [
      {
        "name": "Chinese Black",
        "color": "#131315",
        "hover": "#F5F7FF"
      },
      {
        "name": "Ultramarine Blue",
        "color": "#3C60FC",
        "hover": "#F5F7FF"
      },
      {
        "name": "Ghost White",
        "color": "#F5F7FF",
        "hover": "#131315"
      }
    ]
  },
  {
    "id": "tiefer-meeresraum",
    "titleBg": "#1E2F97",
    "title": [
      {
        "text": "Tiefer",
        "color": "#797EF6"
      },
      {
        "text": "Meeresraum",
        "color": "#4ADFDD"
      }
    ],
    "swatches": [
      {
        "name": "Egyptian Blue",
        "color": "#1E2F97",
        "hover": "#4ADFDD"
      },
      {
        "name": "Medium Slate Blue",
        "color": "#797EF6",
        "hover": "#1E2F97"
      },
      {
        "name": "Turquoise",
        "color": "#4ADFDD",
        "hover": "#1E2F97"
      }
    ]
  },
  {
    "id": "nocturnal-brew",
    "titleBg": "#231A1B",
    "title": [
      {
        "text": "Nocturnal",
        "color": "#EE8C1D"
      },
      {
        "text": "Brew",
        "color": "#F8CA68"
      }
    ],
    "swatches": [
      {
        "name": "Eerie Black",
        "color": "#231A1B",
        "hover": "#F8CA68"
      },
      {
        "name": "Beer",
        "color": "#EE8C1D",
        "hover": "#231A1B"
      },
      {
        "name": "Orange-Yellow (Crayola)",
        "color": "#F8CA68",
        "hover": "#231A1B"
      }
    ]
  },
  {
    "id": "tenebrae-adstrictae-abietis",
    "titleBg": "#1D1B1C",
    "title": [
      {
        "text": "Tenebrae",
        "color": "#53A69C"
      },
      {
        "text": "Adstrictae Abietis",
        "color": "#B2A991"
      }
    ],
    "swatches": [
      {
        "name": "Eerie Black",
        "color": "#1D1B1C",
        "hover": "#53A69C"
      },
      {
        "name": "Polished Pine",
        "color": "#53A69C",
        "hover": "#1D1B1C"
      },
      {
        "name": "Khaki (HTML/CSS)",
        "color": "#b2a991",
        "hover": "#1D1B1C"
      }
    ]
  },
  {
    "id": "maastrichter-himmel",
    "titleBg": "#0B1F40",
    "title": [
      {
        "text": "Maastrichter",
        "color": "#CBBA89"
      },
      {
        "text": "Himmel",
        "color": "#159AD5"
      }
    ],
    "swatches": [
      {
        "name": "Maastricht Blue",
        "color": "#0B1F40",
        "hover": "#CBBA89"
      },
      {
        "name": "Tan",
        "color": "#CBBA89",
        "hover": "#0B1F40"
      },
      {
        "name": "Rich Electric Blue",
        "color": "#159AD5",
        "hover": "#0B1F40"
      }
    ]
  },
  {
    "id": "emerald-jungle-sunset",
    "titleBg": "#264653",
    "title": [
      {
        "text": "Emerald Jungle",
        "color": "#E9C46A"
      },
      {
        "text": "Sunset",
        "color": "#F4A261"
      }
    ],
    "swatches": [
      {
        "name": "Japanese Indigo",
        "color": "#264653",
        "hover": "#E76F51"
      },
      {
        "name": "Myrtle Green",
        "color": "#287271",
        "hover": "#F4A261"
      },
      {
        "name": "Jungle Green",
        "color": "#2A9D8F",
        "hover": "#E9C46A"
      },
      {
        "name": "Arylide Yellow",
        "color": "#E9C46A",
        "hover": "#2A9D8F"
      },
      {
        "name": "Sandy Brown",
        "color": "#F4A261",
        "hover": "#287271"
      },
      {
        "name": "Burnt Sienna",
        "color": "#E76F51",
        "hover": "#264653"
      }
    ]
  },
  {
    "id": "blutrot-champagner",
    "titleBg": "#F2DBCE",
    "title": [
      {
        "text": "Blutrot",
        "color": "#9C0303"
      },
      {
        "text": "Champagner",
        "color": "#9D0303"
      }
    ],
    "swatches": [
      {
        "name": "Blood",
        "color": "#8C0303",
        "hover": "#F2DBCE"
      },
      {
        "name": "Crimson Red",
        "color": "#9D0303",
        "hover": "#F2DBCE"
      },
      {
        "name": "Champagne Pink",
        "color": "#F2DBCE",
        "hover": "#8C0303"
      }
    ]
  },
  {
    "id": "cosmos-argente",
    "titleBg": "#D9D9D7",
    "title": [
      {
        "text": "Cosmos",
        "color": "#D80401"
      },
      {
        "text": "Argenté",
        "color": "#2B3F3F"
      }
    ],
    "swatches": [
      {
        "name": "Outer Space (Crayola)",
        "color": "#2B3F3F",
        "hover": "#D9D9D7"
      },
      {
        "name": "Rosso Corsa",
        "color": "#D80401",
        "hover": "#D9D9D7"
      },
      {
        "name": "Light Silver",
        "color": "#D9D9D7",
        "hover": "#D80401"
      }
    ]
  },
  {
    "id": "geisterhafter-apfelgranit",
    "titleBg": "#616161",
    "title": [
      {
        "text": "Geisterhafter",
        "color": "#F8FCFF"
      },
      {
        "text": "Apfelgranit",
        "color": "#85C300"
      }
    ],
    "swatches": [
      {
        "name": "Ghost White",
        "color": "#F8FCFF",
        "hover": "#616161"
      },
      {
        "name": "Apple Green",
        "color": "#85C300",
        "hover": "#616161"
      },
      {
        "name": "Granite Gray",
        "color": "#616161",
        "hover": "#F8FCFF"
      }
    ]
  },
  {
    "id": "rainbow-sunset-serenity",
    "titleBg": "#273A73",
    "title": [
      {
        "text": "Rainbow",
        "color": "#F26457"
      },
      {
        "text": "Sunset Serenity",
        "color": "#F2E8D5"
      }
    ],
    "swatches": [
      {
        "name": "Indigo (Rainbow)",
        "color": "#273A73",
        "hover": "#F2E8D5"
      },
      {
        "name": "Sunset Orange",
        "color": "#F26457",
        "hover": "#F2E8D5"
      },
      {
        "name": "Eggshell",
        "color": "#F2E8D5",
        "hover": "#273A73"
      }
    ]
  },
  {
    "id": "paypal",
    "titleBg": "#FFFFFF",
    "title": [
      {
        "text": "PayPal",
        "color": null
      }
    ],
    "swatches": [
      {
        "name": "Air Force Blue (USAF)",
        "color": "#032E8A",
        "hover": "#F6F7F9"
      },
      {
        "name": "Cool Black",
        "color": "#02246B",
        "hover": "#F6F7F9"
      },
      {
        "name": "Vivid Cerulean",
        "color": "#029DE0",
        "hover": "#F6F7F9"
      },
      {
        "name": "White",
        "color": "#FFFFFF",
        "hover": "#032E8A"
      },
      {
        "name": "Cultured",
        "color": "#F6F7F9",
        "hover": "#032E8A"
      }
    ]
  },
  {
    "id": "foret-printaniere-isabelle",
    "titleBg": "#02231C",
    "title": [
      {
        "text": "Forêt Printanière",
        "color": "#00FD8F"
      },
      {
        "text": "Isabelle",
        "color": "#F2F2EC"
      }
    ],
    "swatches": [
      {
        "name": "Dark Green",
        "color": "#02231C",
        "hover": "#F6F7F9"
      },
      {
        "name": "Medium Spring Green",
        "color": "#00FD8F",
        "hover": "#02231C"
      },
      {
        "name": "Isabelline",
        "color": "#F2F2EC",
        "hover": "#02231C"
      }
    ]
  },
  {
    "id": "midnight-periwinkle-elegance",
    "titleBg": "#000000",
    "title": [
      {
        "text": "Midnight",
        "color": "#DFE2E9"
      },
      {
        "text": "Periwinkle Elegance",
        "color": "#C8CBDE"
      }
    ],
    "swatches": [
      {
        "name": "Platinum",
        "color": "#DFE2E9",
        "hover": "#000000"
      },
      {
        "name": "Light Periwinkle",
        "color": "#C8CBDE",
        "hover": "#000000"
      },
      {
        "name": "Black",
        "color": "#000000",
        "hover": "#DFE2E9"
      }
    ]
  },
  {
    "id": "notte-argentata",
    "titleBg": "#231F26",
    "title": [
      {
        "text": "Notte",
        "color": "#DC9170"
      },
      {
        "text": "Argentata",
        "color": "#A19FA2"
      }
    ],
    "swatches": [
      {
        "name": "Raisin Black",
        "color": "#231F26",
        "hover": "#DC9170"
      },
      {
        "name": "Middle Red",
        "color": "#DC9170",
        "hover": "#231F26"
      },
      {
        "name": "Quick Silver",
        "color": "#A19FA2",
        "hover": "#231F26"
      }
    ]
  },
  {
    "id": "silva-noctis",
    "titleBg": "#CDBAA1",
    "title": [
      {
        "text": "Silva",
        "color": "#131318"
      },
      {
        "text": "Noctis",
        "color": "#2D3021"
      }
    ],
    "swatches": [
      {
        "name": "Chinese Black",
        "color": "#131318",
        "hover": "#CDBAA1"
      },
      {
        "name": "Pine Tree",
        "color": "#2D3021",
        "hover": "#CDBAA1"
      },
      {
        "name": "Dark Vanilla",
        "color": "#CDBAA1",
        "hover": "#DA3A27"
      },
      {
        "name": "Vermilion (Plochere)",
        "color": "#DA3A27",
        "hover": "#CDBAA1"
      }
    ]
  },
  {
    "id": "noctis-topaz-cultura",
    "titleBg": "#111111",
    "title": [
      {
        "text": "Noctis Topaz",
        "color": "#FFCB74"
      },
      {
        "text": "Cultura",
        "color": "#F6F6F6"
      }
    ],
    "swatches": [
      {
        "name": "Chinese Black",
        "color": "#111111",
        "hover": "#FFCB74"
      },
      {
        "name": "Dark Charcoal",
        "color": "#2F2F2F",
        "hover": "#FFCB74"
      },
      {
        "name": "Cultured",
        "color": "#F6F6F6",
        "hover": "#111111"
      },
      {
        "name": "Topaz",
        "color": "#FFCB74",
        "hover": "#111111"
      }
    ]
  },
  {
    "id": "reve-de-cafe",
    "titleBg": "#4C3423",
    "title": [
      {
        "text": "Rêve",
        "color": "#FD749E"
      },
      {
        "text": "de Café",
        "color": "#FFF8F3"
      }
    ],
    "swatches": [
      {
        "name": "Café Noir",
        "color": "#4C3423",
        "hover": "#FFF8F3"
      },
      {
        "name": "French Pink",
        "color": "#FD749E",
        "hover": "#FFF8F3"
      },
      {
        "name": "Floral White",
        "color": "#FFF8F3",
        "hover": "#4C3423"
      }
    ]
  },
  {
    "id": "arancio-sicurezza-notturna",
    "titleBg": "#D3D7D3",
    "title": [
      {
        "text": "Arancio",
        "color": "#FC6704"
      },
      {
        "text": "Sicurezza Notturna",
        "color": "#3C3937"
      }
    ],
    "swatches": [
      {
        "name": "Safety Orange (Blaze Orange)",
        "color": "#FC6704",
        "hover": "#D3D7D3"
      },
      {
        "name": "Black Olive",
        "color": "#3C3937",
        "hover": "#D3D7D3"
      },
      {
        "name": "Light Gray",
        "color": "#D3D7D3",
        "hover": "#3C3937"
      }
    ]
  },
  {
    "id": "leuer-nocturne",
    "titleBg": "#0E0E0E",
    "title": [
      {
        "text": "Leuer",
        "color": "#E4F602"
      },
      {
        "text": "Nocturne",
        "color": "#F5F5F5"
      }
    ],
    "swatches": [
      {
        "name": "Smoky Black",
        "color": "#0E0E0E",
        "hover": "#E4F602"
      },
      {
        "name": "Chartreuse (Traditional)",
        "color": "#E4F602",
        "hover": "#0E0E0E"
      },
      {
        "name": "Cultured",
        "color": "#F5F5F5",
        "hover": "#0E0E0E"
      }
    ]
  },
  {
    "id": "monochrome-radiance",
    "titleBg": "#000000",
    "title": [
      {
        "text": "Monochrome",
        "color": "#FFFFFF"
      },
      {
        "text": "Radiance",
        "color": "#FCBC03"
      }
    ],
    "swatches": [
      {
        "name": "Selective Yellow",
        "color": "#FCBC03",
        "hover": "#000000"
      },
      {
        "name": "Black",
        "color": "#000000",
        "hover": "#FCBC03"
      },
      {
        "name": "White",
        "color": "#FFFFFF",
        "hover": "#000000"
      }
    ]
  },
  {
    "id": "crimson-elegance",
    "titleBg": "#F2D5A0",
    "title": [
      {
        "text": "Crimson",
        "color": "#BF0404"
      },
      {
        "text": "Elegance",
        "color": "#590202"
      }
    ],
    "swatches": [
      {
        "name": "UE Red",
        "color": "#BF0404",
        "hover": "#F2D5A0"
      },
      {
        "name": "Blood Red",
        "color": "#590202",
        "hover": "#F2D5A0"
      },
      {
        "name": "Deep Champagne",
        "color": "#F2D5A0",
        "hover": "#590202"
      }
    ]
  },
  {
    "id": "rubra-aestas",
    "titleBg": "#D9B6A3",
    "title": [
      {
        "text": "Rubra",
        "color": "#D94E4E"
      },
      {
        "text": "Aestas",
        "color": "#A62E2E"
      }
    ],
    "swatches": [
      {
        "name": "Metallic Red",
        "color": "#A62E2E",
        "hover": "#D9B6A3"
      },
      {
        "name": "English Vermillion",
        "color": "#D94E4E",
        "hover": "#D9B6A3"
      },
      {
        "name": "Dark Vanilla",
        "color": "#D9B6A3",
        "hover": "#A62E2E"
      }
    ]
  },
  {
    "id": "rouge-obscur",
    "titleBg": "#0B0B0C",
    "title": [
      {
        "text": "Rouge",
        "color": "#F25050"
      },
      {
        "text": "Obscur",
        "color": "#BF0404"
      }
    ],
    "swatches": [
      {
        "name": "Tart Orange",
        "color": "#F25050",
        "hover": "#0B0B0C"
      },
      {
        "name": "UE Red",
        "color": "#BF0404",
        "hover": "#0B0B0C"
      },
      {
        "name": "Vampire Black",
        "color": "#0B0B0C",
        "hover": "#F25050"
      }
    ]
  },
  {
    "id": "rosam-hiemis",
    "titleBg": "#F861A8",
    "title": [
      {
        "text": "Rosam",
        "color": "#FAF1E0"
      },
      {
        "text": "Hiemis",
        "color": "#99D7FF"
      }
    ],
    "swatches": [
      {
        "name": "Brilliant Rose",
        "color": "#F861A8",
        "hover": "#FAF1E0"
      },
      {
        "name": "Winter Wizard",
        "color": "#99D7FF",
        "hover": "#F861A8"
      },
      {
        "name": "Linen",
        "color": "#FAF1E0",
        "hover": "#F861A8"
      }
    ]
  },
  {
    "id": "fumo-di-rosa-mentolata",
    "titleBg": "#A6F4DC",
    "title": [
      {
        "text": "Fumo di Rosa",
        "color": "#A05C7B"
      },
      {
        "text": "Mentolata",
        "color": "#2C2F30"
      }
    ],
    "swatches": [
      {
        "name": "Dark Charcoal",
        "color": "#2C2F30",
        "hover": "#A6F4DC"
      },
      {
        "name": "Rose Dust",
        "color": "#A05C7B",
        "hover": "#A6F4DC"
      },
      {
        "name": "Magic Mint",
        "color": "#A6F4DC",
        "hover": "#A05C7B"
      }
    ]
  },
  {
    "id": "emeraude-hivernale",
    "titleBg": "#80F2E7",
    "title": [
      {
        "text": "Emeraude",
        "color": "#518C81"
      },
      {
        "text": "Hivernale",
        "color": "#323D40"
      }
    ],
    "swatches": [
      {
        "name": "Aquamarine",
        "color": "#80F2E7",
        "hover": "#323D40"
      },
      {
        "name": "Wintergreen Dream",
        "color": "#518C81",
        "hover": "#80F2E7"
      },
      {
        "name": "Onyx",
        "color": "#323D40",
        "hover": "#80F2E7"
      }
    ]
  },
  {
    "id": "bianco-floreale-di-mimi",
    "titleBg": "#FFF9EE",
    "title": [
      {
        "text": "Bianco Floreale",
        "color": "#CE6892"
      },
      {
        "text": "di Mimi",
        "color": "#70162D"
      }
    ],
    "swatches": [
      {
        "name": "Floral White",
        "color": "#FFF9EE",
        "hover": "#70162D"
      },
      {
        "name": "Mimi Pink",
        "color": "#FFD9EE",
        "hover": "#70162D"
      },
      {
        "name": "Charm",
        "color": "#CE6892",
        "hover": "#70162D"
      },
      {
        "name": "Claret",
        "color": "#70162D",
        "hover": "#FFD9EE"
      }
    ]
  },
  {
    "id": "verde-chartreuse-profondo",
    "titleBg": "#8AF300",
    "title": [
      {
        "text": "Verde Chartreuse",
        "color": "#499167"
      },
      {
        "text": "Profondo",
        "color": "#5C5D8D"
      }
    ],
    "swatches": [
      {
        "name": "Chartreuse (Web)",
        "color": "#8AF300",
        "hover": "#499167"
      },
      {
        "name": "Middle Green",
        "color": "#499167",
        "hover": "#8AF300"
      },
      {
        "name": "UCLA Blue",
        "color": "#5C5D8D",
        "hover": "#8AF300"
      }
    ]
  },
  {
    "id": "aurum-phthalo",
    "titleBg": "#F0F0F0",
    "title": [
      {
        "text": "Aurum",
        "color": "#B38B59"
      },
      {
        "text": "Phthalo",
        "color": "#113E21"
      }
    ],
    "swatches": [
      {
        "name": "Bronze (Metallic)",
        "color": "#B38B59",
        "hover": "#F0F0F0"
      },
      {
        "name": "Phthalo Green",
        "color": "#113E21",
        "hover": "#F0F0F0"
      },
      {
        "name": "Anti-Flash White",
        "color": "#F0F0F0",
        "hover": "#113E21"
      },
      {
        "name": "White",
        "color": "#FEFEFE",
        "hover": "#113E21"
      }
    ]
  },
  {
    "id": "vintage-blush",
    "titleBg": "#838383",
    "title": [
      {
        "text": "Vintage",
        "color": "#EBAFAF"
      },
      {
        "text": "Blush",
        "color": "#FCDFDF"
      }
    ],
    "swatches": [
      {
        "name": "Old Silver",
        "color": "#838383",
        "hover": "#FCDFDF"
      },
      {
        "name": "Pale Chestnut",
        "color": "#EBAFAF",
        "hover": "#FCDFDF"
      },
      {
        "name": "Pale Pink",
        "color": "#FCDFDF",
        "hover": "#838383"
      }
    ]
  },
  {
    "id": "tendre-lavande",
    "titleBg": "#8C6161",
    "title": [
      {
        "text": "Tendre",
        "color": "#D9BAC6"
      },
      {
        "text": "Lavande",
        "color": "#D9D9D9"
      }
    ],
    "swatches": [
      {
        "name": "Rose Taupe",
        "color": "#8C6161",
        "hover": "#D9D9D9"
      },
      {
        "name": "Pink Lavender",
        "color": "#D9BAC6",
        "hover": "#8C6161"
      },
      {
        "name": "Light Silver",
        "color": "#D9D9D9",
        "hover": "#8C6161"
      }
    ]
  },
  {
    "id": "azzurro-arsenico",
    "titleBg": "#393E46",
    "title": [
      {
        "text": "Azzurro",
        "color": "#AAD8D3"
      },
      {
        "text": "Arsenico",
        "color": "#00ADB5"
      }
    ],
    "swatches": [
      {
        "name": "Arsenic",
        "color": "#393E46",
        "hover": "#AAD8D3"
      },
      {
        "name": "Tiffany Blue",
        "color": "#00ADB5",
        "hover": "#393E46"
      },
      {
        "name": "Crystal",
        "color": "#AAD8D3",
        "hover": "#393E46"
      }
    ]
  },
  {
    "id": "rosa-ardente",
    "titleBg": "#F4E5DE",
    "title": [
      {
        "text": "Rosa",
        "color": "#F65275"
      },
      {
        "text": "Ardente",
        "color": "#70263D"
      }
    ],
    "swatches": [
      {
        "name": "Puce Red",
        "color": "#70263D",
        "hover": "#F4E5DE"
      },
      {
        "name": "Fiery Rose",
        "color": "#F65275",
        "hover": "#F4E5DE"
      },
      {
        "name": "Eggshell",
        "color": "#F4E5DE",
        "hover": "#70263D"
      }
    ]
  },
  {
    "id": "bleu-maastricht",
    "titleBg": "#01193E",
    "title": [
      {
        "text": "Bleu",
        "color": "#6BADDE"
      },
      {
        "text": "Maastricht",
        "color": "#D2B586"
      }
    ],
    "swatches": [
      {
        "name": "Maastricht Blue",
        "color": "#01193E",
        "hover": "#D2B586"
      },
      {
        "name": "Little Boy Blue",
        "color": "#6BADDE",
        "hover": "#01193E"
      },
      {
        "name": "Tan",
        "color": "#D2B586",
        "hover": "#01193E"
      }
    ]
  },
  {
    "id": "cultura-sanguis",
    "titleBg": "#181818",
    "title": [
      {
        "text": "Cultura",
        "color": "#F4F4F4"
      },
      {
        "text": "Sanguis",
        "color": "#FF232A"
      }
    ],
    "swatches": [
      {
        "name": "Cultured",
        "color": "#F4F4F4",
        "hover": "#181818"
      },
      {
        "name": "Red (Pigment)",
        "color": "#FF232A",
        "hover": "#F4F4F4"
      },
      {
        "name": "Eerie Black",
        "color": "#181818",
        "hover": "#F4F4F4"
      }
    ]
  },
  {
    "id": "orange-burst-harmony",
    "titleBg": "#F37B00",
    "title": [
      {
        "text": "Orange Burst",
        "color": "#FEB74D"
      },
      {
        "text": "Harmony",
        "color": "#FEB74D"
      }
    ],
    "swatches": [
      {
        "name": "Pastel Orange",
        "color": "#FEB74D",
        "hover": "#F37B00"
      },
      {
        "name": "Bright Yellow (Orange)",
        "color": "#FEA722",
        "hover": "#F37B00"
      },
      {
        "name": "Dark Orange",
        "color": "#FA8C00",
        "hover": "#FEB74D"
      },
      {
        "name": "University of Tennessee Orange",
        "color": "#F37B00",
        "hover": "#FEB74D"
      },
      {
        "name": "Tan (Crayola)",
        "color": "#E19861",
        "hover": "#FEB74D"
      }
    ]
  },
  {
    "id": "rouge-delicat-elegance",
    "titleBg": "#261F28",
    "title": [
      {
        "text": "Rouge Délicat",
        "color": "#F23D3D"
      },
      {
        "text": "Élégance",
        "color": "#D8BCA0"
      }
    ],
    "swatches": [
      {
        "name": "Raisin Black",
        "color": "#261F28",
        "hover": "#F23D3D"
      },
      {
        "name": "Coral Red",
        "color": "#F23D3D",
        "hover": "#261F28"
      },
      {
        "name": "Dark Vanilla",
        "color": "#D8BCA0",
        "hover": "#261F28"
      }
    ]
  },
  {
    "id": "atrum-carmine-azure",
    "titleBg": "#0D0D0D",
    "title": [
      {
        "text": "Atrum",
        "color": "#BF0449"
      },
      {
        "text": "Carmine Azure",
        "color": "#0583F2"
      }
    ],
    "swatches": [
      {
        "name": "Smoky Black",
        "color": "#0D0D0D",
        "hover": "#0583F2"
      },
      {
        "name": "Pictorial Carmine",
        "color": "#BF0449",
        "hover": "#0D0D0D"
      },
      {
        "name": "Azure",
        "color": "#0583F2",
        "hover": "#0D0D0D"
      }
    ]
  },
  {
    "id": "noir-sapin-bisque-cultive",
    "titleBg": "#302A18",
    "title": [
      {
        "text": "Noir Sapin",
        "color": "#F6F6F6"
      },
      {
        "text": "Bisque Cultivé",
        "color": "#FDE4C3"
      }
    ],
    "swatches": [
      {
        "name": "Eerie Black",
        "color": "#1C1C1C",
        "hover": "#FDE4C3"
      },
      {
        "name": "Pine Tree",
        "color": "#302A18",
        "hover": "#FDE4C3"
      },
      {
        "name": "Bisque",
        "color": "#FDE4C3",
        "hover": "#302A18"
      },
      {
        "name": "Cultured",
        "color": "#F6F6F6",
        "hover": "#302A18"
      }
    ]
  },
  {
    "id": "salmone-neve-msu",
    "titleBg": "#0D3938",
    "title": [
      {
        "text": "Salmone Neve",
        "color": "#FFA8A8"
      },
      {
        "text": "MSU",
        "color": "#FFF8F6"
      }
    ],
    "swatches": [
      {
        "name": "Snow",
        "color": "#FFF8F6",
        "hover": "#0D3938"
      },
      {
        "name": "Light Salmon Pink",
        "color": "#FFA8A8",
        "hover": "#0D3938"
      },
      {
        "name": "MSU Green",
        "color": "#0D3938",
        "hover": "#FFA8A8"
      }
    ]
  },
  {
    "id": "starbucks",
    "titleBg": "#01714B",
    "title": [
      {
        "text": "Starbucks",
        "color": "#262521"
      }
    ],
    "swatches": [
      {
        "name": "Bangladesh Green",
        "color": "#01714B",
        "hover": "#262521"
      },
      {
        "name": "Raisin Black",
        "color": "#262521",
        "hover": "#01714B"
      }
    ]
  },
  {
    "id": "whatsapp",
    "titleBg": "#EDE4DF",
    "title": [
      {
        "text": "WhatsApp",
        "color": "#148C80"
      }
    ],
    "swatches": [
      {
        "name": "Bangladesh Green",
        "color": "#085F56",
        "hover": "#EDE4DF"
      },
      {
        "name": "Metallic Seaweed",
        "color": "#148C80",
        "hover": "#EDE4DF"
      },
      {
        "name": "UFO Green",
        "color": "#23D567",
        "hover": "#085F56"
      },
      {
        "name": "Tea Green",
        "color": "#DCF8C8",
        "hover": "#085F56"
      },
      {
        "name": "Platinum",
        "color": "#EDE4DF",
        "hover": "#085F56"
      }
    ]
  },
  {
    "id": "ups",
    "titleBg": "#371C15",
    "title": [
      {
        "text": "UPS",
        "color": "#FFB400"
      }
    ],
    "swatches": [
      {
        "name": "Dark Sienna",
        "color": "#371C15",
        "hover": "#FFB400"
      },
      {
        "name": "UCLA Gold",
        "color": "#FFB400",
        "hover": "#371C15"
      }
    ]
  },
  {
    "id": "azure-symphony",
    "titleBg": "#ABD3EC",
    "title": [
      {
        "text": "Azure",
        "color": "#3B6387"
      },
      {
        "text": "Symphony",
        "color": "#3C6F8E"
      }
    ],
    "swatches": [
      {
        "name": "Pale Cornflower Blue",
        "color": "#ABD3EC",
        "hover": "#3B6387"
      },
      {
        "name": "Moonstone Blue",
        "color": "#7EAAC7",
        "hover": "#3B6387"
      },
      {
        "name": "Rackley",
        "color": "#5483A1",
        "hover": "#ABD3EC"
      },
      {
        "name": "Queen Blue",
        "color": "#3C6F8E",
        "hover": "#ABD3EC"
      },
      {
        "name": "Teal Blue",
        "color": "#3B6387",
        "hover": "#ABD3EC"
      }
    ]
  },
  {
    "id": "youtube",
    "titleBg": "#FAFAFA",
    "title": [
      {
        "text": "YouTube",
        "color": "#292929"
      }
    ],
    "swatches": [
      {
        "name": "Red",
        "color": "#FE0000",
        "hover": "#FAFAFA"
      },
      {
        "name": "Charleston Green",
        "color": "#292929",
        "hover": "#FAFAFA"
      },
      {
        "name": "Lotion",
        "color": "#FAFAFA",
        "hover": "#292929"
      }
    ]
  },
  {
    "id": "argento-ardente",
    "titleBg": "#FAFAFA",
    "title": [
      {
        "text": "Argento",
        "color": "#9AACA4"
      },
      {
        "text": "Ardente",
        "color": "#EF476F"
      }
    ],
    "swatches": [
      {
        "name": "Quick Silver",
        "color": "#9AACA4",
        "hover": "#FAFAFA"
      },
      {
        "name": "Infra Red",
        "color": "#EF476F",
        "hover": "#FAFAFA"
      },
      {
        "name": "Rich Black",
        "color": "#FAFAFA",
        "hover": "#EF476F"
      }
    ]
  },
  {
    "id": "vert-emeraude",
    "titleBg": "#285177",
    "title": [
      {
        "text": "Vert",
        "color": "#74B735"
      },
      {
        "text": "Émeraude",
        "color": "#74B735"
      }
    ],
    "swatches": [
      {
        "name": "Green (RYB)",
        "color": "#74B735",
        "hover": "#285177"
      },
      {
        "name": "Maximum Green",
        "color": "#568A30",
        "hover": "#285177"
      },
      {
        "name": "Metallic Blue",
        "color": "#285177",
        "hover": "#74B735"
      }
    ]
  },
  {
    "id": "fedex",
    "titleBg": "#FFFFFF",
    "title": [
      {
        "text": "FedEx",
        "color": "#4E148C"
      }
    ],
    "swatches": [
      {
        "name": "American Violet",
        "color": "#4E148C",
        "hover": "#FFFFFF"
      },
      {
        "name": "Orange",
        "color": "#FE6603",
        "hover": "#FFFFFF"
      },
      {
        "name": "White",
        "color": "#FFFFFF",
        "hover": "#FE6603"
      }
    ]
  },
  {
    "id": "verde-dorato-antico",
    "titleBg": "#FBF8E3",
    "title": [
      {
        "text": "Verde Dorato",
        "color": "#173C42"
      },
      {
        "text": "Antico",
        "color": "#C7BE40"
      }
    ],
    "swatches": [
      {
        "name": "MSU Green",
        "color": "#173C42",
        "hover": "#FBF8E3"
      },
      {
        "name": "Old Gold",
        "color": "#C7BE40",
        "hover": "#173C42"
      },
      {
        "name": "Old Lace",
        "color": "#FBF8E3",
        "hover": "#173C42"
      }
    ]
  },
  {
    "id": "amazonis-aureum",
    "titleBg": "#3C735F",
    "title": [
      {
        "text": "Amazonis",
        "color": "#F2CB05"
      },
      {
        "text": "Aureum",
        "color": "#F2A922"
      }
    ],
    "swatches": [
      {
        "name": "Amazon",
        "color": "#3C735F",
        "hover": "#F2A922"
      },
      {
        "name": "Yellow (Munsell)",
        "color": "#F2CB05",
        "hover": "#3C735F"
      },
      {
        "name": "Marigold",
        "color": "#F2A922",
        "hover": "#3C735F"
      }
    ]
  },
  {
    "id": "kfc",
    "titleBg": "#A71931",
    "title": [
      {
        "text": "KFC",
        "color": "#FCF0E2"
      }
    ],
    "swatches": [
      {
        "name": "Vivid Burgundy",
        "color": "#A71931",
        "hover": "#FCF0E2"
      },
      {
        "name": "Pine Tree",
        "color": "#2D2926",
        "hover": "#FCF0E2"
      },
      {
        "name": "Tan",
        "color": "#DBB38F",
        "hover": "#2D2926"
      },
      {
        "name": "Linen",
        "color": "#FCF0E2",
        "hover": "#2D2926"
      }
    ]
  },
  {
    "id": "aurea-terra",
    "titleBg": "#442A18",
    "title": [
      {
        "text": "Aurea",
        "color": "#EB9D23"
      },
      {
        "text": "Terra",
        "color": "#F8F3C6"
      }
    ],
    "swatches": [
      {
        "name": "Bistre",
        "color": "#442A18",
        "hover": "#F8F3C6"
      },
      {
        "name": "Marigold",
        "color": "#EB9D23",
        "hover": "#442A18"
      },
      {
        "name": "Blond",
        "color": "#F8F3C6",
        "hover": "#442A18"
      }
    ]
  },
  {
    "id": "serene-hues",
    "titleBg": "#3D414A",
    "title": [
      {
        "text": "Serene",
        "color": "#57BFE6"
      },
      {
        "text": "Hues",
        "color": "#FDAE49"
      }
    ],
    "swatches": [
      {
        "name": "Arsenic",
        "color": "#3D414A",
        "hover": "#57BFE6"
      },
      {
        "name": "Blue Jeans",
        "color": "#57BFE6",
        "hover": "#3D414A"
      },
      {
        "name": "Pastel Orange",
        "color": "#FDAE49",
        "hover": "#3D414A"
      },
      {
        "name": "Argent",
        "color": "#C0C0BE",
        "hover": "#3D414A"
      },
      {
        "name": "Chinese White",
        "color": "#E6E6DE",
        "hover": "#3D414A"
      }
    ]
  },
  {
    "id": "fraicheur-demeraude",
    "titleBg": "#F6FFFB",
    "title": [
      {
        "text": "Fraîcheur",
        "color": "#356652"
      },
      {
        "text": "d'Émeraude",
        "color": "#69F8BE"
      }
    ],
    "swatches": [
      {
        "name": "Amazon",
        "color": "#356652",
        "hover": "#F6FFFB"
      },
      {
        "name": "Aquamarine",
        "color": "#69F8BE",
        "hover": "#356652"
      },
      {
        "name": "Mint Cream",
        "color": "#F6FFFB",
        "hover": "#356652"
      }
    ]
  },
  {
    "id": "snapchat",
    "titleBg": "#FEFD02",
    "title": [
      {
        "text": "Snapchat",
        "color": "#F6FFFB"
      }
    ],
    "swatches": [
      {
        "name": "White",
        "color": "#FFFFFF",
        "hover": "#000000"
      },
      {
        "name": "Lemon Glacier",
        "color": "#FEFD02",
        "hover": "#000000"
      },
      {
        "name": "Black",
        "color": "#000000",
        "hover": "#FEFD02"
      }
    ]
  },
  {
    "id": "sonnestrahl-gelb",
    "titleBg": "#ecad40",
    "title": [
      {
        "text": "Sonnestrahl",
        "color": "#FEFAD5"
      },
      {
        "text": "Gelb",
        "color": "#FEF58C"
      }
    ],
    "swatches": [
      {
        "name": "Light Goldenrod Yellow",
        "color": "#FEFAD5",
        "hover": "#ECAC40"
      },
      {
        "name": "Pastel Yellow",
        "color": "#FEF58C",
        "hover": "#ECAC40"
      },
      {
        "name": "Dandelion (Crayola)",
        "color": "#FFD867",
        "hover": "#ECAC40"
      },
      {
        "name": "Sunglow",
        "color": "#FFCA2E",
        "hover": "#FEFAD5"
      },
      {
        "name": "Meat Brown",
        "color": "#ECAC40",
        "hover": "#FEFAD5"
      }
    ]
  },
  {
    "id": "flickr",
    "titleBg": "#FFFEFF",
    "title": [
      {
        "text": "flickr",
        "color": "#0361DB"
      }
    ],
    "swatches": [
      {
        "name": "True Blue",
        "color": "#0361DB",
        "hover": "#FFFEFF"
      },
      {
        "name": "Bright Pink",
        "color": "#FF0082",
        "hover": "#FFFEFF"
      }
    ]
  },
  {
    "id": "firefox",
    "titleBg": "#0289FC",
    "title": [
      {
        "text": "Firefox",
        "color": "#FFFFFF"
      }
    ],
    "swatches": [
      {
        "name": "Imperial Red",
        "color": "#F42336",
        "hover": "#FFEB4C"
      },
      {
        "name": "Orange-Red",
        "color": "#FE6515",
        "hover": "#FFEB4C"
      },
      {
        "name": "Lemon Yellow",
        "color": "#FFEB4C",
        "hover": "#213FB9"
      },
      {
        "name": "Denim Blue",
        "color": "#213FB9",
        "hover": "#FFEB4C"
      },
      {
        "name": "Azure",
        "color": "#0289FC",
        "hover": "#FFEB4C"
      }
    ]
  },
  {
    "id": "foret-lunaire",
    "titleBg": "#171D29",
    "title": [
      {
        "text": "Forêt",
        "color": "#23C55E"
      },
      {
        "text": "Lunaire",
        "color": "#F8F9FD"
      }
    ],
    "swatches": [
      {
        "name": "Black Denim",
        "color": "#171D29",
        "hover": "#23C55E"
      },
      {
        "name": "UFO Green",
        "color": "#23C55E",
        "hover": "#171D29"
      },
      {
        "name": "Ghost White",
        "color": "#F8F9FD",
        "hover": "#171D29"
      }
    ]
  },
  {
    "id": "dunkin-donuts",
    "titleBg": "#FFFFFF",
    "title": [
      {
        "text": "Dunkin",
        "color": "#FF671C"
      },
      {
        "text": "Donuts",
        "color": "#D81983"
      }
    ],
    "swatches": [
      {
        "name": "Orange-Red",
        "color": "#FF671C",
        "hover": "#653819"
      },
      {
        "name": "Vivid Cerise",
        "color": "#D81983",
        "hover": "#653819"
      },
      {
        "name": "Liver (Dogs)",
        "color": "#653819",
        "hover": "#FF671C"
      }
    ]
  },
  {
    "id": "dolce-sorriso",
    "titleBg": "#FF571D",
    "title": [
      {
        "text": "Dolce",
        "color": "#F5FFCF"
      },
      {
        "text": "Sorriso",
        "color": "#F9DEFF"
      }
    ],
    "swatches": [
      {
        "name": "Baby Powder",
        "color": "#FFFEF8",
        "hover": "#FF571D"
      },
      {
        "name": "Light Goldenrod Yellow",
        "color": "#F5FFCF",
        "hover": "#FF571D"
      },
      {
        "name": "Pink Lace",
        "color": "#F9DEFF",
        "hover": "#FF571D"
      },
      {
        "name": "Giants Orange",
        "color": "#FF571D",
        "hover": "#F5FFCF"
      }
    ]
  },
  {
    "id": "facebook",
    "titleBg": "#1779F4",
    "title": [
      {
        "text": "Facebook",
        "color": "#FFFFFF"
      }
    ],
    "swatches": [
      {
        "name": "Blue Yonder",
        "color": "#4266B2",
        "hover": "#F6F7F9"
      },
      {
        "name": "Blueberry",
        "color": "#5791FF",
        "hover": "#F6F7F9"
      },
      {
        "name": "Blue (Crayola)",
        "color": "#1779F4",
        "hover": "#F6F7F9"
      },
      {
        "name": "White",
        "color": "#FFFFFF",
        "hover": "#1779F4"
      },
      {
        "name": "Cultured",
        "color": "#F6F7F9",
        "hover": "#1779F4"
      }
    ]
  },
  {
    "id": "behance",
    "titleBg": "#0057FF",
    "title": [
      {
        "text": "Bēhance",
        "color": "#FFFFFF"
      }
    ],
    "swatches": [
      {
        "name": "Blue (RYB)",
        "color": "#0057FF",
        "hover": "#FFFFFF"
      },
      {
        "name": "White",
        "color": "#FFFFFF",
        "hover": "#181413"
      },
      {
        "name": "Arsenic",
        "color": "#424146",
        "hover": "#FFFFFF"
      },
      {
        "name": "Chinese Black",
        "color": "#181413",
        "hover": "#FFFFFF"
      }
    ]
  },
  {
    "id": "ferrari",
    "titleBg": "#FDF100",
    "title": [
      {
        "text": "Ferrari",
        "color": "#000000"
      }
    ],
    "swatches": [
      {
        "name": "Rosa Gialla",
        "color": "#FDF100",
        "hover": "#000000"
      },
      {
        "name": "Nero",
        "color": "#000000",
        "hover": "#FDF100"
      },
      {
        "name": "Verde Filippino",
        "color": "#008C43",
        "hover": "#FFFFFF"
      },
      {
        "name": "Bianco",
        "color": "#FFFFFF",
        "hover": "#CE2029"
      },
      {
        "name": "Autopompa Antincendio Rossa",
        "color": "#CE2029",
        "hover": "#FFFFFF"
      }
    ]
  },
  {
    "id": "caelum-antiquum",
    "titleBg": "#011C59",
    "title": [
      {
        "text": "Caelum",
        "color": "#F2F2F2"
      },
      {
        "text": "Antiquum",
        "color": "#D99982"
      }
    ],
    "swatches": [
      {
        "name": "Oxford Blue",
        "color": "#011C59",
        "hover": "#F2F2F2"
      },
      {
        "name": "Antique Brass",
        "color": "#D99982",
        "hover": "#F2F2F2"
      },
      {
        "name": "Anti-Flash White",
        "color": "#F2F2F2",
        "hover": "#011C59"
      }
    ]
  },
  {
    "id": "skype",
    "titleBg": "#01AEF0",
    "title": [
      {
        "text": "Skype",
        "color": "#FFFFFF"
      }
    ],
    "swatches": [
      {
        "name": "Vivid Cerulean",
        "color": "#01AEF0",
        "hover": "#FFFFFF"
      },
      {
        "name": "Dark Lemon Lime",
        "color": "#87C80C",
        "hover": "#FFFFFF"
      },
      {
        "name": "Violet (Crayola)",
        "color": "#8D298C",
        "hover": "#FFFFFF"
      },
      {
        "name": "Philippine Orange",
        "color": "#FC7500",
        "hover": "#000000"
      },
      {
        "name": "Tangerine Yellow",
        "color": "#FFCD02",
        "hover": "#000000"
      }
    ]
  },
  {
    "id": "slack",
    "titleBg": "#4B144B",
    "title": [
      {
        "text": "Slack",
        "color": "#FFFFFF"
      }
    ],
    "swatches": [
      {
        "name": "Picton Blue",
        "color": "#37C6F2",
        "hover": "#4B144B"
      },
      {
        "name": "Meat Brown",
        "color": "#EDB12F",
        "hover": "#4B144B"
      },
      {
        "name": "Medium Sea Green",
        "color": "#2FB67B",
        "hover": "#4B144B"
      },
      {
        "name": "Ruby",
        "color": "#E11E5A",
        "hover": "#FFFFFF"
      },
      {
        "name": "American Purple",
        "color": "#4B144B",
        "hover": "#FFFFFF"
      }
    ]
  },
  {
    "id": "ikea",
    "titleBg": "#FFD91C",
    "title": [
      {
        "text": "IKEA",
        "color": "#0352BB"
      }
    ],
    "swatches": [
      {
        "name": "Absolute Zero (Crayola)",
        "color": "#0352BB",
        "hover": "#FFD91C"
      },
      {
        "name": "Jonquil",
        "color": "#FFD91C",
        "hover": "#0352BB"
      }
    ]
  },
  {
    "id": "hsbc",
    "titleBg": "#FFFFFF",
    "title": [
      {
        "text": "HSBC",
        "color": "#000000"
      }
    ],
    "swatches": [
      {
        "name": "Electric Red",
        "color": "#EB0102",
        "hover": "#FFFFFF"
      },
      {
        "name": "Black",
        "color": "#000000",
        "hover": "#FFFFFF"
      },
      {
        "name": "Philippine Gray",
        "color": "#898D8E",
        "hover": "#FFFFFF"
      },
      {
        "name": "White",
        "color": "#FFFFFF",
        "hover": "#000000"
      }
    ]
  },
  {
    "id": "ibm",
    "titleBg": "#FFFFFF",
    "title": [
      {
        "text": "IBM",
        "color": "#006599"
      }
    ],
    "swatches": [
      {
        "name": "Sea Blue",
        "color": "#006599",
        "hover": "#000000"
      },
      {
        "name": "Black",
        "color": "#000000",
        "hover": "#006599"
      }
    ]
  },
  {
    "id": "imdb",
    "titleBg": "#FDC500",
    "title": [
      {
        "text": "IMDb",
        "color": "#000000"
      }
    ],
    "swatches": [
      {
        "name": "Golden Poppy",
        "color": "#FDC500",
        "hover": "#000000"
      },
      {
        "name": "Black",
        "color": "#000000",
        "hover": "#FDC500"
      }
    ]
  }
];