import React, { Fragment, useState } from "react";
import "./MovieTable.css";

export default function MovieTable({ movies, loading, pageSize }) {
  const [expandableMovieDetails, setExpandableMovieDetails] = useState({});
  const expandDetails = (id) => {
    const selectedMovie = movies.find((movie) => movie.id === id);
    if (expandableMovieDetails.id === id) {
      setExpandableMovieDetails({});
    } else {
      setExpandableMovieDetails(selectedMovie);
    }
  };

  return (
    <>
      <table className="movie-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Title</th>
            <th>Genre</th>
            <th>Year</th>
          </tr>
        </thead>
        <tbody>
          {loading
            ? Array.from({ pageSize }).map((_, i) => (
                <tr key={i} className="loading-row">
                  <td colSpan={4}>Loading...</td>
                </tr>
              ))
            : movies.map((movie) => {
                return (
                    <Fragment key={movie.id}>
                  <tr className="clickable-row"
                    onClick={() => expandDetails(movie.id)}
                    
                    >
                    <td>{movie.id}</td>
                    <td>{movie.title}</td>
                    <td>{movie.genre}</td>
                    <td>{movie.year}</td>
                    </tr>
                    {
                        expandableMovieDetails.id === movie.id && (<tr className="details-row">
                                <td colSpan={4}>{movie.details}</td>
                        </tr>
                )
                }
                </Fragment>
                );
              })}
        </tbody>
      </table>
    </>
  );
}
