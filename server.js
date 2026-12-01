require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const path = require('path');
const getAnswer = require("./gemini");
const { getPublicBranches, evaluateAndBuildRoadmap } = require("./roadmapData");

const app = express();

// Middleware
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ limit: '10mb', extended: true }));
app.use(cors());
app.use(express.static(path.join(__dirname, 'public')));

// Configuration
const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/edubridge';
const JWT_SECRET = process.env.JWT_SECRET || 'EDUBRIDGE_SECURE_TOKEN_SYSTEM_2026';

// Database Connectivity
mongoose.connect(MONGO_URI, { serverSelectionTimeoutMS: 5000 })
  .then(() => console.log('Connected to Centralized MongoDB Instance'))
  .catch(err => console.error('MongoDB database connection error:', err));

async function ensureDbReady(req, res, next) {
  if (mongoose.connection.readyState === 1) {
    return next();
  }
  if (mongoose.connection.readyState === 2) {
    try {
      await mongoose.connection.asPromise();
      if (mongoose.connection.readyState === 1) {
        return next();
      }
    } catch (e) {
      // fall through to 503
    }
  }
  return res.status(503).json({
    message: 'Database is not connected on server. Please check MONGO_URI in server environment.'
  });
}

// Database Schemas
const UserSchema = new mongoose.Schema({
  name: { type: String, trim: true },
  email: { type: String, required: true, unique: true, lowercase: true, trim: true },
  password: { type: String, required: true },
  selectedCourses: {
    after10th: { type: String, default: null },
    higherStudies: { type: String, default: null }
  }
});
const User = mongoose.model('User', UserSchema);

const TestScoreSchema = new mongoose.Schema({
  email: { type: String, required: true, lowercase: true, trim: true },
  subject: { type: String, required: true },
  score: { type: Number, required: true },
  totalQuestions: { type: Number, required: true },
  timestamp: { type: Date, default: Date.now }
});
const TestScore = mongoose.model('TestScore', TestScoreSchema);

const RoadmapSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, unique: true },
  branch: { type: String, required: true },
  branchName: { type: String, required: true },
  subjectScores: { type: mongoose.Schema.Types.Mixed, required: true },
  strongSubjects: [{ type: String }],
  weakSubjects: [{ type: String }],
  weeks: [
    {
      weekNumber: Number,
      title: String,
      focusSubject: String,
      priority: String,
      topics: [
        {
          id: String,
          subject: String,
          title: String,
          completed: { type: Boolean, default: false }
        }
      ]
    }
  ],
  updatedAt: { type: Date, default: Date.now }
});
const Roadmap = mongoose.model('Roadmap', RoadmapSchema);

function formatRoadmapResponse(roadmapDoc) {
  if (!roadmapDoc) return null;
  const weeks = roadmapDoc.weeks || [];
  let totalTopics = 0;
  let completedTopics = 0;
  weeks.forEach((week) => {
    (week.topics || []).forEach((topic) => {
      totalTopics += 1;
      if (topic.completed) completedTopics += 1;
    });
  });
  const progressPercent = totalTopics ? Math.round((completedTopics / totalTopics) * 100) : 0;

  return {
    branch: roadmapDoc.branch,
    branchName: roadmapDoc.branchName,
    subjectScores: roadmapDoc.subjectScores || {},
    strongSubjects: roadmapDoc.strongSubjects || [],
    weakSubjects: roadmapDoc.weakSubjects || [],
    weeks,
    progress: {
      completedTopics,
      totalTopics,
      progressPercent
    },
    updatedAt: roadmapDoc.updatedAt
  };
}

const ALLOWED_COURSES = {
  after10th: new Set(['Intermediate', 'Polytechnic']),
  higherStudies: new Set(['B.Tech', 'MBBS', 'B Pharmacy'])
};

function formatUserResponse(user) {
  const email = user.email;
  const fallbackName = email.split('@')[0];
  return {
    id: user._id,
    name: user.name && user.name.trim() ? user.name.trim() : fallbackName,
    email,
    selectedCourses: {
      after10th: user.selectedCourses?.after10th || null,
      higherStudies: user.selectedCourses?.higherStudies || null
    }
  };
}

function escapeRegex(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

async function authenticateToken(req, res, next) {
  try {
    const authHeader = req.headers.authorization || '';
    const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7).trim() : null;
    if (!token) {
      return res.status(401).json({ message: 'Authentication required. Please log in.' });
    }

    const decoded = jwt.verify(token, JWT_SECRET);
    const user = await User.findById(decoded.userId).select('-password');
    if (!user) {
      return res.status(401).json({ message: 'Session invalid. Please log in again.' });
    }

    req.user = user;
    next();
  } catch (error) {
    return res.status(401).json({ message: 'Session expired or invalid. Please log in again.' });
  }
}

