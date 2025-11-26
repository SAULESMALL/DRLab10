import MovieItem from './movieItem';

// Component that loops through all movies and renders MovieItem for each
const Movies = (props) => {
    return props.myMovies.map((movie) => {
        return (
            <MovieItem
                mymovie={movie}
                key={movie._id}           // Use Mongo _id as unique key
                Reload={props.ReloadData} // Pass reload so delete works
            />
        );
    });
}

export default Movies;
