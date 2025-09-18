import { MongoClient } from 'mongodb';
import {generateRandomName, getRandomIndexValue, initObjects, prefixes, suffixes} from "./helpers.js";

const {artists, users, genres, songs, albums} = initObjects();

const artists_americas = [...artists]
const albums_americas = [...albums]
const songs_americas = [...songs]
const genres_americas = [...genres]
const users_americas = [...users]

const artists_asia = [...artists]
const albums_asia = [...albums]
const songs_asia = [...songs]
const genres_asia = [...genres]
const users_asia = [...users]

const artists_europe = [...artists]
const albums_europe = [...albums]
const songs_europe = [...songs]
const genres_europe = [...genres]
const users_europe = [...users]

generateFragmentedAlbums();
generateFragmentedArtists();
generateFragmentedGenres();
generateFragmentedUsers();
generateFragmentedSongs();

//logMockData();

const uri = "mongodb+srv://placeholderU:placeholderP@assignmentcluster.zccd3xq.mongodb.net/?retryWrites=true&w=majority&appName=assignmentCluster";
const client = new MongoClient(uri);
await client.connect();
await saveMockData();
await client.close();

async function saveMockData() {
  // Albums
  await insertManyToCollection("assignment_music_europe", "albums", albums_europe);
  await insertManyToCollection("assignment_music_americas", "albums", albums_americas);
  await insertManyToCollection("assignment_music_asia", "albums", albums_asia);

  // Songs
  await insertManyToCollection("assignment_music_europe", "songs", songs_europe);
  await insertManyToCollection("assignment_music_americas", "songs", songs_americas);
  await insertManyToCollection("assignment_music_asia", "songs", songs_asia);

  // Artists
  await insertManyToCollection("assignment_music_europe", "artists", artists_europe);
  await insertManyToCollection("assignment_music_americas", "artists", artists_americas);
  await insertManyToCollection("assignment_music_asia", "artists", artists_asia);

  // Users
  await insertManyToCollection("assignment_music_europe", "users", users_europe);
  await insertManyToCollection("assignment_music_americas", "users", users_americas);
  await insertManyToCollection("assignment_music_asia", "users", users_asia);

  // Genres
  await insertManyToCollection("assignment_music_europe", "genres", genres_europe);
  await insertManyToCollection("assignment_music_americas", "genres", genres_americas);
  await insertManyToCollection("assignment_music_asia", "genres", genres_asia);
}
async function insertManyToCollection(db, collection, data) {
  await client.db(db).collection(collection).insertMany(data);
}

function generateFragmentedArtists() {
  Array.from({ length: 5 }).forEach(() => {
    const artist_europe = {
      name: generateRandomName(),
      description: 'pärsänätääinthebäsänätää'
    };
    artists_europe.push(artist_europe)

    const artist_americas = {
      name: generateRandomName(),
      description: 'pärsänätääinthebäsänätää'
    };
    artists_americas.push(artist_americas)

    const artist_asia = {
      name: generateRandomName(),
      description: 'pärsänätääinthebäsänätää'
    };
    artists_asia.push(artist_asia);

  });
}
function generateFragmentedSongs() {
  Array.from({ length: 5 }).forEach(() => {
    const song_europe = {
      name: generateRandomName(),
      orderNumber: Math.floor(Math.random() * 10),
      genre: genres[Math.floor(Math.random() * genres.length)].genre,
      artist: generateRandomName(),
      album: generateRandomName(),
      durationInSeconds: Math.floor(Math.random() * 100)
    }
    songs_europe.push(song_europe)

    const song_americas = {
      name: generateRandomName(),
      orderNumber: Math.floor(Math.random() * 10),
      genre: genres[Math.floor(Math.random() * genres.length)].genre,
      artist: generateRandomName(),
      album: generateRandomName(),
      durationInSeconds: Math.floor(Math.random() * 100)
    }
    songs_americas.push(song_americas)

    const song_asia = {
      name: generateRandomName(),
      orderNumber: Math.floor(Math.random() * 10),
      genre: genres[Math.floor(Math.random() * genres.length)].genre,
      artist: generateRandomName(),
      album: generateRandomName(),
      durationInSeconds: Math.floor(Math.random() * 100)
    }
    songs_asia.push(song_asia)
  });
}
function generateFragmentedGenres() {
  Array.from({ length: 5 }).forEach(() => {
    const genre_americas = {genre: generateRandomName()};
    genres_americas.push(genre_americas)

    const genre_europe = {genre: generateRandomName()};
    genres_europe.push(genre_europe)

    const genre_asia = {genre: generateRandomName()};
    genres_asia.push(genre_asia)
  })
}
function generateFragmentedUsers() {
  Array.from({ length: 5 }).forEach(() => {
    const user_americas = {
      userName: generateRandomName(),
      firstName: getRandomIndexValue(prefixes),
      lastName: getRandomIndexValue(suffixes),
      email: 'mockdata@test.com',
      userType: 'general',
      password: '120954'
    }
    users_americas.push(user_americas)

    const user_europe = {
      userName: generateRandomName(),
      firstName: getRandomIndexValue(prefixes),
      lastName: getRandomIndexValue(suffixes),
      email: 'mockdata@test.com',
      userType: 'general',
      password: '120954'
    }
    users_europe.push(user_europe)

    const user_asia = {
      userName: generateRandomName(),
      firstName: getRandomIndexValue(prefixes),
      lastName: getRandomIndexValue(suffixes),
      email: 'mockdata@test.com',
      userType: 'general',
      password: '120954'
    }
    users_asia.push(user_asia)
  })
}
function generateFragmentedAlbums() {
  Array.from({ length: 5 }).forEach(() => {
    const album_americas = {
      name: generateRandomName(),
      description: 'bäsänätääinthepärsänätää',
      artist: generateRandomName(),
      genre: genres[Math.floor(Math.random() * genres.length)].genre,
    }
    albums_americas.push(album_americas)

    const album_europe = {
      name: generateRandomName(),
      description: 'bäsänätääinthepärsänätää',
      artist: generateRandomName(),
      genre: genres[Math.floor(Math.random() * genres.length)].genre,
    }
    albums_europe.push(album_europe)

    const album_asia = {
      name: generateRandomName(),
      description: 'bäsänätääinthepärsänätää',
      artist: generateRandomName(),
      genre: genres[Math.floor(Math.random() * genres.length)].genre,
    }
    albums_asia.push(album_asia);
  })
}
function logMockData() {
  console.log('--- AMERICAS ---')
  console.log(artists_americas)
  console.log(albums_americas)
  console.log(songs_americas)
  console.log(genres_americas)
  console.log(users_americas)
  console.log('--- AMERICAS ---\n\n')
  console.log('--- EUROPE ---')
  console.log(albums_europe)
  console.log(artists_europe)
  console.log(songs_europe)
  console.log(genres_europe)
  console.log(users_europe)
  console.log('--- EUROPE ---\n\n')
  console.log('--- ASIA ---')
  console.log(albums_asia)
  console.log(artists_asia)
  console.log(songs_asia)
  console.log(genres_asia)
  console.log(users_asia)
  console.log('--- ASIA ---')
}

