// Tommy Yang
// Assignment 8 - Custom Modules

const getFortune = require('./fortunes') // calling the fortunes.js module I created.
const generateFortune = getFortune // creating a variable to get the generated fortune.
console.log(generateFortune()) // logs the generated fortune from the getFortune variable.