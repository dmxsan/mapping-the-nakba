import type { City } from '@/types'

export const cities: City[] = [
  // West Bank & East Jerusalem
  {
    id: 'jerusalem',
    name: 'Jerusalem',
    nameAr: 'القدس',
    coordinates: [31.7789, 35.2256],
    region: 'west-bank',
    type: 'city'
  },
  {
    id: 'ramallah',
    name: 'Ramallah',
    nameAr: 'رام الله',
    coordinates: [31.8996, 35.2042],
    region: 'west-bank',
    type: 'city'
  },
  {
    id: 'nablus',
    name: 'Nablus',
    nameAr: 'نابلس',
    coordinates: [32.2211, 35.2544],
    region: 'west-bank',
    type: 'city'
  },
  {
    id: 'hebron',
    name: 'Hebron',
    nameAr: 'الخليل',
    coordinates: [31.5326, 35.0998],
    region: 'west-bank',
    type: 'city'
  },
  {
    id: 'bethlehem',
    name: 'Bethlehem',
    nameAr: 'بيت لحم',
    coordinates: [31.7054, 35.2024],
    region: 'west-bank',
    type: 'city'
  },
  {
    id: 'jericho',
    name: 'Jericho',
    nameAr: 'أريحا',
    coordinates: [31.8715, 35.4448],
    region: 'west-bank',
    type: 'city'
  },
  {
    id: 'jenin',
    name: 'Jenin',
    nameAr: 'جنين',
    coordinates: [32.4597, 35.3022],
    region: 'west-bank',
    type: 'city'
  },
  {
    id: 'tulkarm',
    name: 'Tulkarm',
    nameAr: 'طولكرم',
    coordinates: [32.3116, 35.0269],
    region: 'west-bank',
    type: 'city'
  },
  {
    id: 'qalqilya',
    name: 'Qalqilya',
    nameAr: 'قلقيلية',
    coordinates: [32.189, 34.9633],
    region: 'west-bank',
    type: 'city'
  },
  {
    id: 'tubas',
    name: 'Tubas',
    nameAr: 'طوباس',
    coordinates: [32.3213, 35.3684],
    region: 'west-bank',
    type: 'city'
  },
  {
    id: 'salfit',
    name: 'Salfit',
    nameAr: 'سلفيت',
    coordinates: [32.0815, 35.179],
    region: 'west-bank',
    type: 'city'
  },

  // Gaza Strip
  {
    id: 'gaza-city',
    name: 'Gaza City',
    nameAr: 'غزة',
    coordinates: [31.5147, 34.4542],
    region: 'gaza',
    type: 'city'
  },
  {
    id: 'khan-younis',
    name: 'Khan Younis',
    nameAr: 'خان يونس',
    coordinates: [31.3432, 34.3027],
    region: 'gaza',
    type: 'city'
  },
  {
    id: 'rafah',
    name: 'Rafah',
    nameAr: 'رفح',
    coordinates: [31.2975, 34.2436],
    region: 'gaza',
    type: 'city'
  },
  {
    id: 'deir-al-balah',
    name: 'Deir al-Balah',
    nameAr: 'دير البلح',
    coordinates: [31.4189, 34.3516],
    region: 'gaza',
    type: 'city'
  },
  {
    id: 'jabalia',
    name: 'Jabalia',
    nameAr: 'جباليا',
    coordinates: [31.5264, 34.4837],
    region: 'gaza',
    type: 'city'
  },

  // Historic 1948 Palestinian Cities
  {
    id: 'haifa',
    name: 'Haifa',
    nameAr: 'حيفا',
    coordinates: [32.8154, 35.0015],
    region: 'historic-1948',
    type: 'city'
  },
  {
    id: 'jaffa',
    name: 'Jaffa',
    nameAr: 'يافا',
    coordinates: [32.054, 34.7531],
    region: 'historic-1948',
    type: 'city'
  },
  {
    id: 'acre',
    name: 'Acre (Akka)',
    nameAr: 'عكا',
    coordinates: [32.9218, 35.0682],
    region: 'historic-1948',
    type: 'city'
  },
  {
    id: 'nazareth',
    name: 'Nazareth',
    nameAr: 'الناصرة',
    coordinates: [32.7032, 35.297],
    region: 'historic-1948',
    type: 'city'
  },
  {
    id: 'safad',
    name: 'Safad',
    nameAr: 'صفد',
    coordinates: [32.9669, 35.4952],
    region: 'historic-1948',
    type: 'city'
  },
  {
    id: 'tiberias',
    name: 'Tiberias',
    nameAr: 'طبريا',
    coordinates: [32.7869, 35.5412],
    region: 'historic-1948',
    type: 'city'
  },
  {
    id: 'beersheba',
    name: 'Beersheba',
    nameAr: 'بئر السبع',
    coordinates: [31.2393, 34.789],
    region: 'historic-1948',
    type: 'city'
  },
  {
    id: 'lydda',
    name: 'Lydda',
    nameAr: 'اللد',
    coordinates: [31.9546, 34.9002],
    region: 'historic-1948',
    type: 'city'
  },
  {
    id: 'al-ramla',
    name: 'Al-Ramla',
    nameAr: 'الرملة',
    coordinates: [31.9254, 34.8723],
    region: 'historic-1948',
    type: 'city'
  }
]
