const fortunes = require('./fortunes.json') // calling the fortunes.json that has our array of forutunes

const getFortune = () => {
    const randomFortune = Math.floor(Math.random() * fortunes.length); // generates the random fortune/index from the array. 
    return fortunes[randomFortune]; // returns the random fortune.
}

// 

module.exports = getFortune // exports this module to use in app.js