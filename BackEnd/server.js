// Import the Express framework used to create the web server
import express from 'express';

// Import the CORS library to allow communication between frontend and backend
import cors from 'cors';

// Import body-parser to read JSON and form data sent in requests
import bodyParser from 'body-parser';

// Import Mongoose to connect and interact with MongoDB
import mongoose from 'mongoose';

// Create an instance of the Express application
const app = express();

// Set the port number the backend server will listen on
const port = 3000;


// Enable CORS middleware so the React app can access this backend
app.use(cors());

// Add custom headers to allow all origins, methods, and headers in requests
app.use(function (req, res, next) {
  res.header("Access-Control-Allow-Origin", "*");              // Allow any website to access
  res.header("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS");  // Allowed request methods
  res.header("Access-Control-Allow-Headers", "Origin, X-Requested-With, Content-Type, Accept"); // Allowed headers
  next(); // Move to the next middleware function
});


// Configure body-parser to handle URL-encoded form data
app.use(bodyParser.urlencoded({ extended: true }));

// Configure body-parser to handle JSON request bodies
app.use(bodyParser.json());


// Connect Mongoose to the MongoDB Atlas database using the connection string
mongoose.connect(
  'mongodb+srv://admin:admin@cluster1.tzalbhg.mongodb.net/?appName=Cluster1'
);

// Create a schema describing what each movie document will contain
const movieSchema = new mongoose.Schema({
  title: String,  // Movie title
  year: String,   // Release year
  poster: String  // Poster image URL
});

// Create a Mongoose model based on the schema to interact with the "Movie" collection
const movieModel = mongoose.model('Movie', movieSchema);

// Create a simple route to test if the server is running
app.get('/', (req, res) => {
  res.send('Hello World'); // Send a test response
});


// Handle GET request to retrieve ALL movies from the database
app.get('/api/movies', async (req, res) => {
  try {
    const movies = await movieModel.find({});    // Find all movie documents in MongoDB
    res.json({ myArray: movies });               // Send movies inside a 'myArray' property
  } catch (error) {
    console.error("Error getting movies:", error); // Log any errors
    res.status(500).json({ message: "Server error fetching movies" }); // Send error response
  }
});


// Handle POST request to create and save a NEW movie
app.post('/api/movies', async (req, res) => {
  try {
    const { title, year, poster } = req.body;         // Extract movie data from request body

    const newMovie = new movieModel({ title, year, poster }); // Create a new movie object
    await newMovie.save();                               // Save new movie to MongoDB

    console.log('Movie saved:', newMovie);               // Log the saved movie

    res.status(201).json({                                // Send success response
      message: 'Movie created successfully',
      movie: newMovie
    });
  } catch (error) {
    console.error("Error creating movie:", error);         // Log errors
    res.status(500).json({ message: "Server error creating movie" }); // Send error response
  }
});


// Handle DELETE request to remove a movie using its MongoDB ID
app.delete('/api/movie/:id', async (req, res) => {
  console.log('Deleting movie with ID:', req.params.id);    // Log which movie is being deleted

  try {
    const movie = await movieModel.findByIdAndDelete(req.params.id); // Delete the movie by ID

    if (!movie) {                                           // If no movie was found with that ID
      return res.status(404).json({ message: "Movie not found" }); // Send not found response
    }

    res.status(200).json({                                  // Send success response
      message: "Movie deleted successfully",
      movie: movie
    });
  } catch (error) {
    console.error("Error deleting movie:", error);          // Log deletion error
    res.status(500).json({ message: "Server error deleting movie" }); // Error response
  }
});


// Handle GET request to retrieve ONE movie by its ID
app.get('/api/movie/:id', async (req, res) => {
  try {
    const movie = await movieModel.findById(req.params.id);   // Find movie by ID

    if (!movie) {                                             // If no movie found
      return res.status(404).json({ message: "Movie not found" }); // Send not found message
    }

    res.json(movie);                                          // Send movie back to the client
  } catch (error) {
    console.error("Error fetching movie:", error);            // Log errors
    res.status(500).json({ message: "Server error fetching movie" }); // Error response
  }
});


// Handle PUT request to update an existing movie by ID
app.put('/api/movie/:id', async (req, res) => {
  try {
    const movie = await movieModel.findByIdAndUpdate(        // Find and update movie
      req.params.id,                                         // Movie ID
      req.body,                                              // Updated fields
      { new: true }                                          // Return updated movie instead of old one
    );

    if (!movie) {                                            // If movie wasn't found
      return res.status(404).json({ message: "Movie not found" }); // Send not found response
    }

    res.json(movie);                                         // Send updated movie back to the client
  } catch (error) {
    console.error("Error updating movie:", error);           // Log errors
    res.status(500).json({ message: "Server error updating movie" }); // Error response
  }
});


// Start the server and listen for incoming requests on the chosen port
app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`); // Log server start message
});
