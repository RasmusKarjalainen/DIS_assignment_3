import mongoose, { Schema } from 'mongoose';

const AlbumSchema = new Schema({
  name: String,
  description: String,
  artist: String,
  genre: String,
})

const Album = mongoose.model('Album', AlbumSchema);
module.exports = Album;