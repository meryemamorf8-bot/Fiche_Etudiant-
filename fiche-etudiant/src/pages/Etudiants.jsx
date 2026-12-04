import { useState, useContext } from "react";
import "./Etudiants.css";
import StudentForm from "../components/StudentForm.jsx";
import StudentCard from "../components/StudentCard.jsx";
import { StudentContext } from "../context/StudentContext";

function Etudiants() {
  const [recherche, setRecherche] = useState("");
  const { etudiants, setEtudiants } = useContext(StudentContext);

  function ajouterEtudiant(nouvelEtudiant) {
    const etudiantAvecId = {
      ...nouvelEtudiant,
      id: Date.now(),
    };
    setEtudiants((anciens) => [...anciens, etudiantAvecId]);
  }

  function supprimerEtudiant(id) {
    setEtudiants((anciens) => anciens.filter((e) => e.id !== id));
  }

  function modifierEtudiant(id) {
    const nouveauPrenom = prompt("Nouveau prénom :");

    if (nouveauPrenom === null || nouveauPrenom.trim() === "") {
      return;
    }

    setEtudiants((anciens) =>
      anciens.map((e) =>
        e.id === id ? { ...e, prenom: nouveauPrenom.trim() } : e
      )
    );
  }

  const etudiantsFiltres = etudiants.filter((e) =>
    e.filiere.toLowerCase().includes(recherche.toLowerCase())
  );

  return (
    <div className="container">
      <StudentForm onAjouterEtudiant={ajouterEtudiant} />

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
            onModifier={modifierEtudiant}
            onSupprimer={supprimerEtudiant}
          />
        ))}
      </main>
    </div>
  );
}

export default Etudiants;