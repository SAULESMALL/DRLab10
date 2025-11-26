// Import the Card component from React Bootstrap for styling
import Card from 'react-bootstrap/Card';

// Import Link from React Router for page navigation without full reloads
import { Link } from 'react-router-dom';

// Import Axios to allow sending HTTP DELETE requests to the backend API
import axios from "axios";

// Import the Bootstrap Button component for Edit/Delete buttons
import Button from 'react-bootstrap/Button';

// Define the MovieItem functional component and receive all props passed from Movies.jsx
const MovieItem = (props) => {

    // Check if props.mymovie is undefined (this prevents React from crashing)
    if (!props.mymovie) {
        return <div>Loading...</div>;  // Display loading message until movie data arrives
    }

    // Define function to handle deleting a movie when the Delete button is pressed
    const handleDelete = (e) => {
        e.preventDefault();  // Prevent page from refreshing when clicking the button

        // Send DELETE request to backend API with movie ID
        axios.delete("http://localhost:3000/api/movie/" + props.mymovie._id)
            .then(() => {  // Run this when DELETE request is successful

                // Call the Reload function passed from Read.jsx to refresh the movie list
                if (props.Reload) {
                    props.Reload();
                }

                // Show confirmation popup to notify user that delete was successful
                alert("Movie deleted successfully!");
            })
            .catch((error) => {  // Run this if the DELETE request fails
                console.error("Error deleting movie:", error);  // Log error message
                alert("Error deleting movie.");  // Show popup message if something went wrong
            });
    };

    // Return the JSX that displays this movie's card layout
    return (
        <div>
            {/* Card layout container for displaying the movie */}
            <Card className="text-center">

                {/* Card body containing title and poster image */}
                <Card.Body>

                    {/* Display the movie's title */}
                    <Card.Title>{props.mymovie.title}</Card.Title>

                    {/* Display the movie's poster image */}
                    <img 
                        src={props.mymovie.poster}        // Poster image URL
                        alt="Movie Poster"                // Alt text
                        style={{ maxWidth: "200px" }}     // Optional styling
                    />
                </Card.Body>

                {/* Card footer displaying the release year */}
                <Card.Footer className="text-muted">
                    {props.mymovie.year}  {/* Show movie release year */}
                </Card.Footer>

                {/* Edit button that navigates to /edit/:id using the movie's MongoDB _id */}
                <Link 
                    className='btn btn-primary'            // Bootstrap button styling
                    to={"/edit/" + props.mymovie._id}      // Edit route with movie ID
                >
                    Edit
                </Link>

                {/* Delete button that triggers handleDelete() when clicked */}
                <Button 
                    variant="danger"       // Red Bootstrap button style
                    onClick={handleDelete} // Call delete handler when clicked
                >
                    Delete
                </Button>

            </Card>
        </div>
    );
}

// Export this component so Movies.jsx can import and use it
export default MovieItem;
