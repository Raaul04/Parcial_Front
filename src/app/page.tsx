'use client'

import { useState } from "react";


const Home=() => {

  const [search, setSearch] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);




  return (
    <div className="container">
      
      <h1>Search</h1>

      <div className="search-row">
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Buscar..."
        />

        <button>
          click
        </button>
      </div>

      {/* {loading && <p>Loading...</p>} */}
      {error && <p>Error: {error}</p>}
    </div>
  );
}


export default Home