import React, { Component } from 'react';

class Bienvenue extends Component {
  render() {
    return (
      <div className="bg-dark text-white p-5 rounded mb-3">
        <h1 className="display-4">Bienvenue au Magasin des Voitures</h1>
        <p className="lead">
          "Découvrez notre collection exceptionnelle de voitures. 
          Qualité, fiabilité et service sont nos priorités."
        </p>
        <hr className="my-4" />
        <p>
          Explorez nos véhicules et trouvez celui qui vous convient le mieux.
        </p>
      </div>
    );
  }
}

export default Bienvenue;
