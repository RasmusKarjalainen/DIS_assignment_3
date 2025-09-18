import mongoose, { Schema } from 'mongoose';

const UserSchema = new Schema({
  userName: String,
  firstName: String,
  lastName: String,
  email: String,
  password: String, // crypted
  userType: String, // admin / regular
})

const User = mongoose.model('User', UserSchema);
module.exports = User;