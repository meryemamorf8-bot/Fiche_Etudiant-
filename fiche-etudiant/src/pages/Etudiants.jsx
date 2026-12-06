import { useState, useContext } from "react";
import "./Etudiants.css";
import StudentForm from "../components/StudentForm.jsx";
import StudentCard from "../components/StudentCard.jsx";
import { StudentContext } from "../context/StudentContext";

function Etudiants() {
  const [recherche, setRecherche] = useState("");
  const [etudiantAModifier, setEtudiantAModifier] = useState(null);
  const [afficherFormulaire, setAfficherFormulaire] = useState(false);

  const {
    etudiants,
    loading,
    error,
    ajouterEtudiant,
    modifierEtudiant,
    supprimerEtudiant,
  } = useContext(StudentContext);

  // Fermer le formulaire
  function fermerFormulaire() {
    setAfficherFormulaire(false);
    setEtudiantAModifier(null);
  }

  // Ajouter
  async function handleAjouter(nouvelEtudiant) {
    try {
      await ajouterEtudiant({
        image: "https://i.pravatar.cc/150?img=12", // image par défaut
        ...nouvelEtudiant,
      });
      fermerFormulaire();
    } catch (err) {
      console.error(err.message);
    }
  }

  // Sélectionner un étudiant à modifier (ouvre le formulaire pré-rempli)
  function preparerModification(etudiant) {
    setEtudiantAModifier(etudiant);
    setAfficherFormulaire(true);
  }

  // Enregistrer la modification
  async function handleModifier(etudiantModifie) {
    try {
      await modifierEtudiant(etudiantAModifier.id, {
        ...etudiantAModifier,
        ...etudiantModifie,
      });
      fermerFormulaire();
    } catch (err) {
      console.error(err.message);
    }
  }

  // Supprimer
  async function handleSupprimer(id) {
    try {
      await supprimerEtudiant(id);
    } catch (err) {
      console.error(err.message);
    }
  }

  // Gérer le chargement
  if (loading) {
    return <p>Chargement des étudiants...</p>;
  }

  // Gérer les erreurs : page bloquée seulement si rien n'a pu être chargé
  if (error && etudiants.length === 0) {
    return <p>Erreur : {error}</p>;
  }

  const etudiantsFiltres = etudiants.filter((e) =>
    (e.filiere || "").toLowerCase().includes(recherche.toLowerCase())
  );

  return (
    <div className="container">
      {/* Erreur d'une opération (ajout, modification, suppression) */}
      {error && <p className="erreur">Erreur : {error}</p>}

      <div className="actions">
        <button
          className="btn-toggle"
          onClick={() => {
            if (afficherFormulaire) {
              fermerFormulaire();
            } else {
              setAfficherFormulaire(true);
            }
          }}
        >
          {afficherFormulaire ? "×" : "Ajouter un étudiant"}
        </button>
      </div>

      {afficherFormulaire && (
        <StudentForm
          key={etudiantAModifier ? etudiantAModifier.id : "nouveau"}
          onAjouterEtudiant={handleAjouter}
          etudiantAModifier={etudiantAModifier}
          onModifierEtudiant={handleModifier}
        />
      )}

      <div className="actions">
        <input
          className="recherche"
          type="text"
          value={recherche}
          placeholder="Rechercher par filière..."
          onChange={(e) => setRecherche(e.target.value)}
        />
      </div>

      <main className="liste">
        {etudiantsFiltres.map((etudiant) => (
          <StudentCard
            key={etudiant.id}
            etudiant={etudiant}
            onModifier={preparerModification}
            onSupprimer={handleSupprimer}
          />
        ))}
      </main>
    </div>
  );
}

export default Etudiants;