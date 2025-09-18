export const prefixes = [
  'Cupeer',
  'Prrdi',
  'Äläkträsätää',
  'Biliid',
  'Mind',
  'Demon',
  'Filthy',
  'Based',
  'Terminated',
  'Buh',
  'Genre',
  'Bruh',
]
export const suffixes = [
  'Bäsänätää',
  'Hiu',
  'Hjälp',
  'Kelp',
  'Fai',
  'Destroyer',
  'Bulker',
  'Pärsänätää',
  'Tuher',
  'Yuher',
  'Buher',
  'Bender',
  'Snatcher',
]
const genres = [
  {genre: 'Rock'},
  {genre: 'Metal'},
  {genre: 'Prog'},
  {genre: 'Rap'},
  {genre: 'Pop'},
]

const artists = []
const albums = []
const songs = []
const users = []

export function initObjects () {
  Array.from({ length: 5 }).forEach(() => {
    artists.push({
      name: generateRandomName(),
      description: 'pärsänätääinthebäsänätää'
    })
    users.push({
      userName: generateRandomName(),
      firstName: getRandomIndexValue(prefixes),
      lastName: getRandomIndexValue(suffixes),
      email: 'mockdata@test.com',
      userType: 'general',
      password: '120954'
    })
    songs.push({
      name: generateRandomName(),
      orderNumber: Math.floor(Math.random() * 10),
      genre: genres[Math.floor(Math.random() * genres.length)].genre,
      artist: generateRandomName(),
      album: generateRandomName(),
      durationInSeconds: Math.floor(Math.random() * 100)
    })
    albums.push({
      name: generateRandomName(),
      description: 'bäsänätääinthepärsänätää',
      artist: generateRandomName(),
      genre: genres[Math.floor(Math.random() * genres.length)].genre,
    })
  });
  return {
    albums,
    songs,
    artists,
    users,
    genres,
  }
}

export function generateRandomName() {
  return `${prefixes[Math.floor(Math.random() * prefixes.length)]}${suffixes[Math.floor(Math.random() * suffixes.length)]}`
}
export function getRandomIndexValue(array) {
  return array[Math.floor(Math.random() * array.length)];
}