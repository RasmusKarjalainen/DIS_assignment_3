import mongoose, { Schema } from 'mongoose';

const SongSchema = new Schema({
  name: String,
  orderNumber: Number,
  genre: String,
  artist: String,
  durationInSeconds: Number,
  album: String,
})

const Song = mongoose.model('Song', SongSchema);
module.exports = Song;