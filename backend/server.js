const express = require('express');
const cors = require('cors');
const { MongoClient } = require("mongodb");
const { json } = require("express");
const { ObjectId } = require("mongodb");

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

const uri = "mongodb+srv://placeholderU:placeholderP@assignmentcluster.zccd3xq.mongodb.net/?retryWrites=true&w=majority&appName=assignmentCluster";
const client = new MongoClient(uri);

app.get('/getEuropeDb', async (req, res) => {
  await client.connect();
  const resultSongs = await client.db("assignment_music_europe").collection("songs").find().toArray();
  const resultAlbums = await client.db("assignment_music_europe").collection("albums").find().toArray();
  const resultArtists = await client.db("assignment_music_europe").collection("artists").find().toArray();
  const resultUsers = await client.db("assignment_music_europe").collection("users").find().toArray();
  const resultGenres = await client.db("assignment_music_europe").collection("genres").find().toArray();
  const data = {
    songs: resultSongs,
    albums: resultAlbums,
    artists: resultArtists,
    genres: resultGenres,
    users: resultUsers,
  };
  res.send(data);
});
app.get('/getAsiaDb', async (req, res) => {
  await client.connect();
  const resultSongs = await client.db("assignment_music_asia").collection("songs").find({}, {projection: { _id:0 }}).toArray();
  const resultAlbums = await client.db("assignment_music_asia").collection("albums").find({}, {projection: { _id:0 }}).toArray();
  const resultArtists = await client.db("assignment_music_asia").collection("artists").find({}, {projection: { _id:0 }}).toArray();
  const resultUsers = await client.db("assignment_music_asia").collection("users").find({}, {projection: { _id:0 }}).toArray();
  const resultGenres = await client.db("assignment_music_asia").collection("genres").find({}, {projection: { _id:0 }}).toArray();
  const data = {
    songs: resultSongs,
    albums: resultAlbums,
    artists: resultArtists,
    genres: resultGenres,
    users: resultUsers,
  };
  res.send(data);
});
app.get('/getAmericasDb', async (req, res) => {
  await client.connect();
  const resultSongs = await client.db("assignment_music_americas").collection("songs").find({}, {projection: { _id:0 }}).toArray();
  const resultAlbums = await client.db("assignment_music_americas").collection("albums").find({}, {projection: { _id:0 }}).toArray();
  const resultArtists = await client.db("assignment_music_americas").collection("artists").find({}, {projection: { _id:0 }}).toArray();
  const resultUsers = await client.db("assignment_music_americas").collection("users").find({}, {projection: { _id:0 }}).toArray();
  const resultGenres = await client.db("assignment_music_americas").collection("genres").find({}, {projection: { _id:0 }}).toArray();
  const data = {
    songs: resultSongs,
    albums: resultAlbums,
    artists: resultArtists,
    genres: resultGenres,
    users: resultUsers,
  };
  res.send(data);
});
app.post('/updateDbEntry', async (req, res) => {
  await client.connect();
  const doc = req.body.data;
  const dbContinent = req.body.db;
  const dataType = req.body.dataType;
  const documentId = req.body.documentId;

  const updateResult = await client.db(`assignment_music_${dbContinent}`)
    .collection(`${dataType}s`)
    .updateOne({_id: new ObjectId(documentId)}, {$set: doc});
  res.send(updateResult);
});



app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});