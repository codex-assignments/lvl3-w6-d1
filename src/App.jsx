import { useEffect, useState } from "react";
import { supabase } from "./utils/supabase";

import "./App.css";
import MovieTable from "./components/MovieTable";
import Pagination from "./components/Pagination";
import MovieForm from "./components/MovieForm";
import AuthForm from "./components/AuthForm";

function App() {
  const [allMovies, setAllMovies] = useState([]);
  const [movies, setMovies] = useState([]);
  const [page, setPage] = useState(0);
  const [numberOfPages, setNumberOfPages] = useState(0);
  const [loading, setLoading] = useState(false);
  const [pageSize, setPageSize] = useState(10);
  const [genre, setGenre] = useState("");
  const [currentUser, setCurrentUser] = useState(null);

  useEffect(() => {
    async function getMovies() {
      setLoading(true);
      const from = page * pageSize;
      const to = from + pageSize - 1;

      let query = supabase
        .from("movies")
        .select("*", { count: "exact" })
        .range(from, to);

      // conditional databse query filter, if user selects genre, change database query to only grab movies where genre column matches selected genre exactly
      if (genre) {
        query = query.eq("genre", genre);
      }

      // count will return also the number of rows, argument passed in select with {count:"exact"}
      const { data, count } = await query;
      setNumberOfPages(Math.ceil(count / pageSize) - 1);
      setMovies(data);

      setLoading(false);
    }
    getMovies();
  }, [page, pageSize, genre]);

  useEffect(() => {
    async function getAllMovies() {
      const { data } = await supabase.from("movies").select("*");
      if (data) setAllMovies(data);
    }
    getAllMovies();
  }, []);

  return (
    <>
      <div className="app">
        <h1>Movie List</h1>
        <AuthForm currentUser={currentUser} setCurrentUser={setCurrentUser} />

        {currentUser && (
          <>
            <MovieForm setGenre={setGenre} allMovies={allMovies} />
            <MovieTable movies={movies} loading={loading} pageSize={pageSize} />
            <Pagination
              setPage={setPage}
              page={page}
              numberOfPages={numberOfPages}
              setPageSize={setPageSize}
            />
          </>
        )}
      </div>
    </>
  );
}

export default App;
