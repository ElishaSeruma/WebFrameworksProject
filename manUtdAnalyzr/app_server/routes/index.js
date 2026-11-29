const express = require('express');
const passport = require('passport');
const router = express.Router();
const ctrlUsers = require('../controllers/users'); 
const ctrlPlayers = require('../controllers/players');
const ctrlOthers = require('../controllers/others');


router.get('/',ctrlUsers.login);
router.get('/register', ctrlUsers.register);
router.post('/register', ctrlUsers.doRegister);
router.get('/login',ctrlUsers.login);
router.post('/login',
    passport.authenticate('local', { failureRedirect: '/login', failureFlash: true }),
    (req, res) => {
        res.redirect('/stats');
    }
);
router.get('/logout', ctrlUsers.logout);
router.get('/stats',ctrlPlayers.squadStats);
router.get('/stats/:playerid', ctrlPlayers.playerInfo);
router.get('/about', ctrlOthers.about);
router.get('/data', ctrlOthers.data);
module.exports = router;



