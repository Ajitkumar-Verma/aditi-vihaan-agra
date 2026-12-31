/* Change names, dates, places and wording here. Nothing else needs editing.
   whatsapp: a number such as '919800000000' adds a "Send on WhatsApp" button to replies. music: a file such as 'assets/song.mp3'; empty plays the wedding song written in `song`. */
const INVITE = {
  bride: {
    first: "Aditi",
    last: "Rathi",
    parents: "Seema and Mukesh Rathi"
  },
  groom: {
    first: "Vihaan",
    last: "Saxena",
    parents: "Alka and Deepak Saxena"
  },
  city: "Agra",
  dateLine: "Saturday, 13 November 2027",
  wedding: "2027-11-13",
  message: "Float a lamp with us. Two families are meeting by the water, and there is a place kept for you.",
  replyBy: "Please reply by 20 October 2027",
  venue: {
    name: "Neelkamal Bagh",
    address: "By the river gardens, Taj Ganj, Agra",
    note: "The lamps go out on the water at sunset, so come before five thirty.",
    map: "Mehtab Bagh, Agra"
  },
  events: [
    {
      name: "Mehendi",
      start: "2027-11-12T16:00:00",
      end: "2027-11-12T19:00:00",
      line: "Henna under the bougainvillea, with chai and kulfi"
    },
    {
      name: "Sangeet",
      start: "2027-11-12T20:00:00",
      end: "2027-11-12T23:30:00",
      line: "Both families dance. The uncles have been warned"
    },
    {
      name: "Wedding",
      start: "2027-11-13T18:00:00",
      end: "2027-11-13T23:00:00",
      line: "Seven steps beside the pool, then dinner on the lawns"
    }
  ],
  song: {
    bpm: 88,
    root: 293.66,
    lead: "shehnai+flute",
    drone: true,
    chords: [
      [0, 4, 7],
      [5, 9, 12],
      [7, 11, 14],
      [0, 4, 7]
    ],
    drums: [
      "G.N.N.N.G.NNN.N. z.......z.......",
      "G.N.G.NNG.N.NNNN z...z...z...z..."
    ],
    tune: "7*1.5 9*.5 12*2 | 11*.5 9*.5 7 9*2 | 7 4 5*.5 4*.5 2 | 4*3 r | 4 7 9*1.5 7*.5 | 12*1.5 14*.5 16 14 | 12 9 11*.5 9*.5 7 | 5*.5 4*.5 2*.5 4*.5 0*2 | 12 14 16*2 | 17*.5 16*.5 14 12*2 | 9 12 14*.5 12*.5 9 | 7*3 r | 7*.5 9*.5 12 14 16 | 14*.5 12*.5 9 12*2 | 7 5 4*.5 2*.5 4 | 0*4"
  },
  timezone: "+05:30",
  whatsapp: "",
  music: ""
};