// --- AUTHENTICATION ENDPOINTS ---

// Signup API
app.post('/api/signup', ensureDbReady, async (req, res) => {
  try {
    const rawName = typeof req.body.name === 'string' ? req.body.name.trim() : '';
    const rawEmail = typeof req.body.email === 'string' ? req.body.email.trim().toLowerCase() : '';
    const password = typeof req.body.password === 'string' ? req.body.password : '';

    if (!rawEmail || !password) {
      return res.status(400).json({ message: 'Email and password are required.' });
    }

    const userExists = await User.findOne({ email: rawEmail });
    if (userExists) {
      return res.status(409).json({ message: 'Account already registered with this email.' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const user = new User({
      name: rawName || rawEmail.split('@')[0],
      email: rawEmail,
      password: hashedPassword,
      selectedCourses: { after10th: null, higherStudies: null }
    });
    await user.save();

    res.status(201).json({ message: 'User registered successfully.' });
  } catch (error) {
    console.error('Signup error:', error);
    if (error.code === 11000) {
      return res.status(409).json({ message: 'Account already registered with this email.' });
    }
    res.status(500).json({ message: 'Server-side registration failure.' });
  }
});

// Login API
app.post('/api/login', ensureDbReady, async (req, res) => {
  try {
    const rawEmail = typeof req.body.email === 'string' ? req.body.email.trim().toLowerCase() : '';
    const password = typeof req.body.password === 'string' ? req.body.password : '';

    if (!rawEmail || !password) {
      return res.status(400).json({ message: 'Email and password are required.' });
    }

    const user = await User.findOne({ email: rawEmail });
    if (!user) return res.status(401).json({ message: 'Invalid credentials entered.' });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(401).json({ message: 'Invalid credentials entered.' });

    const token = jwt.sign({ userId: user._id, email: user.email }, JWT_SECRET, { expiresIn: '12h' });
    const profile = formatUserResponse(user);
    res.status(200).json({
      message: 'Authentication successful',
      token,
      email: profile.email,
      name: profile.name,
      user: profile
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ message: 'Server login error.' });
  }
});

// Authenticated User Profile API
app.get('/api/me', authenticateToken, (req, res) => {
  res.status(200).json({ user: formatUserResponse(req.user) });
});

// Save User Course Selection API
app.put('/api/profile/course', authenticateToken, async (req, res) => {
  try {
    const { section, course } = req.body;
    if (!section || !Object.prototype.hasOwnProperty.call(ALLOWED_COURSES, section)) {
      return res.status(400).json({ message: 'Invalid course section.' });
    }

    if (course !== null && course !== '' && !ALLOWED_COURSES[section].has(course)) {
      return res.status(400).json({ message: 'Invalid course selection for this section.' });
    }

    const normalizedCourse = course === '' ? null : course;
    const updateField = `selectedCourses.${section}`;

    const updatedUser = await User.findByIdAndUpdate(
      req.user._id,
      { $set: { [updateField]: normalizedCourse } },
      { new: true }
    ).select('-password');

    if (!updatedUser) {
      return res.status(404).json({ message: 'User account not found.' });
    }

    res.status(200).json({
      message: 'Course selection saved.',
      user: formatUserResponse(updatedUser)
    });
  } catch (error) {
    console.error('Course selection update error:', error);
    res.status(500).json({ message: 'Failed to save course selection.' });
  }
});

// Logout API (stateless JWT acknowledgment)
app.post('/api/logout', (req, res) => {
  res.status(200).json({ message: 'Logged out successfully.' });
});

// --- PERFORMANCE STORAGE ENDPOINTS ---

// Save Score API
app.post('/api/scores', async (req, res) => {
  try {
    const { email, subject, score, totalQuestions } = req.body;
    const normalizedEmail = typeof email === 'string' ? email.trim().toLowerCase() : '';
    if (!normalizedEmail || !subject) {
      return res.status(400).json({ message: 'Email and subject are required.' });
    }
    const newScore = new TestScore({ email: normalizedEmail, subject, score, totalQuestions });
    await newScore.save();
    res.status(201).json({ message: 'Performance records committed successfully.' });
  } catch (error) {
    console.error('Save score error:', error);
    res.status(500).json({ message: 'Failed to record tracking score.' });
  }
});

// Fetch Profile Scores API
app.get('/api/scores/:email', async (req, res) => {
  try {
    const emailParam = String(req.params.email || '').trim();
    const scores = await TestScore.find({
      email: { $regex: new RegExp(`^${escapeRegex(emailParam)}$`, 'i') }
    }).sort({ timestamp: -1 });
    res.status(200).json(scores);
  } catch (error) {
    console.error('Fetch scores error:', error);
    res.status(500).json({ message: 'Error retrieving metrics records.' });
  }
});

// --- PERSONALIZED LEARNING ROADMAP ENDPOINTS ---

app.get('/api/roadmap/branches', (req, res) => {
  res.status(200).json({ branches: getPublicBranches() });
});

app.get('/api/roadmap', authenticateToken, async (req, res) => {
  try {
    const roadmap = await Roadmap.findOne({ userId: req.user._id });
    res.status(200).json({ roadmap: formatRoadmapResponse(roadmap) });
  } catch (error) {
    console.error('Fetch roadmap error:', error);
    res.status(500).json({ message: 'Failed to load learning roadmap.' });
  }
});

app.post('/api/roadmap/submit-quiz', authenticateToken, async (req, res) => {
  try {
    const { branch, answers } = req.body;
    const generated = evaluateAndBuildRoadmap(branch, answers);

    const saved = await Roadmap.findOneAndUpdate(
      { userId: req.user._id },
      {
        $set: {
          userId: req.user._id,
          branch: generated.branch,
          branchName: generated.branchName,
          subjectScores: generated.subjectScores,
          strongSubjects: generated.strongSubjects,
          weakSubjects: generated.weakSubjects,
          weeks: generated.weeks,
          updatedAt: new Date()
        }
      },
      { upsert: true, new: true }
    );

    res.status(200).json({
      message: 'Diagnostic quiz evaluated and learning roadmap generated.',
      roadmap: formatRoadmapResponse(saved)
    });
  } catch (error) {
    console.error('Submit roadmap quiz error:', error);
    if (error.message === 'Invalid engineering branch selected.') {
      return res.status(400).json({ message: error.message });
    }
    res.status(500).json({ message: 'Failed to generate learning roadmap.' });
  }
});

app.patch('/api/roadmap/topic', authenticateToken, async (req, res) => {
  try {
    const { topicId, completed } = req.body;
    if (!topicId || typeof completed !== 'boolean') {
      return res.status(400).json({ message: 'Valid topicId and completed flag are required.' });
    }

    const roadmap = await Roadmap.findOne({ userId: req.user._id });
    if (!roadmap) {
      return res.status(404).json({ message: 'Learning roadmap not found.' });
    }

    let found = false;
    for (const week of roadmap.weeks) {
      for (const topic of week.topics) {
        if (topic.id === topicId) {
          topic.completed = completed;
          found = true;
          break;
        }
      }
      if (found) break;
    }

    if (!found) {
      return res.status(404).json({ message: 'Topic not found in roadmap.' });
    }

    roadmap.updatedAt = new Date();
    await roadmap.save();

    res.status(200).json({
      message: 'Topic progress updated.',
      roadmap: formatRoadmapResponse(roadmap)
    });
  } catch (error) {
    console.error('Update roadmap topic error:', error);
    res.status(500).json({ message: 'Failed to update topic progress.' });
  }
});

app.delete('/api/roadmap', authenticateToken, async (req, res) => {
  try {
    await Roadmap.deleteOne({ userId: req.user._id });
    res.status(200).json({ message: 'Roadmap reset successfully.' });
  } catch (error) {
    console.error('Reset roadmap error:', error);
    res.status(500).json({ message: 'Failed to reset roadmap.' });
  }
});

// Base Route Fallback redirects users straight to loading splash
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'web.html'));
});

app.post("/api/doubt", async (req, res) => {
    try {
        const { question, image } = req.body;
        console.log("Question:", question, image ? "[Image Attached]" : "[No Image]");

        const answer = await getAnswer(question, image);

        console.log("Answer:", answer);

        res.json({ answer });
    } catch (error) {
    console.error(error);

    if (error.status === 503 || error.status === 429) {
        return res.json({
            answer: "⚠️ The AI service is busy right now. Please try again in a few minutes."
        });
    }

    res.json({
        answer: "Something went wrong. Please try again."
    });
}});
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`EDUBRIDGE Server initialized on port ${PORT}`));