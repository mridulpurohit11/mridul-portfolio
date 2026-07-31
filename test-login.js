require('dotenv').config();
const bcrypt = require('bcryptjs');

const typedPassword = process.argv[2]; // yeh terminal se aayega

console.log("ADMIN_EMAIL from .env:", process.env.ADMIN_EMAIL);
console.log("ADMIN_PASSWORD_HASH from .env:", process.env.ADMIN_PASSWORD_HASH);
console.log("Password you're testing:", typedPassword);

const isMatch = bcrypt.compareSync(typedPassword, process.env.ADMIN_PASSWORD_HASH);
console.log("Does password match?", isMatch);