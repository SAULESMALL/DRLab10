// Import the Express framework
import express from 'express';
const app = express();
const port = 3000;

// Enable CORS so the frontend (React) can communicate with this backend
import cors from 'cors';
app.use(cors());

// Configure additional CORS headers to allow all HTTP methods and custom headers
app.use(function (req, res, next) {
  res.header("Access-Control-Allow-Origin", "*");
  res.header("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS");
  res.header("Access-Control-Allow-Headers", "Origin, X-Requested-With, Content-Type, Accept");
  next();
});

// Middleware for reading incoming request bodies
import bodyParser from 'body-parser';
app.use(bodyParser.urlencoded({ extended: true })); // Support URL-encoded bodies
app.use(bodyParser.json()); // Support JSON bodies

// Import Mongoose and connect to MongoDB Atlas
import mongoose from 'mongoose';

// Connect to your MongoDB Atlas cluster
mongoose.connect('mongodb+srv://admin:admin@cluster1.tzalbhg.mongodb.net/?appName=Cluster1');

// Define the structure (schema) for a movie document
const movieSchema = new mongoose.Schema({
  title: String,
  year: String,
  poster: String
});

// Create a model to interact with the 'movies' collection
const movieModel = mongoose.model('Movie', movieSchema);

// ========== ROUTES ==========

// Root route for testing server connection
app.get('/', (req, res) => {
  res.send('Hello World');
});

// GET — Retrieve all movies from the database
app.get('/api/movies', async (req, res) => {
  // Query the database for all movie documents
  const movies = await movieModel.find({});
  
  // Send the movies back as JSON in a 'myArray' property
  res.json({ myArray: movies });
});

// POST — Add a new movie to the database
app.post('/api/movies', async (req, res) => {
  // Extract movie data from the request body
  const { title, year, poster } = req.body;

  // Create a new movie instance and save it to MongoDB
  const newMovie = new movieModel({ title, year, poster });
  await newMovie.save();

  console.log('Movie saved:', newMovie);

  // Send success response back to the client
  res.status(201).json({ 
    message: 'Movie created successfully', 
    movie: newMovie 
  });
});

// GET — Retrieve a single movie by ID
app.get('/api/movie/:id', async (req, res) => {
  // Find the movie by its unique MongoDB ID
  let movie = await movieModel.findById({ _id: req.params.id });
  res.send(movie);
});

// PUT — Update an existing movie by ID
app.put('/api/movie/:id', async (req, res) => {
  // Update movie data and return the updated movie ('new: true')
  let movie = await movieModel.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );
  
  res.json(movie);
});

// Start the server and listen on the specified port
app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});
