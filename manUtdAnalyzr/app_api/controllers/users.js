const mongoose = require('mongoose');
const User = mongoose.model('User');

const usersRegister = async function (req, res) {
  try {
    const user = new User({
      firstName: req.body.firstName,
      lastName: req.body.lastName,
      age: req.body.age,
      favouritePlayer: req.body.favouritePlayer,
      username: req.body.username
    });
    // passport-local-mongoose saves a hash and salt instead of the password
    const newUser = await User.register(user, req.body.password);
    // only send back safe fields, never the hash or salt
    res.status(201).json({
      _id: newUser._id,
      firstName: newUser.firstName,
      lastName: newUser.lastName,
      age: newUser.age,
      favouritePlayer: newUser.favouritePlayer,
      username: newUser.username
    });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

const usersLogin = async function (req, res) {
  try {
    // passport-local-mongoose checks the password against the stored hash
    const { user, error } = await User.authenticate()(req.body.username, req.body.password);

    if (!user) {
      return res.status(401).json({ message: error.message });
    }

    // only send back safe fields, never the hash or salt
    res.status(200).json({
      _id: user._id,
      firstName: user.firstName,
      lastName: user.lastName,
      age: user.age,
      favouritePlayer: user.favouritePlayer,
      username: user.username
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

module.exports = {
  usersRegister,
  usersLogin
};
