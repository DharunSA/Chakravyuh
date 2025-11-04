const express = require('express');
const bodyParser = require('body-parser');
const cookieParser = require('cookie-parser');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// --- Middleware Setup ---

// 1. CORS: Allows our React app to talk to this server.
//    credentials: true is VITAL for sending/receiving cookies.
const allowedOrigins = [
  'http://localhost:3000',
  'http://localhost:3001',
  'http://localhost:3002',
  process.env.FRONTEND_URL
].filter(Boolean);

app.use(cors({
  origin: function (origin, callback) {
    // Allow requests with no origin (like mobile apps or curl requests)
    if (!origin) return callback(null, true);
    
    if (allowedOrigins.indexOf(origin) !== -1) {
      callback(null, true);
    } else {
      callback(new Error('Not allowed by CORS'));
    }
  },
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
  const correctPasswordBinary = "01101110 01101111 01110110 01100001 01100011 01101111 01110010 01110000";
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
  
  if (normalizedPassword === normalizedCorrect) {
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

/**
 * STAGE 4: THE SOUL STONE
 * The Vormir Altar sacrifice endpoint.
 * Players must provide companion_name (Gamora) and sacrifice_key (soul for a soul).
 */
app.post('/api/stage4/sacrifice', (req, res) => {
  const { companion_name, sacrifice_key } = req.body;

  console.log(`[Stage 4] Sacrifice attempt: companion='${companion_name}', key='${sacrifice_key}'`);

  const correctCompanion = "gamora";
  const correctKey = "soul_for_a_soul"; // Double Base64 encoded
  const stoneValue = "vormir_sacrifice";

  // Check if both values are provided
  if (!companion_name || !sacrifice_key) {
    console.log('[Stage 4] FAILURE: Missing required fields.');
    return res.status(400).json({ 
      success: false, 
      message: 'The Altar demands both a name and a key. Your offering is incomplete.' 
    });
  }

  // Normalize inputs (case-insensitive, trim whitespace)
  const normalizedCompanion = companion_name.toLowerCase().trim();
  const normalizedKey = sacrifice_key.toLowerCase().trim();

  // Check if companion name is correct
  if (normalizedCompanion !== correctCompanion) {
    console.log('[Stage 4] FAILURE: Wrong companion name.');
    return res.status(400).json({ 
      success: false, 
      message: 'The Altar does not recognize this name. The stone remains hidden.' 
    });
  }

  // Check if sacrifice key is correct
  if (normalizedKey !== correctKey) {
    console.log('[Stage 4] FAILURE: Wrong sacrifice key.');
    return res.status(400).json({ 
      success: false, 
      message: 'This is not the law of Vormir. The Altar rejects your offering.' 
    });
  }

  // SUCCESS!
  console.log('[Stage 4] SUCCESS: The sacrifice is accepted!');
  return res.json({ 
    success: true, 
    message: 'The stone is yours. But at what cost?',
    stoneValue: stoneValue
  });
});

// --- STAGE 5: TIME STONE ---
app.post('/api/stage5/time', (req, res) => {
  const { time_key } = req.body;

  console.log(`[Stage 5] Time Stone attempt: key='${time_key}'`);

  const correctKey = "strange_bargain"; // The key from git history
  const stoneValue = "strange_bargain";

  // Check if key is provided
  if (!time_key) {
    console.log('[Stage 5] FAILURE: Missing time key.');
    return res.status(400).json({ 
      success: false, 
      message: 'The Eye of Agamotto remains closed. You must provide a key.' 
    });
  }

  // Normalize input
  const normalizedKey = time_key.toLowerCase().trim();

  // Check if key is correct
  if (normalizedKey !== correctKey) {
    console.log('[Stage 5] FAILURE: Wrong time key.');
    return res.status(400).json({ 
      success: false, 
      message: 'The timeline rejects your key. You have not found the correct moment in time.' 
    });
  }

  // SUCCESS!
  console.log('[Stage 5] SUCCESS: Time Stone acquired!');
  return res.json({ 
    success: true, 
    message: 'The Eye of Agamotto opens. You have mastered the flow of time.',
    stoneValue: stoneValue
  });
});

// --- STAGE 6: MIND STONE (Final Assembly) ---
app.post('/api/stage6/assemble', (req, res) => {
  const { power_stone, space_stone, reality_stone, time_stone, soul_stone, mind_stone } = req.body;

  console.log('[Stage 6] Gauntlet Assembly attempt:', req.body);

  // Correct values from previous stages
  const correctValues = {
    power_stone: "xandar_breached",
    space_stone: "tesseract_taken",
    reality_stone: "knowhere_illusion",
    time_stone: "strange_bargain",
    soul_stone: "vormir_sacrifice",
    mind_stone: "the_gauntlet_is_complete"
  };

  const stoneValue = "gauntlet_complete";

  // Validate all stones are provided
  if (!power_stone || !space_stone || !reality_stone || !time_stone || !soul_stone || !mind_stone) {
    console.log('[Stage 6] FAILURE: Missing stone values.');
    return res.status(400).json({ 
      success: false, 
      message: 'All six Infinity Stones must be provided to complete the Gauntlet.' 
    });
  }

  // Normalize inputs
  const normalizedInputs = {
    power_stone: power_stone.toLowerCase().trim(),
    space_stone: space_stone.toLowerCase().trim(),
    reality_stone: reality_stone.toLowerCase().trim(),
    time_stone: time_stone.toLowerCase().trim(),
    soul_stone: soul_stone.toLowerCase().trim(),
    mind_stone: mind_stone.toLowerCase().trim()
  };

  // Check which stones are correct
  const validStones = {
    power_stone: normalizedInputs.power_stone === correctValues.power_stone,
    space_stone: normalizedInputs.space_stone === correctValues.space_stone,
    reality_stone: normalizedInputs.reality_stone === correctValues.reality_stone,
    time_stone: normalizedInputs.time_stone === correctValues.time_stone,
    soul_stone: normalizedInputs.soul_stone === correctValues.soul_stone,
    mind_stone: normalizedInputs.mind_stone === correctValues.mind_stone
  };

  // Check if all stones are correct
  const allCorrect = Object.values(validStones).every(value => value === true);

  if (!allCorrect) {
    console.log('[Stage 6] FAILURE: Incorrect stone values.', validStones);
    return res.status(400).json({ 
      success: false, 
      message: 'The Gauntlet rejects your assembly. One or more stone values are incorrect.',
      validStones: validStones
    });
  }

  // SUCCESS!
  console.log('[Stage 6] SUCCESS: Infinity Gauntlet assembled!');
  return res.json({ 
    success: true, 
    message: 'The Infinity Gauntlet is complete! All six stones are assembled.',
    stoneValue: stoneValue,
    validStones: validStones
  });
});


// --- Start Server ---
app.listen(PORT, () => {
  console.log(`🟢 Marvel Challenge Backend running on http://localhost:${PORT}`);
});
