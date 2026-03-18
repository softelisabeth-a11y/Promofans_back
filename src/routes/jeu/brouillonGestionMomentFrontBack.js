// Code back-end pour la recuperation des heures (debut et fin de jeu)

const express = require("express");
const bodyParser = require("body-parser");
const app = express();
const port = 3000;
const moment = require("moment");

app.use(bodyParser.json());

// Route pour le lancement du jeu
app.post("/api/launch-game", async (req, res) => {
  try {
    // Génère la date de début (date actuelle) et la date de fin (1 mois plus tard)
    const startDate = moment().format("DD/MM/YYYY");
    const endDate = moment().format("DD/MM/YYYY").add(1, "months");

    // Stockez ces informations dans votre base de données ou un autre système de stockage
    // ...

    console.log("Date de début :", startDate);
    console.log("Date de fin :", endDate);

    res.json({ message: "Jeu lancé avec succès", startDate, endDate });
  } catch (error) {
    console.error("Erreur lors du lancement du jeu", error);
    res.status(500).json({ message: "Erreur lors du lancement du jeu", error });
  }
});

app.listen(port, () => {
  console.log(`Serveur en cours d'exécution sur le port ${port}`);
});


//Code front-end pour le decompte 

import React, { useEffect, useState } from 'react';
import moment from 'moment';

function CountdownTimer() {
  const [countdown, setCountdown] = useState('');
  const [gameStarted, setGameStarted] = useState(false);

  useEffect(() => {
    // Obtenez la date de début et de fin du jeu depuis le backend
    fetch('/api/launch-game')
      .then((response) => response.json())
      .then((data) => {
        const { startDate, endDate } = data;
        const startMoment = moment(startDate, 'DD/MM/YYYY');
        const endMoment = moment(endDate, 'DD/MM/YYYY');

        // Vérifiez si le jeu a commencé
        if (moment().isSameOrAfter(startMoment) && moment().isSameOrBefore(endMoment)) {
          setGameStarted(true);
        }

        // Mettez à jour le compte à rebours toutes les secondes
        const interval = setInterval(() => {
          if (gameStarted) {
            const now = moment();
            const duration = moment.duration(endMoment.diff(now));

            const days = duration.days();
            const hours = duration.hours();
            const minutes = duration.minutes();
            const seconds = duration.seconds();

            const countdownText = `${days}j ${hours}h ${minutes}m ${seconds}s`;
            setCountdown(countdownText);

            if (now.isSameOrAfter(endMoment)) {
              clearInterval(interval);
              setCountdown('Jeu terminé');
            }
          }
        }, 1000);

        return () => clearInterval(interval);
      })
      .catch((error) => {
        console.error('Erreur lors de la récupération des dates', error);
      });
  }, []);

  return (
    <div>
      {gameStarted ? (
        <div>
          <h2>Compte à rebours du jeu</h2>
          <div>{countdown}</div>
        </div>
      ) : (
        <div>
          <h2>Le jeu n'a pas encore commencé</h2>
        </div>
      )}
    </div>
  );
}

export default CountdownTimer;
