import PropTypes from "prop-types";

function Profil({ utilisateur, taille }) {
  return (
    <div>
      <h3>{utilisateur.nom}</h3>
      <img src={utilisateur.photo} width={taille} alt={utilisateur.nom} />
    </div>
  );
}

Profil.propTypes = {
  utilisateur: PropTypes.shape({
    nom: PropTypes.string.isRequired,
    photo: PropTypes.string.isRequired,
  }).isRequired,
  taille: PropTypes.number,
};

Profil.defaultProps = {
  taille: 120,
};

export default Profil;