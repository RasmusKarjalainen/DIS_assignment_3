import mongoose, { Schema } from 'mongoose';

const GenreSchema = new Schema({
  genre: String,
})

const Genre = mongoose.model('Genre', GenreSchema);
module.exports = Genre;