// Import React hooks for state and lifecycle
import { useEffect, useState } from "react";

// Import Axios for HTTP requests
import axios from 'axios';

// Import the Movies component to render the list
import Movies from "./movies";

const Read = () => {

    // Store the movie list retrieved from the server
    const [myMovies, setMovies] = useState([]);

    // Function to reload movie data (used after deletion)
    const Reload = () => {
        console.log("Reloading movie data...");

        axios.get('http://localhost:3000/api/movies')
            .then((response) => {
                console.log("Server data:", response.data);

                // IMPORTANT — your backend returns { myArray: [...] }
                setMovies(response.data.myArray);
            })
            .catch((error) => {
                console.log(error);
            });
    };

    // Load the movies when the page first loads
    useEffect(() => {
        Reload();
    }, []);

    return (
        <div>
            <h1>Hello from Read component</h1>

            {/* Pass movies AND reload function to Movies */}
            <Movies myMovies={myMovies} ReloadData={Reload} />
        </div>
    );
}

export default Read;
