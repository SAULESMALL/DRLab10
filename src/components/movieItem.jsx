// Import the Card component from React Bootstrap for styling
import Card from 'react-bootstrap/Card';

// Import Link from React Router to allow navigation without reloading the page
import { Link } from 'react-router-dom';

// Functional component to display a single movie item
const MovieItem = (props) => {
    return (
        <div>
            {/* Bootstrap card to display movie information */}
            <Card className="text-center">

                <Card.Body>
                    {/* Display movie title */}
                    <Card.Title>{props.mymovie.title}</Card.Title>

                    {/* Display movie poster image */}
                    <img src={props.mymovie.poster} alt="Movie Poster" />
                </Card.Body>

                {/* Display movie release year */}
                <Card.Footer className="text-muted">
                    {props.mymovie.year}
                </Card.Footer>

                {/* Link navigates to the Edit page for this movie using _id */}
                <Link
                    className='btn btn-primary'
                    to={"/edit/" + props.mymovie._id}
                >
                    Edit
                </Link>

            </Card>
        </div>
    );
}

// Export component for use in other parts of the application
export default MovieItem;
