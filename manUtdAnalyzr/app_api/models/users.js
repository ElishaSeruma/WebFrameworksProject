const mongoose = require('mongoose');
// version 9 (needed for Mongoose 9) exports the plugin as .default
const passportLocalMongoose = require('passport-local-mongoose').default;

const userSchema = new mongoose.Schema({
    firstName: {
        type: String,
        required: true
    },
    lastName: {
        type: String,
        required: true
    },
    age: Number,
    favouritePlayer: String,
    username: {
        type: String,
        required: true,
        unique: true
    },
    password: {
        type: String
    }
});

// passport-local-mongoose stores a hash and salt instead of the plain password
userSchema.plugin(passportLocalMongoose);

mongoose.model('User', userSchema);
