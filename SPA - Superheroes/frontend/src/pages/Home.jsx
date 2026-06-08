import React from "react";

import { useEffect, useState } from "react";

import api from "../services/api";

import HeroCard from "../components/HeroCard";

function Home() {

  const [heroes, setHeroes] = useState([]);

  const [filter, setFilter] = useState("");

  useEffect(() => {
    getHeroes();
  }, []);

  const getHeroes = async () => {

    try {

      const res = await api.get("/heroes");

      setHeroes(res.data);

    } catch (error) {

      console.log(error);
    }
  };

  const filteredHeroes = heroes.filter(hero =>
    hero.name.toLowerCase().includes(
      filter.toLowerCase()
    )
  );

  return (
    <div>

      <input
        type="text"
        placeholder="Buscar héroe..."
        value={filter}
        onChange={(e) =>
          setFilter(e.target.value)
        }
      />

      <div className="grid">

        {
          filteredHeroes.map(hero => (

            <HeroCard
              key={hero._id}
              hero={hero}
            />

          ))
        }

      </div>

    </div>
  );
}

export default Home;