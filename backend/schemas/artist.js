import mongoose, { Schema } from 'mongoose';

const ArtistSchema = new Schema({
  name: String,
  description: String,
})

const Artist = mongoose.model('Artist', ArtistSchema);
module.exports = Artist;