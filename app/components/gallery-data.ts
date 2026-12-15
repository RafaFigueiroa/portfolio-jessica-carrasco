import type { Language } from "./copy";

export type GalleryItem = {
  id: string;
  kind: "art" | "illustration" | "student" | "paint-night" | "book" | "about";
  src: string;
  title: Record<Language, string>;
  description?: Record<Language, string>;
  link?: string;
};

export const galleryItems: GalleryItem[] = [
  {
    "id": "art-01",
    "kind": "art",
    "src": "/assets/arts/img01.jpg",
    "title": {
      "en": "Artwork 01",
      "pt": "Obra 01",
      "es": "Obra 01"
    }
  },
  {
    "id": "art-02",
    "kind": "art",
    "src": "/assets/arts/img02.jpg",
    "title": {
      "en": "Artwork 02",
      "pt": "Obra 02",
      "es": "Obra 02"
    }
  },
  {
    "id": "art-03",
    "kind": "art",
    "src": "/assets/arts/img03.jpg",
    "title": {
      "en": "Artwork 03",
      "pt": "Obra 03",
      "es": "Obra 03"
    }
  },
  {
    "id": "art-04",
    "kind": "art",
    "src": "/assets/arts/img04.jpg",
    "title": {
      "en": "Artwork 04",
      "pt": "Obra 04",
      "es": "Obra 04"
    }
  },
  {
    "id": "art-05",
    "kind": "art",
    "src": "/assets/arts/img05.jpg",
    "title": {
      "en": "Artwork 05",
      "pt": "Obra 05",
      "es": "Obra 05"
    }
  },
  {
    "id": "art-06",
    "kind": "art",
    "src": "/assets/arts/img06.jpg",
    "title": {
      "en": "Artwork 06",
      "pt": "Obra 06",
      "es": "Obra 06"
    }
  },
  {
    "id": "art-07",
    "kind": "art",
    "src": "/assets/arts/img07.jpg",
    "title": {
      "en": "Artwork 07",
      "pt": "Obra 07",
      "es": "Obra 07"
    }
  },
  {
    "id": "art-08",
    "kind": "art",
    "src": "/assets/arts/img08.jpg",
    "title": {
      "en": "Artwork 08",
      "pt": "Obra 08",
      "es": "Obra 08"
    }
  },
  {
    "id": "art-09",
    "kind": "art",
    "src": "/assets/arts/img09.jpg",
    "title": {
      "en": "Artwork 09",
      "pt": "Obra 09",
      "es": "Obra 09"
    }
  },
  {
    "id": "art-10",
    "kind": "art",
    "src": "/assets/arts/img10.jpg",
    "title": {
      "en": "Artwork 10",
      "pt": "Obra 10",
      "es": "Obra 10"
    }
  },
  {
    "id": "art-11",
    "kind": "art",
    "src": "/assets/arts/img11.jpg",
    "title": {
      "en": "Artwork 11",
      "pt": "Obra 11",
      "es": "Obra 11"
    }
  },
  {
    "id": "art-12",
    "kind": "art",
    "src": "/assets/arts/img12.jpg",
    "title": {
      "en": "Artwork 12",
      "pt": "Obra 12",
      "es": "Obra 12"
    }
  },
  {
    "id": "art-13",
    "kind": "art",
    "src": "/assets/arts/img13.jpg",
    "title": {
      "en": "Artwork 13",
      "pt": "Obra 13",
      "es": "Obra 13"
    }
  },
  {
    "id": "art-14",
    "kind": "art",
    "src": "/assets/arts/img14.jpg",
    "title": {
      "en": "Artwork 14",
      "pt": "Obra 14",
      "es": "Obra 14"
    }
  },
  {
    "id": "art-15",
    "kind": "art",
    "src": "/assets/arts/img15.jpg",
    "title": {
      "en": "Artwork 15",
      "pt": "Obra 15",
      "es": "Obra 15"
    }
  },
  {
    "id": "art-16",
    "kind": "art",
    "src": "/assets/arts/img16.jpg",
    "title": {
      "en": "Artwork 16",
      "pt": "Obra 16",
      "es": "Obra 16"
    }
  },
  {
    "id": "art-17",
    "kind": "art",
    "src": "/assets/arts/img17.jpg",
    "title": {
      "en": "Artwork 17",
      "pt": "Obra 17",
      "es": "Obra 17"
    }
  },
  {
    "id": "art-18",
    "kind": "art",
    "src": "/assets/arts/img18.jpg",
    "title": {
      "en": "Artwork 18",
      "pt": "Obra 18",
      "es": "Obra 18"
    }
  },
  {
    "id": "art-19",
    "kind": "art",
    "src": "/assets/arts/img19.jpg",
    "title": {
      "en": "Artwork 19",
      "pt": "Obra 19",
      "es": "Obra 19"
    }
  },
  {
    "id": "art-20",
    "kind": "art",
    "src": "/assets/arts/img20.jpg",
    "title": {
      "en": "Artwork 20",
      "pt": "Obra 20",
      "es": "Obra 20"
    }
  },
  {
    "id": "art-21",
    "kind": "art",
    "src": "/assets/arts/img21.jpg",
    "title": {
      "en": "Artwork 21",
      "pt": "Obra 21",
      "es": "Obra 21"
    }
  },
  {
    "id": "art-22",
    "kind": "art",
    "src": "/assets/arts/img22.jpg",
    "title": {
      "en": "Artwork 22",
      "pt": "Obra 22",
      "es": "Obra 22"
    }
  },
  {
    "id": "art-23",
    "kind": "art",
    "src": "/assets/arts/img23.jpg",
    "title": {
      "en": "Artwork 23",
      "pt": "Obra 23",
      "es": "Obra 23"
    }
  },
  {
    "id": "art-24",
    "kind": "art",
    "src": "/assets/arts/img24.jpg",
    "title": {
      "en": "Artwork 24",
      "pt": "Obra 24",
      "es": "Obra 24"
    }
  },
  {
    "id": "art-25",
    "kind": "art",
    "src": "/assets/arts/img25.jpg",
    "title": {
      "en": "Artwork 25",
      "pt": "Obra 25",
      "es": "Obra 25"
    }
  },
  {
    "id": "art-26",
    "kind": "art",
    "src": "/assets/arts/img26.jpg",
    "title": {
      "en": "Artwork 26",
      "pt": "Obra 26",
      "es": "Obra 26"
    }
  },
  {
    "id": "art-27",
    "kind": "art",
    "src": "/assets/arts/img27.jpg",
    "title": {
      "en": "Artwork 27",
      "pt": "Obra 27",
      "es": "Obra 27"
    }
  },
  {
    "id": "art-28",
    "kind": "art",
    "src": "/assets/arts/img28.jpg",
    "title": {
      "en": "Artwork 28",
      "pt": "Obra 28",
      "es": "Obra 28"
    }
  },
  {
    "id": "art-29",
    "kind": "art",
    "src": "/assets/arts/img29.jpg",
    "title": {
      "en": "Artwork 29",
      "pt": "Obra 29",
      "es": "Obra 29"
    }
  },
  {
    "id": "art-30",
    "kind": "art",
    "src": "/assets/arts/img30.jpg",
    "title": {
      "en": "Artwork 30",
      "pt": "Obra 30",
      "es": "Obra 30"
    }
  },
  {
    "id": "art-31",
    "kind": "art",
    "src": "/assets/arts/img31.jpg",
    "title": {
      "en": "Artwork 31",
      "pt": "Obra 31",
      "es": "Obra 31"
    }
  },
  {
    "id": "art-32",
    "kind": "art",
    "src": "/assets/arts/img32.jpg",
    "title": {
      "en": "Artwork 32",
      "pt": "Obra 32",
      "es": "Obra 32"
    }
  },
  {
    "id": "art-33",
    "kind": "art",
    "src": "/assets/arts/img33.jpg",
    "title": {
      "en": "Artwork 33",
      "pt": "Obra 33",
      "es": "Obra 33"
    }
  },
  {
    "id": "art-34",
    "kind": "art",
    "src": "/assets/arts/img34.jpg",
    "title": {
      "en": "Artwork 34",
      "pt": "Obra 34",
      "es": "Obra 34"
    }
  },
  {
    "id": "art-35",
    "kind": "art",
    "src": "/assets/arts/img35.jpg",
    "title": {
      "en": "Artwork 35",
      "pt": "Obra 35",
      "es": "Obra 35"
    }
  },
  {
    "id": "art-36",
    "kind": "art",
    "src": "/assets/arts/img36.jpg",
    "title": {
      "en": "Artwork 36",
      "pt": "Obra 36",
      "es": "Obra 36"
    }
  },
  {
    "id": "art-37",
    "kind": "art",
    "src": "/assets/arts/img37.jpg",
    "title": {
      "en": "Artwork 37",
      "pt": "Obra 37",
      "es": "Obra 37"
    }
  },
  {
    "id": "art-38",
    "kind": "art",
    "src": "/assets/arts/img38.jpg",
    "title": {
      "en": "Artwork 38",
      "pt": "Obra 38",
      "es": "Obra 38"
    }
  },
  {
    "id": "art-39",
    "kind": "art",
    "src": "/assets/arts/img39.jpg",
    "title": {
      "en": "Artwork 39",
      "pt": "Obra 39",
      "es": "Obra 39"
    }
  },
  {
    "id": "art-40",
    "kind": "art",
    "src": "/assets/arts/img40.jpg",
    "title": {
      "en": "Artwork 40",
      "pt": "Obra 40",
      "es": "Obra 40"
    }
  },
  {
    "id": "art-41",
    "kind": "art",
    "src": "/assets/arts/img41.jpg",
    "title": {
      "en": "Artwork 41",
      "pt": "Obra 41",
      "es": "Obra 41"
    }
  },
  {
    "id": "art-42",
    "kind": "art",
    "src": "/assets/arts/img42.png",
    "title": {
      "en": "Artwork 42",
      "pt": "Obra 42",
      "es": "Obra 42"
    }
  },
  {
    "id": "art-43",
    "kind": "art",
    "src": "/assets/arts/img43.png",
    "title": {
      "en": "Artwork 43",
      "pt": "Obra 43",
      "es": "Obra 43"
    }
  },
  {
    "id": "art-44",
    "kind": "art",
    "src": "/assets/arts/img44.png",
    "title": {
      "en": "Artwork 44",
      "pt": "Obra 44",
      "es": "Obra 44"
    }
  },
  {
    "id": "art-45",
    "kind": "art",
    "src": "/assets/arts/img45.jpg",
    "title": {
      "en": "Artwork 45",
      "pt": "Obra 45",
      "es": "Obra 45"
    }
  },
  {
    "id": "art-46",
    "kind": "art",
    "src": "/assets/arts/img46.jpg",
    "title": {
      "en": "Artwork 46",
      "pt": "Obra 46",
      "es": "Obra 46"
    }
  },
  {
    "id": "art-47",
    "kind": "art",
    "src": "/assets/arts/img47.jpg",
    "title": {
      "en": "Artwork 47",
      "pt": "Obra 47",
      "es": "Obra 47"
    }
  },
  {
    "id": "art-48",
    "kind": "art",
    "src": "/assets/arts/img48.jpg",
    "title": {
      "en": "Artwork 48",
      "pt": "Obra 48",
      "es": "Obra 48"
    }
  },
  {
    "id": "art-49",
    "kind": "art",
    "src": "/assets/arts/img49.jpg",
    "title": {
      "en": "Artwork 49",
      "pt": "Obra 49",
      "es": "Obra 49"
    }
  },
  {
    "id": "art-50",
    "kind": "art",
    "src": "/assets/arts/img50.jpg",
    "title": {
      "en": "Artwork 50",
      "pt": "Obra 50",
      "es": "Obra 50"
    }
  },
  {
    "id": "art-51",
    "kind": "art",
    "src": "/assets/arts/img51.jpg",
    "title": {
      "en": "Artwork 51",
      "pt": "Obra 51",
      "es": "Obra 51"
    }
  },
  {
    "id": "art-52",
    "kind": "art",
    "src": "/assets/arts/img52.jpg",
    "title": {
      "en": "Artwork 52",
      "pt": "Obra 52",
      "es": "Obra 52"
    }
  },
  {
    "id": "art-53",
    "kind": "art",
    "src": "/assets/arts/img53.jpg",
    "title": {
      "en": "Artwork 53",
      "pt": "Obra 53",
      "es": "Obra 53"
    }
  },
  {
    "id": "art-54",
    "kind": "art",
    "src": "/assets/arts/img54.jpg",
    "title": {
      "en": "Artwork 54",
      "pt": "Obra 54",
      "es": "Obra 54"
    }
  },
  {
    "id": "art-55",
    "kind": "art",
    "src": "/assets/arts/img55.jpg",
    "title": {
      "en": "Artwork 55",
      "pt": "Obra 55",
      "es": "Obra 55"
    }
  },
  {
    "id": "art-56",
    "kind": "art",
    "src": "/assets/arts/img56.jpg",
    "title": {
      "en": "Artwork 56",
      "pt": "Obra 56",
      "es": "Obra 56"
    }
  },
  {
    "id": "art-57",
    "kind": "art",
    "src": "/assets/arts/img57.jpg",
    "title": {
      "en": "Artwork 57",
      "pt": "Obra 57",
      "es": "Obra 57"
    }
  },
  {
    "id": "art-58",
    "kind": "art",
    "src": "/assets/arts/img58.jpg",
    "title": {
      "en": "Artwork 58",
      "pt": "Obra 58",
      "es": "Obra 58"
    }
  },
  {
    "id": "art-59",
    "kind": "art",
    "src": "/assets/arts/img59.jpg",
    "title": {
      "en": "Artwork 59",
      "pt": "Obra 59",
      "es": "Obra 59"
    }
  },
  {
    "id": "art-60",
    "kind": "art",
    "src": "/assets/arts/img60.jpg",
    "title": {
      "en": "Artwork 60",
      "pt": "Obra 60",
      "es": "Obra 60"
    }
  },
  {
    "id": "art-61",
    "kind": "art",
    "src": "/assets/arts/img61.jpg",
    "title": {
      "en": "Artwork 61",
      "pt": "Obra 61",
      "es": "Obra 61"
    }
  },
  {
    "id": "art-62",
    "kind": "art",
    "src": "/assets/arts/img62.jpg",
    "title": {
      "en": "Artwork 62",
      "pt": "Obra 62",
      "es": "Obra 62"
    }
  },
  {
    "id": "art-63",
    "kind": "art",
    "src": "/assets/arts/img63.jpg",
    "title": {
      "en": "Artwork 63",
      "pt": "Obra 63",
      "es": "Obra 63"
    }
  },
  {
    "id": "art-64",
    "kind": "art",
    "src": "/assets/arts/img64.jpg",
    "title": {
      "en": "Artwork 64",
      "pt": "Obra 64",
      "es": "Obra 64"
    }
  },
  {
    "id": "art-65",
    "kind": "art",
    "src": "/assets/arts/img65.jpg",
    "title": {
      "en": "Artwork 65",
      "pt": "Obra 65",
      "es": "Obra 65"
    }
  },
  {
    "id": "art-66",
    "kind": "art",
    "src": "/assets/arts/img66.jpg",
    "title": {
      "en": "Artwork 66",
      "pt": "Obra 66",
      "es": "Obra 66"
    }
  },
  {
    "id": "art-67",
    "kind": "art",
    "src": "/assets/arts/img67.jpg",
    "title": {
      "en": "Artwork 67",
      "pt": "Obra 67",
      "es": "Obra 67"
    }
  },
  {
    "id": "art-68",
    "kind": "art",
    "src": "/assets/arts/img68.jpg",
    "title": {
      "en": "Artwork 68",
      "pt": "Obra 68",
      "es": "Obra 68"
    }
  },
  {
    "id": "art-69",
    "kind": "art",
    "src": "/assets/arts/img69.jpg",
    "title": {
      "en": "Artwork 69",
      "pt": "Obra 69",
      "es": "Obra 69"
    }
  },
  {
    "id": "art-70",
    "kind": "art",
    "src": "/assets/arts/img70.jpg",
    "title": {
      "en": "Artwork 70",
      "pt": "Obra 70",
      "es": "Obra 70"
    }
  },
  {
    "id": "art-71",
    "kind": "art",
    "src": "/assets/arts/img71.jpg",
    "title": {
      "en": "Artwork 71",
      "pt": "Obra 71",
      "es": "Obra 71"
    }
  },
  {
    "id": "art-72",
    "kind": "art",
    "src": "/assets/arts/img72.jpg",
    "title": {
      "en": "Artwork 72",
      "pt": "Obra 72",
      "es": "Obra 72"
    }
  },
  {
    "id": "art-73",
    "kind": "art",
    "src": "/assets/arts/img73.jpg",
    "title": {
      "en": "Artwork 73",
      "pt": "Obra 73",
      "es": "Obra 73"
    }
  },
  {
    "id": "art-74",
    "kind": "art",
    "src": "/assets/arts/img74.jpg",
    "title": {
      "en": "Artwork 74",
      "pt": "Obra 74",
      "es": "Obra 74"
    }
  },
  {
    "id": "art-75",
    "kind": "art",
    "src": "/assets/arts/img75.jpg",
    "title": {
      "en": "Artwork 75",
      "pt": "Obra 75",
      "es": "Obra 75"
    }
  },
  {
    "id": "art-76",
    "kind": "art",
    "src": "/assets/arts/img76.jpg",
    "title": {
      "en": "Artwork 76",
      "pt": "Obra 76",
      "es": "Obra 76"
    }
  },
  {
    "id": "art-77",
    "kind": "art",
    "src": "/assets/arts/img77.jpg",
    "title": {
      "en": "Artwork 77",
      "pt": "Obra 77",
      "es": "Obra 77"
    }
  },
  {
    "id": "art-78",
    "kind": "art",
    "src": "/assets/arts/img78.jpg",
    "title": {
      "en": "Artwork 78",
      "pt": "Obra 78",
      "es": "Obra 78"
    }
  },
  {
    "id": "art-79",
    "kind": "art",
    "src": "/assets/arts/img79.jpg",
    "title": {
      "en": "Artwork 79",
      "pt": "Obra 79",
      "es": "Obra 79"
    }
  },
  {
    "id": "art-80",
    "kind": "art",
    "src": "/assets/arts/img80.jpg",
    "title": {
      "en": "Artwork 80",
      "pt": "Obra 80",
      "es": "Obra 80"
    }
  },
  {
    "id": "art-81",
    "kind": "art",
    "src": "/assets/arts/img81.jpg",
    "title": {
      "en": "Artwork 81",
      "pt": "Obra 81",
      "es": "Obra 81"
    }
  },
  {
    "id": "art-82",
    "kind": "art",
    "src": "/assets/arts/img82.jpg",
    "title": {
      "en": "Artwork 82",
      "pt": "Obra 82",
      "es": "Obra 82"
    }
  },
  {
    "id": "art-83",
    "kind": "art",
    "src": "/assets/arts/img83.jpg",
    "title": {
      "en": "Artwork 83",
      "pt": "Obra 83",
      "es": "Obra 83"
    }
  },
  {
    "id": "art-84",
    "kind": "art",
    "src": "/assets/arts/img84.jpg",
    "title": {
      "en": "Artwork 84",
      "pt": "Obra 84",
      "es": "Obra 84"
    }
  },
  {
    "id": "art-85",
    "kind": "art",
    "src": "/assets/arts/img85.jpg",
    "title": {
      "en": "Artwork 85",
      "pt": "Obra 85",
      "es": "Obra 85"
    }
  },
  {
    "id": "illustration-01",
    "kind": "illustration",
    "src": "/assets/ilustrations/img01.jpg",
    "title": {
      "en": "Illustration 01",
      "pt": "Ilustração 01",
      "es": "Ilustración 01"
    }
  },
  {
    "id": "illustration-02",
    "kind": "illustration",
    "src": "/assets/ilustrations/img02.jpg",
    "title": {
      "en": "Illustration 02",
      "pt": "Ilustração 02",
      "es": "Ilustración 02"
    }
  },
  {
    "id": "illustration-03",
    "kind": "illustration",
    "src": "/assets/ilustrations/img03.jpg",
    "title": {
      "en": "Illustration 03",
      "pt": "Ilustração 03",
      "es": "Ilustración 03"
    }
  },
  {
    "id": "illustration-04",
    "kind": "illustration",
    "src": "/assets/ilustrations/img04.jpg",
    "title": {
      "en": "Illustration 04",
      "pt": "Ilustração 04",
      "es": "Ilustración 04"
    }
  },
  {
    "id": "illustration-05",
    "kind": "illustration",
    "src": "/assets/ilustrations/img05.jpg",
    "title": {
      "en": "Illustration 05",
      "pt": "Ilustração 05",
      "es": "Ilustración 05"
    }
  },
  {
    "id": "illustration-06",
    "kind": "illustration",
    "src": "/assets/ilustrations/img06.jpg",
    "title": {
      "en": "Illustration 06",
      "pt": "Ilustração 06",
      "es": "Ilustración 06"
    }
  },
  {
    "id": "illustration-07",
    "kind": "illustration",
    "src": "/assets/ilustrations/img07.jpg",
    "title": {
      "en": "Illustration 07",
      "pt": "Ilustração 07",
      "es": "Ilustración 07"
    }
  },
  {
    "id": "illustration-08",
    "kind": "illustration",
    "src": "/assets/ilustrations/img08.jpg",
    "title": {
      "en": "Illustration 08",
      "pt": "Ilustração 08",
      "es": "Ilustración 08"
    }
  },
  {
    "id": "illustration-09",
    "kind": "illustration",
    "src": "/assets/ilustrations/img09.jpg",
    "title": {
      "en": "Illustration 09",
      "pt": "Ilustração 09",
      "es": "Ilustración 09"
    }
  },
  {
    "id": "illustration-10",
    "kind": "illustration",
    "src": "/assets/ilustrations/img10.jpg",
    "title": {
      "en": "Illustration 10",
      "pt": "Ilustração 10",
      "es": "Ilustración 10"
    }
  },
  {
    "id": "illustration-11",
    "kind": "illustration",
    "src": "/assets/ilustrations/img11.jpg",
    "title": {
      "en": "Illustration 11",
      "pt": "Ilustração 11",
      "es": "Ilustración 11"
    }
  },
  {
    "id": "illustration-12",
    "kind": "illustration",
    "src": "/assets/ilustrations/img12.jpg",
    "title": {
      "en": "Illustration 12",
      "pt": "Ilustração 12",
      "es": "Ilustración 12"
    }
  },
  {
    "id": "illustration-13",
    "kind": "illustration",
    "src": "/assets/ilustrations/img13.png",
    "title": {
      "en": "Illustration 13",
      "pt": "Ilustração 13",
      "es": "Ilustración 13"
    }
  },
  {
    "id": "illustration-14",
    "kind": "illustration",
    "src": "/assets/ilustrations/img14.jpg",
    "title": {
      "en": "Illustration 14",
      "pt": "Ilustração 14",
      "es": "Ilustración 14"
    }
  },
  {
    "id": "illustration-15",
    "kind": "illustration",
    "src": "/assets/ilustrations/img15.jpg",
    "title": {
      "en": "Illustration 15",
      "pt": "Ilustração 15",
      "es": "Ilustración 15"
    }
  },
  {
    "id": "illustration-16",
    "kind": "illustration",
    "src": "/assets/ilustrations/img16.jpg",
    "title": {
      "en": "Illustration 16",
      "pt": "Ilustração 16",
      "es": "Ilustración 16"
    }
  },
  {
    "id": "illustration-17",
    "kind": "illustration",
    "src": "/assets/ilustrations/img17.png",
    "title": {
      "en": "Illustration 17",
      "pt": "Ilustração 17",
      "es": "Ilustración 17"
    }
  },
  {
    "id": "illustration-18",
    "kind": "illustration",
    "src": "/assets/ilustrations/img18.jpg",
    "title": {
      "en": "Illustration 18",
      "pt": "Ilustração 18",
      "es": "Ilustración 18"
    }
  },
  {
    "id": "illustration-19",
    "kind": "illustration",
    "src": "/assets/ilustrations/img19.jpg",
    "title": {
      "en": "Illustration 19",
      "pt": "Ilustração 19",
      "es": "Ilustración 19"
    }
  },
  {
    "id": "illustration-20",
    "kind": "illustration",
    "src": "/assets/ilustrations/img20.jpg",
    "title": {
      "en": "Illustration 20",
      "pt": "Ilustração 20",
      "es": "Ilustración 20"
    }
  },
  {
    "id": "illustration-21",
    "kind": "illustration",
    "src": "/assets/ilustrations/img21.jpg",
    "title": {
      "en": "Illustration 21",
      "pt": "Ilustração 21",
      "es": "Ilustración 21"
    }
  },
  {
    "id": "illustration-22",
    "kind": "illustration",
    "src": "/assets/ilustrations/img22.jpg",
    "title": {
      "en": "Illustration 22",
      "pt": "Ilustração 22",
      "es": "Ilustración 22"
    }
  },
  {
    "id": "illustration-23",
    "kind": "illustration",
    "src": "/assets/ilustrations/img23.jpg",
    "title": {
      "en": "Illustration 23",
      "pt": "Ilustração 23",
      "es": "Ilustración 23"
    }
  },
  {
    "id": "illustration-24",
    "kind": "illustration",
    "src": "/assets/ilustrations/img24.jpg",
    "title": {
      "en": "Illustration 24",
      "pt": "Ilustração 24",
      "es": "Ilustración 24"
    }
  },
  {
    "id": "illustration-25",
    "kind": "illustration",
    "src": "/assets/ilustrations/img25.jpg",
    "title": {
      "en": "Illustration 25",
      "pt": "Ilustração 25",
      "es": "Ilustración 25"
    }
  },
  {
    "id": "illustration-26",
    "kind": "illustration",
    "src": "/assets/ilustrations/img26.jpg",
    "title": {
      "en": "Illustration 26",
      "pt": "Ilustração 26",
      "es": "Ilustración 26"
    }
  },
  {
    "id": "illustration-27",
    "kind": "illustration",
    "src": "/assets/ilustrations/img27.jpg",
    "title": {
      "en": "Illustration 27",
      "pt": "Ilustração 27",
      "es": "Ilustración 27"
    }
  },
  {
    "id": "illustration-28",
    "kind": "illustration",
    "src": "/assets/ilustrations/img28.jpg",
    "title": {
      "en": "Illustration 28",
      "pt": "Ilustração 28",
      "es": "Ilustración 28"
    }
  },
  {
    "id": "illustration-29",
    "kind": "illustration",
    "src": "/assets/ilustrations/img29.jpg",
    "title": {
      "en": "Illustration 29",
      "pt": "Ilustração 29",
      "es": "Ilustración 29"
    }
  },
  {
    "id": "illustration-30",
    "kind": "illustration",
    "src": "/assets/ilustrations/img30.jpg",
    "title": {
      "en": "Illustration 30",
      "pt": "Ilustração 30",
      "es": "Ilustración 30"
    }
  },
  {
    "id": "illustration-31",
    "kind": "illustration",
    "src": "/assets/ilustrations/img31.jpg",
    "title": {
      "en": "Illustration 31",
      "pt": "Ilustração 31",
      "es": "Ilustración 31"
    }
  },
  {
    "id": "illustration-32",
    "kind": "illustration",
    "src": "/assets/ilustrations/img32.jpg",
    "title": {
      "en": "Illustration 32",
      "pt": "Ilustração 32",
      "es": "Ilustración 32"
    }
  },
  {
    "id": "illustration-33",
    "kind": "illustration",
    "src": "/assets/ilustrations/img33.jpg",
    "title": {
      "en": "Illustration 33",
      "pt": "Ilustração 33",
      "es": "Ilustración 33"
    }
  },
  {
    "id": "illustration-34",
    "kind": "illustration",
    "src": "/assets/ilustrations/img34.jpg",
    "title": {
      "en": "Illustration 34",
      "pt": "Ilustração 34",
      "es": "Ilustración 34"
    }
  },
  {
    "id": "illustration-35",
    "kind": "illustration",
    "src": "/assets/ilustrations/img35.jpg",
    "title": {
      "en": "Illustration 35",
      "pt": "Ilustração 35",
      "es": "Ilustración 35"
    }
  },
  {
    "id": "illustration-36",
    "kind": "illustration",
    "src": "/assets/ilustrations/img36.jpg",
    "title": {
      "en": "Illustration 36",
      "pt": "Ilustração 36",
      "es": "Ilustración 36"
    }
  },
  {
    "id": "illustration-37",
    "kind": "illustration",
    "src": "/assets/ilustrations/img37.jpg",
    "title": {
      "en": "Illustration 37",
      "pt": "Ilustração 37",
      "es": "Ilustración 37"
    }
  },
  {
    "id": "illustration-38",
    "kind": "illustration",
    "src": "/assets/ilustrations/img38.jpg",
    "title": {
      "en": "Illustration 38",
      "pt": "Ilustração 38",
      "es": "Ilustración 38"
    }
  },
  {
    "id": "illustration-39",
    "kind": "illustration",
    "src": "/assets/ilustrations/img39.jpg",
    "title": {
      "en": "Illustration 39",
      "pt": "Ilustração 39",
      "es": "Ilustración 39"
    }
  },
  {
    "id": "illustration-40",
    "kind": "illustration",
    "src": "/assets/ilustrations/img40.jpg",
    "title": {
      "en": "Illustration 40",
      "pt": "Ilustração 40",
      "es": "Ilustración 40"
    }
  },
  {
    "id": "illustration-41",
    "kind": "illustration",
    "src": "/assets/ilustrations/img41.jpg",
    "title": {
      "en": "Illustration 41",
      "pt": "Ilustração 41",
      "es": "Ilustración 41"
    }
  },
  {
    "id": "illustration-42",
    "kind": "illustration",
    "src": "/assets/ilustrations/img42.jpg",
    "title": {
      "en": "Illustration 42",
      "pt": "Ilustração 42",
      "es": "Ilustración 42"
    }
  },
  {
    "id": "illustration-43",
    "kind": "illustration",
    "src": "/assets/ilustrations/img43.jpg",
    "title": {
      "en": "Illustration 43",
      "pt": "Ilustração 43",
      "es": "Ilustración 43"
    }
  },
  {
    "id": "illustration-44",
    "kind": "illustration",
    "src": "/assets/ilustrations/img44.jpg",
    "title": {
      "en": "Illustration 44",
      "pt": "Ilustração 44",
      "es": "Ilustración 44"
    }
  },
  {
    "id": "illustration-45",
    "kind": "illustration",
    "src": "/assets/ilustrations/img45.jpg",
    "title": {
      "en": "Illustration 45",
      "pt": "Ilustração 45",
      "es": "Ilustración 45"
    }
  },
  {
    "id": "illustration-46",
    "kind": "illustration",
    "src": "/assets/ilustrations/img46.jpg",
    "title": {
      "en": "Illustration 46",
      "pt": "Ilustração 46",
      "es": "Ilustración 46"
    }
  },
  {
    "id": "illustration-47",
    "kind": "illustration",
    "src": "/assets/ilustrations/img47.jpg",
    "title": {
      "en": "Illustration 47",
      "pt": "Ilustração 47",
      "es": "Ilustración 47"
    }
  },
  {
    "id": "illustration-48",
    "kind": "illustration",
    "src": "/assets/ilustrations/img48.jpg",
    "title": {
      "en": "Illustration 48",
      "pt": "Ilustração 48",
      "es": "Ilustración 48"
    }
  },
  {
    "id": "illustration-49",
    "kind": "illustration",
    "src": "/assets/ilustrations/img49.jpg",
    "title": {
      "en": "Illustration 49",
      "pt": "Ilustração 49",
      "es": "Ilustración 49"
    }
  },
  {
    "id": "illustration-50",
    "kind": "illustration",
    "src": "/assets/ilustrations/img50.jpg",
    "title": {
      "en": "Illustration 50",
      "pt": "Ilustração 50",
      "es": "Ilustración 50"
    }
  },
  {
    "id": "illustration-51",
    "kind": "illustration",
    "src": "/assets/ilustrations/img51.jpg",
    "title": {
      "en": "Illustration 51",
      "pt": "Ilustração 51",
      "es": "Ilustración 51"
    }
  },
  {
    "id": "illustration-52",
    "kind": "illustration",
    "src": "/assets/ilustrations/img52.jpg",
    "title": {
      "en": "Illustration 52",
      "pt": "Ilustração 52",
      "es": "Ilustración 52"
    }
  },
  {
    "id": "illustration-53",
    "kind": "illustration",
    "src": "/assets/ilustrations/img53.jpg",
    "title": {
      "en": "Illustration 53",
      "pt": "Ilustração 53",
      "es": "Ilustración 53"
    }
  },
  {
    "id": "illustration-54",
    "kind": "illustration",
    "src": "/assets/ilustrations/img54.jpg",
    "title": {
      "en": "Illustration 54",
      "pt": "Ilustração 54",
      "es": "Ilustración 54"
    }
  },
  {
    "id": "illustration-55",
    "kind": "illustration",
    "src": "/assets/ilustrations/img55.jpg",
    "title": {
      "en": "Illustration 55",
      "pt": "Ilustração 55",
      "es": "Ilustración 55"
    }
  },
  {
    "id": "illustration-56",
    "kind": "illustration",
    "src": "/assets/ilustrations/img56.jpg",
    "title": {
      "en": "Illustration 56",
      "pt": "Ilustração 56",
      "es": "Ilustración 56"
    }
  },
  {
    "id": "illustration-57",
    "kind": "illustration",
    "src": "/assets/ilustrations/img57.jpg",
    "title": {
      "en": "Illustration 57",
      "pt": "Ilustração 57",
      "es": "Ilustración 57"
    }
  },
  {
    "id": "illustration-58",
    "kind": "illustration",
    "src": "/assets/ilustrations/img58.jpg",
    "title": {
      "en": "Illustration 58",
      "pt": "Ilustração 58",
      "es": "Ilustración 58"
    }
  },
  {
    "id": "illustration-59",
    "kind": "illustration",
    "src": "/assets/ilustrations/img59.jpg",
    "title": {
      "en": "Illustration 59",
      "pt": "Ilustração 59",
      "es": "Ilustración 59"
    }
  },
  {
    "id": "illustration-60",
    "kind": "illustration",
    "src": "/assets/ilustrations/img60.jpg",
    "title": {
      "en": "Illustration 60",
      "pt": "Ilustração 60",
      "es": "Ilustración 60"
    }
  },
  {
    "id": "illustration-61",
    "kind": "illustration",
    "src": "/assets/ilustrations/img61.jpg",
    "title": {
      "en": "Illustration 61",
      "pt": "Ilustração 61",
      "es": "Ilustración 61"
    }
  },
  {
    "id": "illustration-62",
    "kind": "illustration",
    "src": "/assets/ilustrations/img62.jpg",
    "title": {
      "en": "Illustration 62",
      "pt": "Ilustração 62",
      "es": "Ilustración 62"
    }
  },
  {
    "id": "illustration-63",
    "kind": "illustration",
    "src": "/assets/ilustrations/img63.jpg",
    "title": {
      "en": "Illustration 63",
      "pt": "Ilustração 63",
      "es": "Ilustración 63"
    }
  },
  {
    "id": "illustration-64",
    "kind": "illustration",
    "src": "/assets/ilustrations/img64.jpg",
    "title": {
      "en": "Illustration 64",
      "pt": "Ilustração 64",
      "es": "Ilustración 64"
    }
  },
  {
    "id": "illustration-65",
    "kind": "illustration",
    "src": "/assets/ilustrations/img65.jpg",
    "title": {
      "en": "Illustration 65",
      "pt": "Ilustração 65",
      "es": "Ilustración 65"
    }
  },
  {
    "id": "illustration-66",
    "kind": "illustration",
    "src": "/assets/ilustrations/img66.jpg",
    "title": {
      "en": "Illustration 66",
      "pt": "Ilustração 66",
      "es": "Ilustración 66"
    }
  },
  {
    "id": "illustration-67",
    "kind": "illustration",
    "src": "/assets/ilustrations/img67.jpg",
    "title": {
      "en": "Illustration 67",
      "pt": "Ilustração 67",
      "es": "Ilustración 67"
    }
  },
  {
    "id": "illustration-68",
    "kind": "illustration",
    "src": "/assets/ilustrations/img68.png",
    "title": {
      "en": "Illustration 68",
      "pt": "Ilustração 68",
      "es": "Ilustración 68"
    }
  },
  {
    "id": "illustration-69",
    "kind": "illustration",
    "src": "/assets/ilustrations/img69.jpg",
    "title": {
      "en": "Illustration 69",
      "pt": "Ilustração 69",
      "es": "Ilustración 69"
    }
  },
  {
    "id": "illustration-70",
    "kind": "illustration",
    "src": "/assets/ilustrations/img70.jpg",
    "title": {
      "en": "Illustration 70",
      "pt": "Ilustração 70",
      "es": "Ilustración 70"
    }
  },
  {
    "id": "illustration-71",
    "kind": "illustration",
    "src": "/assets/ilustrations/img71.jpg",
    "title": {
      "en": "Illustration 71",
      "pt": "Ilustração 71",
      "es": "Ilustración 71"
    }
  },
  {
    "id": "illustration-72",
    "kind": "illustration",
    "src": "/assets/ilustrations/img72.jpg",
    "title": {
      "en": "Illustration 72",
      "pt": "Ilustração 72",
      "es": "Ilustración 72"
    }
  },
  {
    "id": "illustration-73",
    "kind": "illustration",
    "src": "/assets/ilustrations/img73.jpg",
    "title": {
      "en": "Illustration 73",
      "pt": "Ilustração 73",
      "es": "Ilustración 73"
    }
  },
  {
    "id": "illustration-74",
    "kind": "illustration",
    "src": "/assets/ilustrations/img74.jpg",
    "title": {
      "en": "Illustration 74",
      "pt": "Ilustração 74",
      "es": "Ilustración 74"
    }
  },
  {
    "id": "paint-night-01",
    "kind": "paint-night",
    "src": "/assets/paint-nights/img01.jpg",
    "title": {
      "en": "",
      "pt": "",
      "es": ""
    },
    "description": {
      "en": "",
      "pt": "",
      "es": ""
    }
  },
  {
    "id": "paint-night-02",
    "kind": "paint-night",
    "src": "/assets/paint-nights/img02.jpg",
    "title": {
      "en": "",
      "pt": "",
      "es": ""
    },
    "description": {
      "en": "",
      "pt": "",
      "es": ""
    }
  },
  {
    "id": "paint-night-03",
    "kind": "paint-night",
    "src": "/assets/paint-nights/img03.jpg",
    "title": {
      "en": "",
      "pt": "",
      "es": ""
    },
    "description": {
      "en": "",
      "pt": "",
      "es": ""
    }
  },
  {
    "id": "paint-night-04",
    "kind": "paint-night",
    "src": "/assets/paint-nights/img04.jpg",
    "title": {
      "en": "",
      "pt": "",
      "es": ""
    },
    "description": {
      "en": "",
      "pt": "",
      "es": ""
    }
  },
  {
    "id": "paint-night-05",
    "kind": "paint-night",
    "src": "/assets/paint-nights/img05.jpg",
    "title": {
      "en": "",
      "pt": "",
      "es": ""
    },
    "description": {
      "en": "",
      "pt": "",
      "es": ""
    }
  },
  {
    "id": "paint-night-06",
    "kind": "paint-night",
    "src": "/assets/paint-nights/img06.jpg",
    "title": {
      "en": "",
      "pt": "",
      "es": ""
    },
    "description": {
      "en": "",
      "pt": "",
      "es": ""
    }
  },
  {
    "id": "student-01",
    "kind": "student",
    "src": "/assets/students-artwork/img01.jpg",
    "title": {
      "en": "",
      "pt": "",
      "es": ""
    },
    "description": {
      "en": "",
      "pt": "",
      "es": ""
    }
  },
  {
    "id": "student-02",
    "kind": "student",
    "src": "/assets/students-artwork/img02.jpg",
    "title": {
      "en": "",
      "pt": "",
      "es": ""
    },
    "description": {
      "en": "",
      "pt": "",
      "es": ""
    }
  },
  {
    "id": "student-03",
    "kind": "student",
    "src": "/assets/students-artwork/img03.jpg",
    "title": {
      "en": "",
      "pt": "",
      "es": ""
    },
    "description": {
      "en": "",
      "pt": "",
      "es": ""
    }
  },
  {
    "id": "student-04",
    "kind": "student",
    "src": "/assets/students-artwork/img04.jpg",
    "title": {
      "en": "",
      "pt": "",
      "es": ""
    },
    "description": {
      "en": "",
      "pt": "",
      "es": ""
    }
  }
];
