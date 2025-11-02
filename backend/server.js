const express = require('express');
const bodyParser = require('body-parser');
const cookieParser = require('cookie-parser');
const cors = require('cors');

const app = express();
const PORT = 5000; // Our backend will run on port 5000

// --- Middleware Setup ---

// 1. CORS: Allows our React app to talk to this server.
//    credentials: true is VITAL for sending/receiving cookies.
app.use(cors({
  origin: ['http://localhost:3000', 'http://localhost:3001', 'http://localhost:3002'],
  credentials: true
}));

// 2. Body Parser: Lets us read the JSON `username` and `password` from React.
app.use(bodyParser.json());

// 3. Cookie Parser: Lets us set and read cookies from the request.
app.use(cookieParser());

// --- "Fake" User Database ---
// These are the "real" credentials. The user isn't supposed to know them.
const USER_DB = {
  username: "thanos",
  password: "TheMadTitan123"
};

// --- API Routes ---

/**
 * STAGE 1: THE POWER STONE
 * The login endpoint for the Nova Corps Vault.
 * Players must solve riddles to get username and password, then encode password in binary.
 */
app.post('/api/stage1/login', (req, res) => {
  const { username, password } = req.body;

  console.log(`[Stage 1] Login attempt: user='${username}', pass='${password}'`);

  const correctUsername = "thanos";
  const correctPasswordText = "novacorp";
  const correctPasswordBinary = "01101110011011110111011001100001011000110110111101110010011100000000101000001010";
  const correctPasswordBinaryWithSpaces = "01101110 01101111 01110110 01100001 01100011 01101111 01110010 01110000";
  const stoneValue = "xandar_breached";

  // Check if username is correct
  if (username.toLowerCase() !== correctUsername) {
    console.log('[Stage 1] FAILURE: Invalid username.');
    return res.status(401).json({ 
      success: false, 
      message: 'Authentication Failed. The vault remains sealed.' 
    });
  }

  // Username is correct, now check password
  // First check if they entered the text password (novacorp)
  if (password.toLowerCase() === correctPasswordText) {
    console.log('[Stage 1] HINT: Password is correct but needs binary encoding.');
    return res.status(401).json({ 
      success: false, 
      needsBinary: true,
      message: "Text as Password? Heh. We don't read that.\nEvery letter must speak the language of 0 and 1,\nmarching in silent rows until the vault yields."
    });
  }

  // Check if they entered the binary password (with or without spaces)
  const normalizedPassword = password.replace(/\s+/g, '');
  const normalizedCorrect = correctPasswordBinary.replace(/\s+/g, '');
  
  if (normalizedPassword === normalizedCorrect || password === correctPasswordBinaryWithSpaces) {
    // SUCCESS!
    console.log('[Stage 1] SUCCESS: Binary password accepted!');
    return res.json({ 
      success: true, 
      message: "Access Granted. The vault unlocks.",
      stoneValue: stoneValue
    });
  }

  // Wrong password
  console.log('[Stage 1] FAILURE: Invalid password.');
  return res.status(401).json({ 
    success: false, 
    message: 'Authentication Failed. Invalid password.' 
  });
});


// --- Start Server ---
app.listen(PORT, () => {
  console.log(`🟢 Marvel Challenge Backend running on http://localhost:${PORT}`);
});
