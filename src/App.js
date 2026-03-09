import HelloWorld from "./HelloWorld";
import Greeting from "./Greeting";
import Profil from "./Profil";
import Voiture from "./Voiture";
import ListeCourses from "./ListeCourses";

function App() {

  const utilisateur = {
    nom: "Malak Haddou",
    photo: "/user.png"
  };

  const fruits = ["Pomme", "Banane", "Orange"];
  const legumes = ["Carotte", "Tomate", "Pomme de terre"];
  const Boissons = ["Eau", "Jus", "Lait"];
  return (
    <div>

      <HelloWorld />

      <Greeting prenom="Malak" />

      <Profil utilisateur={utilisateur} taille={150} />

      <h2>Voitures</h2>

      <Voiture marque="Toyota" modele="Corolla" couleur="Blanche" />
      <Voiture marque="BMW" modele="X5" couleur="Noire" />
      <Voiture marque="Audi" modele="A4" couleur="Rouge" />

      <h2>Liste des fruits</h2>
      <ListeCourses elements={fruits} />

      <h2>Liste des légumes</h2>
      <ListeCourses elements={legumes} />

      <h2>Liste des boissons</h2>
      <ListeCourses elements={Boissons} />

    </div>
  );
}

export default App;