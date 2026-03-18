-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Hôte : 127.0.0.1
-- Généré le : lun. 16 mars 2026 à 15:29
-- Version du serveur : 10.4.32-MariaDB
-- Version de PHP : 8.2.12

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Base de données : `promofans`
--

-- --------------------------------------------------------

--
-- Structure de la table `accedermenus`
--

CREATE TABLE `accedermenus` (
  `id_acceder` int(11) NOT NULL,
  `createdAt` datetime NOT NULL,
  `updatedAt` datetime NOT NULL,
  `id_admin` int(11) DEFAULT NULL,
  `id_menu` int(11) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Déchargement des données de la table `accedermenus`
--

INSERT INTO `accedermenus` (`id_acceder`, `createdAt`, `updatedAt`, `id_admin`, `id_menu`) VALUES
(5, '2026-02-21 11:41:12', '2026-02-21 11:41:12', 1, 2),
(6, '2026-02-21 11:41:12', '2026-02-21 11:41:12', 1, 3),
(7, '2026-02-21 11:41:12', '2026-02-21 11:41:12', 1, 4),
(8, '2026-02-21 11:41:12', '2026-02-21 11:41:12', 1, 1);

-- --------------------------------------------------------

--
-- Structure de la table `admins`
--

CREATE TABLE `admins` (
  `id_admin` int(11) NOT NULL,
  `img` varchar(255) NOT NULL,
  `email` varchar(255) NOT NULL,
  `password` varchar(255) NOT NULL,
  `tel` int(11) NOT NULL,
  `etat_cpt` tinyint(1) NOT NULL,
  `id_user` int(11) NOT NULL,
  `type_admin` varchar(255) NOT NULL,
  `createdAt` datetime NOT NULL,
  `updatedAt` datetime NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Déchargement des données de la table `admins`
--

INSERT INTO `admins` (`id_admin`, `img`, `email`, `password`, `tel`, `etat_cpt`, `id_user`, `type_admin`, `createdAt`, `updatedAt`) VALUES
(1, '1696107733517-112485757.png', 'admin@gmail.com', 'admin', 66425062, 1, 1, 'super', '2026-02-21 10:48:33', '2026-02-21 10:48:33');

-- --------------------------------------------------------

--
-- Structure de la table `gagnerjeus`
--

CREATE TABLE `gagnerjeus` (
  `id_gagner_jeu` int(11) NOT NULL,
  `averti` tinyint(1) NOT NULL,
  `createdAt` datetime NOT NULL,
  `updatedAt` datetime NOT NULL,
  `id_user` int(11) DEFAULT NULL,
  `id_jeu` int(11) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Structure de la table `historiquetransferts`
--

CREATE TABLE `historiquetransferts` (
  `id_hrq` int(11) NOT NULL,
  `montant` int(11) NOT NULL,
  `etat` int(11) NOT NULL,
  `dat` varchar(255) NOT NULL,
  `receveur` int(11) NOT NULL,
  `createdAt` datetime NOT NULL,
  `updatedAt` datetime NOT NULL,
  `id_user` int(11) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Structure de la table `jeumois`
--

CREATE TABLE `jeumois` (
  `id_jeu` int(11) NOT NULL,
  `img` varchar(255) NOT NULL,
  `titre` varchar(255) NOT NULL,
  `desc_jeu` varchar(255) NOT NULL,
  `gain` float NOT NULL,
  `date_deb` datetime DEFAULT NULL,
  `date_fin` datetime DEFAULT NULL,
  `statut` tinyint(1) DEFAULT NULL,
  `etat_jeu` tinyint(1) DEFAULT NULL,
  `nbre_gagnant` int(11) NOT NULL,
  `id_tp_tirage` int(11) NOT NULL,
  `createdAt` datetime NOT NULL,
  `updatedAt` datetime NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Structure de la table `menus`
--

CREATE TABLE `menus` (
  `id_menu` int(11) NOT NULL,
  `lib` varchar(255) NOT NULL,
  `lien` varchar(255) NOT NULL,
  `createdAt` datetime NOT NULL,
  `updatedAt` datetime NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Déchargement des données de la table `menus`
--

INSERT INTO `menus` (`id_menu`, `lib`, `lien`, `createdAt`, `updatedAt`) VALUES
(1, 'Compte', 'compte', '2026-02-21 10:48:33', '2026-02-21 10:48:33'),
(2, 'Promotion', 'promotion', '2026-02-21 10:48:33', '2026-02-21 10:48:33'),
(3, 'Accès', 'acces', '2026-02-21 10:48:33', '2026-02-21 10:48:33'),
(4, 'Jeu mensuel', 'jeuMois', '2026-02-21 10:48:33', '2026-02-21 10:48:33');

-- --------------------------------------------------------

--
-- Structure de la table `notifications`
--

CREATE TABLE `notifications` (
  `id_notif` int(11) NOT NULL,
  `type` varchar(255) NOT NULL,
  `is_active` tinyint(1) NOT NULL,
  `createdAt` datetime NOT NULL,
  `updatedAt` datetime NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Structure de la table `participerpromos`
--

CREATE TABLE `participerpromos` (
  `id_part_promo` int(11) NOT NULL,
  `statut` tinyint(1) NOT NULL,
  `createdAt` datetime NOT NULL,
  `updatedAt` datetime NOT NULL,
  `id_user` int(11) DEFAULT NULL,
  `id_promo` int(11) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Structure de la table `pays`
--

CREATE TABLE `pays` (
  `id_py` int(11) NOT NULL,
  `lib` varchar(255) NOT NULL,
  `createdAt` datetime NOT NULL,
  `updatedAt` datetime NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Déchargement des données de la table `pays`
--

INSERT INTO `pays` (`id_py`, `lib`, `createdAt`, `updatedAt`) VALUES
(1, 'Martinique', '2026-02-21 10:48:33', '2026-02-21 10:48:33');

-- --------------------------------------------------------

--
-- Structure de la table `promotions`
--

CREATE TABLE `promotions` (
  `id_promo` int(11) NOT NULL,
  `img` varchar(255) NOT NULL,
  `titre` varchar(255) NOT NULL,
  `desc_promo` varchar(255) NOT NULL,
  `prix` float NOT NULL,
  `pp` float NOT NULL,
  `limit` float NOT NULL,
  `gain` float NOT NULL,
  `adresse` varchar(255) NOT NULL,
  `date_deb` datetime DEFAULT NULL,
  `date_fin` datetime DEFAULT NULL,
  `statut` tinyint(1) NOT NULL,
  `etat_promo` tinyint(1) NOT NULL,
  `nbre_gagnant` int(11) NOT NULL,
  `createdAt` datetime NOT NULL,
  `updatedAt` datetime NOT NULL,
  `id_user` int(11) DEFAULT NULL,
  `id_tp_promo` int(11) DEFAULT NULL,
  `id_tp_tirage` int(11) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Déchargement des données de la table `promotions`
--

INSERT INTO `promotions` (`id_promo`, `img`, `titre`, `desc_promo`, `prix`, `pp`, `limit`, `gain`, `adresse`, `date_deb`, `date_fin`, `statut`, `etat_promo`, `nbre_gagnant`, `createdAt`, `updatedAt`, `id_user`, `id_tp_promo`, `id_tp_tirage`) VALUES
(1, '1771671640445-672211525.png', 'Pack ramadan', 'Des fruits et autres', 250000, 23000, 23, 1, 'Calavi', '2026-02-21 10:02:09', '2026-02-22 10:02:09', 0, 1, 1, '2026-02-21 11:00:40', '2026-02-21 11:02:09', 1, 2, 1),
(2, '1771671724288-289050480.png', 'Formation en BD', 'Accès aux developpeurs', 50000, 35000, 10, 1, 'Cotonou', NULL, NULL, 0, 0, 1, '2026-02-21 11:02:04', '2026-02-21 11:02:04', 1, 1, 1);

-- --------------------------------------------------------

--
-- Structure de la table `typecomptes`
--

CREATE TABLE `typecomptes` (
  `id_typC` int(11) NOT NULL,
  `lib` varchar(255) NOT NULL,
  `createdAt` datetime NOT NULL,
  `updatedAt` datetime NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Déchargement des données de la table `typecomptes`
--

INSERT INTO `typecomptes` (`id_typC`, `lib`, `createdAt`, `updatedAt`) VALUES
(1, 'Professionnel', '2026-02-21 10:48:33', '2026-02-21 10:48:33'),
(2, 'Particulier', '2026-02-21 10:48:33', '2026-02-21 10:48:33');

-- --------------------------------------------------------

--
-- Structure de la table `typepromotions`
--

CREATE TABLE `typepromotions` (
  `id_tp_promo` int(11) NOT NULL,
  `lib_tp_promo` varchar(255) NOT NULL,
  `createdAt` datetime NOT NULL,
  `updatedAt` datetime NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Déchargement des données de la table `typepromotions`
--

INSERT INTO `typepromotions` (`id_tp_promo`, `lib_tp_promo`, `createdAt`, `updatedAt`) VALUES
(1, 'Hebdomadaire ', '2026-02-21 10:48:33', '2026-02-21 10:48:33'),
(2, 'Journalière ', '2026-02-21 10:48:33', '2026-02-21 10:48:33');

-- --------------------------------------------------------

--
-- Structure de la table `typetirages`
--

CREATE TABLE `typetirages` (
  `id_tp_tirage` int(11) NOT NULL,
  `lib_tp_tirage` varchar(255) NOT NULL,
  `createdAt` datetime NOT NULL,
  `updatedAt` datetime NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Déchargement des données de la table `typetirages`
--

INSERT INTO `typetirages` (`id_tp_tirage`, `lib_tp_tirage`, `createdAt`, `updatedAt`) VALUES
(1, 'Sur la plateforme', '2026-02-21 10:48:33', '2026-02-21 10:48:33'),
(2, 'Évènementiel ', '2026-02-21 10:48:33', '2026-02-21 10:48:33');

-- --------------------------------------------------------

--
-- Structure de la table `users`
--

CREATE TABLE `users` (
  `id_user` int(11) NOT NULL,
  `code` varchar(255) NOT NULL,
  `pseudo` varchar(255) NOT NULL,
  `img` varchar(255) DEFAULT NULL,
  `email` varchar(255) NOT NULL,
  `pwd` varchar(255) NOT NULL,
  `tel` varchar(255) NOT NULL,
  `adresse` varchar(255) NOT NULL,
  `solde` float NOT NULL,
  `solde_euro` float NOT NULL,
  `is_gagant_promo` tinyint(1) NOT NULL,
  `is_gagant_jeu` tinyint(1) NOT NULL,
  `new` tinyint(1) NOT NULL,
  `etat_cpt` tinyint(1) NOT NULL,
  `createdAt` datetime NOT NULL,
  `updatedAt` datetime NOT NULL,
  `id_py` int(11) DEFAULT NULL,
  `id_typC` int(11) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Déchargement des données de la table `users`
--

INSERT INTO `users` (`id_user`, `code`, `pseudo`, `img`, `email`, `pwd`, `tel`, `adresse`, `solde`, `solde_euro`, `is_gagant_promo`, `is_gagant_jeu`, `new`, `etat_cpt`, `createdAt`, `updatedAt`, `id_py`, `id_typC`) VALUES
(1, 'AS123', 'AdminPromo', '1696107733517-112485757.png', 'admin@gmail.com', 'admin', '0166320444', 'France', 0, 0, 0, 0, 0, 1, '2026-02-21 11:49:25', '2026-02-21 11:49:25', 1, 1);

--
-- Index pour les tables déchargées
--

--
-- Index pour la table `accedermenus`
--
ALTER TABLE `accedermenus`
  ADD PRIMARY KEY (`id_acceder`),
  ADD UNIQUE KEY `AccederMenus_id_menu_id_admin_unique` (`id_admin`,`id_menu`),
  ADD KEY `id_menu` (`id_menu`);

--
-- Index pour la table `admins`
--
ALTER TABLE `admins`
  ADD PRIMARY KEY (`id_admin`);

--
-- Index pour la table `gagnerjeus`
--
ALTER TABLE `gagnerjeus`
  ADD PRIMARY KEY (`id_gagner_jeu`),
  ADD UNIQUE KEY `GagnerJeus_id_jeu_id_user_unique` (`id_user`,`id_jeu`),
  ADD KEY `id_jeu` (`id_jeu`);

--
-- Index pour la table `historiquetransferts`
--
ALTER TABLE `historiquetransferts`
  ADD PRIMARY KEY (`id_hrq`),
  ADD KEY `id_user` (`id_user`);

--
-- Index pour la table `jeumois`
--
ALTER TABLE `jeumois`
  ADD PRIMARY KEY (`id_jeu`),
  ADD KEY `id_tp_tirage` (`id_tp_tirage`);

--
-- Index pour la table `menus`
--
ALTER TABLE `menus`
  ADD PRIMARY KEY (`id_menu`),
  ADD UNIQUE KEY `Menus_lib_unique` (`lib`),
  ADD UNIQUE KEY `Menus_lien_unique` (`lien`);

--
-- Index pour la table `notifications`
--
ALTER TABLE `notifications`
  ADD PRIMARY KEY (`id_notif`);

--
-- Index pour la table `participerpromos`
--
ALTER TABLE `participerpromos`
  ADD PRIMARY KEY (`id_part_promo`),
  ADD UNIQUE KEY `ParticiperPromos_id_promo_id_user_unique` (`id_user`,`id_promo`),
  ADD KEY `id_promo` (`id_promo`);

--
-- Index pour la table `pays`
--
ALTER TABLE `pays`
  ADD PRIMARY KEY (`id_py`),
  ADD UNIQUE KEY `Pays_lib_unique` (`lib`);

--
-- Index pour la table `promotions`
--
ALTER TABLE `promotions`
  ADD PRIMARY KEY (`id_promo`),
  ADD KEY `id_user` (`id_user`),
  ADD KEY `id_tp_promo` (`id_tp_promo`),
  ADD KEY `id_tp_tirage` (`id_tp_tirage`);

--
-- Index pour la table `typecomptes`
--
ALTER TABLE `typecomptes`
  ADD PRIMARY KEY (`id_typC`),
  ADD UNIQUE KEY `TypeComptes_lib_unique` (`lib`);

--
-- Index pour la table `typepromotions`
--
ALTER TABLE `typepromotions`
  ADD PRIMARY KEY (`id_tp_promo`),
  ADD UNIQUE KEY `TypePromotions_lib_tp_promo_unique` (`lib_tp_promo`);

--
-- Index pour la table `typetirages`
--
ALTER TABLE `typetirages`
  ADD PRIMARY KEY (`id_tp_tirage`),
  ADD UNIQUE KEY `TypeTirages_lib_tp_tirage_unique` (`lib_tp_tirage`);

--
-- Index pour la table `users`
--
ALTER TABLE `users`
  ADD PRIMARY KEY (`id_user`),
  ADD UNIQUE KEY `Users_email_unique` (`email`),
  ADD KEY `id_py` (`id_py`),
  ADD KEY `id_typC` (`id_typC`);

--
-- AUTO_INCREMENT pour les tables déchargées
--

--
-- AUTO_INCREMENT pour la table `accedermenus`
--
ALTER TABLE `accedermenus`
  MODIFY `id_acceder` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=9;

--
-- AUTO_INCREMENT pour la table `admins`
--
ALTER TABLE `admins`
  MODIFY `id_admin` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- AUTO_INCREMENT pour la table `gagnerjeus`
--
ALTER TABLE `gagnerjeus`
  MODIFY `id_gagner_jeu` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT pour la table `historiquetransferts`
--
ALTER TABLE `historiquetransferts`
  MODIFY `id_hrq` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT pour la table `jeumois`
--
ALTER TABLE `jeumois`
  MODIFY `id_jeu` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT pour la table `menus`
--
ALTER TABLE `menus`
  MODIFY `id_menu` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=5;

--
-- AUTO_INCREMENT pour la table `notifications`
--
ALTER TABLE `notifications`
  MODIFY `id_notif` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT pour la table `participerpromos`
--
ALTER TABLE `participerpromos`
  MODIFY `id_part_promo` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT pour la table `pays`
--
ALTER TABLE `pays`
  MODIFY `id_py` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- AUTO_INCREMENT pour la table `promotions`
--
ALTER TABLE `promotions`
  MODIFY `id_promo` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=3;

--
-- AUTO_INCREMENT pour la table `typecomptes`
--
ALTER TABLE `typecomptes`
  MODIFY `id_typC` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=3;

--
-- AUTO_INCREMENT pour la table `typepromotions`
--
ALTER TABLE `typepromotions`
  MODIFY `id_tp_promo` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=3;

--
-- AUTO_INCREMENT pour la table `typetirages`
--
ALTER TABLE `typetirages`
  MODIFY `id_tp_tirage` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=3;

--
-- AUTO_INCREMENT pour la table `users`
--
ALTER TABLE `users`
  MODIFY `id_user` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- Contraintes pour les tables déchargées
--

--
-- Contraintes pour la table `accedermenus`
--
ALTER TABLE `accedermenus`
  ADD CONSTRAINT `accedermenus_ibfk_1` FOREIGN KEY (`id_admin`) REFERENCES `admins` (`id_admin`) ON DELETE CASCADE ON UPDATE CASCADE,
  ADD CONSTRAINT `accedermenus_ibfk_2` FOREIGN KEY (`id_menu`) REFERENCES `menus` (`id_menu`) ON DELETE CASCADE ON UPDATE CASCADE;

--
-- Contraintes pour la table `gagnerjeus`
--
ALTER TABLE `gagnerjeus`
  ADD CONSTRAINT `gagnerjeus_ibfk_1` FOREIGN KEY (`id_user`) REFERENCES `users` (`id_user`) ON DELETE CASCADE ON UPDATE CASCADE,
  ADD CONSTRAINT `gagnerjeus_ibfk_2` FOREIGN KEY (`id_jeu`) REFERENCES `jeumois` (`id_jeu`) ON DELETE CASCADE ON UPDATE CASCADE;

--
-- Contraintes pour la table `historiquetransferts`
--
ALTER TABLE `historiquetransferts`
  ADD CONSTRAINT `historiquetransferts_ibfk_1` FOREIGN KEY (`id_user`) REFERENCES `users` (`id_user`) ON DELETE SET NULL ON UPDATE CASCADE;

--
-- Contraintes pour la table `jeumois`
--
ALTER TABLE `jeumois`
  ADD CONSTRAINT `jeumois_ibfk_1` FOREIGN KEY (`id_tp_tirage`) REFERENCES `typetirages` (`id_tp_tirage`) ON DELETE CASCADE ON UPDATE CASCADE;

--
-- Contraintes pour la table `participerpromos`
--
ALTER TABLE `participerpromos`
  ADD CONSTRAINT `participerpromos_ibfk_1` FOREIGN KEY (`id_user`) REFERENCES `users` (`id_user`) ON DELETE CASCADE ON UPDATE CASCADE,
  ADD CONSTRAINT `participerpromos_ibfk_2` FOREIGN KEY (`id_promo`) REFERENCES `promotions` (`id_promo`) ON DELETE CASCADE ON UPDATE CASCADE;

--
-- Contraintes pour la table `promotions`
--
ALTER TABLE `promotions`
  ADD CONSTRAINT `promotions_ibfk_1` FOREIGN KEY (`id_user`) REFERENCES `users` (`id_user`) ON DELETE SET NULL ON UPDATE CASCADE,
  ADD CONSTRAINT `promotions_ibfk_2` FOREIGN KEY (`id_tp_promo`) REFERENCES `typepromotions` (`id_tp_promo`) ON DELETE SET NULL ON UPDATE CASCADE,
  ADD CONSTRAINT `promotions_ibfk_3` FOREIGN KEY (`id_tp_tirage`) REFERENCES `typetirages` (`id_tp_tirage`) ON DELETE SET NULL ON UPDATE CASCADE;

--
-- Contraintes pour la table `users`
--
ALTER TABLE `users`
  ADD CONSTRAINT `users_ibfk_1` FOREIGN KEY (`id_py`) REFERENCES `pays` (`id_py`) ON DELETE SET NULL ON UPDATE CASCADE,
  ADD CONSTRAINT `users_ibfk_2` FOREIGN KEY (`id_typC`) REFERENCES `typecomptes` (`id_typC`) ON DELETE SET NULL ON UPDATE CASCADE;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
