import React, { useState } from "react";
import "./MovieForm.css";
import { supabase } from "../utils/supabase";

export default function MovieForm({ allMovies, setGenre }) {
  const [selectedGenre, setSelectedGenre] = useState("");
  const uniqueGenres = [...new Set(allMovies.map((movie) => movie.genre))];

  const [title, setTitle] = useState("");
  const [genre, setgenre] = useState("");
  const [year, setYear] = useState("");
  const [details, setDetails] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();

    if (!title || !genre || !year || !details) {
      alert("Please fill in all fields.")
      return
    }

    await supabase.from("movies").insert({
      title,
      genre,
      year: Number(year),
      details,
    });
    clearForm()
  }

  function clearForm() {
    setTitle("")
    setgenre("")
    setYear("")
    setDetails("")
  }

  const handleChange = (e) => {
    e.preventDefault();
    setSelectedGenre(e.target.value);
    setGenre(e.target.value);
    console.log("Movies data:", movies);
  };

  return (
    <div className="movie-form">
      <form onSubmit={handleSubmit}>
        <label>
          <p>Title:</p>
          <input
            type="text"
            placeholder="Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
        </label>
        <label>
          <p>Genre:</p>
          <input
            type="text"
            placeholder="Genre"
            value={genre}
            onChange={(e) => setgenre(e.target.value)}
          />
        </label>
        <label>
          <p>Year:</p>
          <input
            type="number"
            placeholder="Year"
            value={year}
            onChange={(e) => setYear(e.target.value)}
          />
        </label>
        <label>
          <p>Details:</p>
          <input
            type="text"
            placeholder="Details"
            value={details}
            onChange={(e) => setDetails(e.target.value)}
          />
        </label>
        <button>Add Movie</button>
      </form>
      <div>
        <p>Filter by genre:</p>
        <select value={selectedGenre} onChange={handleChange}>
          <option value="">All</option>
          {uniqueGenres.map((genre) => {
            return (
              <option value={genre} key={genre}>
                {genre}
              </option>
            );
          })}
        </select>
      </div>
    </div>
  );
}
