import React from "react";

import { useEffect, useState } from "react";

import { useParams } from "react-router-dom";

import api from "../services/api";

function Detail() {

  const { id } = useParams();

  const [hero, setHero] = useState(null);

  useEffect(() => {
    getHero();
  }, []);

  const getHero = async () => {

    try {

      const res = await api.get(
        `/heroes/${id}`
      );

      setHero(res.data);

    } catch (error) {

      console.log(error);
    }
  };

  if (!hero) {

    return <h2>Cargando...</h2>;
  }

  return (
    <div className="detail-container">

      <h1>{hero.name}</h1>

      {
        hero.realName &&
        <h2>{hero.realName}</h2>
      }

      <img
        className="house-logo"
        src={
          hero.house === "Marvel"
            ? "/marvel.png"
            : "/dc.png"
        }
        alt={hero.house}
      />

      <div className="carousel">

        {
          hero.images.map((img, index) => (

            <img
              key={index}
              src={img}
              alt={hero.name}
              className="carousel-image"
            />

          ))
        }

      </div>

      <div className="hero-info">

        <p>
          <strong>Año:</strong>
          {" "}
          {hero.year}
        </p>

        <p>
          <strong>Casa:</strong>
          {" "}
          {hero.house}
        </p>

        <p>
          <strong>Biografía:</strong>
          {" "}
          {hero.bio}
        </p>

        {
          hero.equipment &&

          <p>
            <strong>Equipamiento:</strong>
            {" "}
            {hero.equipment}
          </p>
        }

      </div>

    </div>
  );
}

export default Detail;