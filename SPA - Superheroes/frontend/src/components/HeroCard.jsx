import React from "react";

import { Link } from "react-router-dom";

function HeroCard({ hero }) {

  return (
    <div className="card">

      <img
        src={hero.images[0]}
        alt={hero.name}
      />

      <h2>{hero.name}</h2>

      <h4>{hero.realName}</h4>

      <p>

        {
          hero.bio.substring(0, 100)
        }...

      </p>

      <Link to={`/hero/${hero._id}`}>
        Ver detalle
      </Link>

    </div>
  );
}

export default HeroCard;