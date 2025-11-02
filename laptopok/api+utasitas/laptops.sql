-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Gép: 127.0.0.1
-- Létrehozás ideje: 2025. Nov 02. 21:37
-- Kiszolgáló verziója: 10.4.32-MariaDB
-- PHP verzió: 8.2.12

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Adatbázis: `laptops_db`
--

-- --------------------------------------------------------

--
-- Tábla szerkezet ehhez a táblához `laptops`
--

CREATE TABLE `laptops` (
  `id` int(11) NOT NULL,
  `model` varchar(100) NOT NULL,
  `manufacturer` varchar(100) NOT NULL,
  `cpu` varchar(100) NOT NULL,
  `ram_gb` int(11) NOT NULL,
  `storage_gb` int(11) NOT NULL,
  `has_gpu` tinyint(1) DEFAULT 0,
  `release_date` date DEFAULT NULL,
  `description` text DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- A tábla adatainak kiíratása `laptops`
--

INSERT INTO `laptops` (`id`, `model`, `manufacturer`, `cpu`, `ram_gb`, `storage_gb`, `has_gpu`, `release_date`, `description`) VALUES
(1, 'ThinkPad X1 Carbon', 'Lenovo', 'Intel i7-1360P', 16, 512, 0, '2023-05-10', 'Könnyű, üzleti laptop, remek billentyűzettel.'),
(2, 'MacBook Air M2', 'Apple', 'Apple M2', 8, 256, 1, '2022-07-01', 'Csendes, ventilátor nélküli ultrabook, kiváló akkuidővel.'),
(3, 'ROG Zephyrus G14', 'Asus', 'AMD Ryzen 9 7940HS', 32, 1000, 1, '2023-02-15', 'Erőteljes gamer laptop kompakt méretben.'),
(4, 'HP nemtom 15', 'HP', 'Intel i5-12450H', 16, 512, 0, '2023-01-09', 'Megbízható középkategóriás laptop mindennapi használatra.'),
(5, 'Acer Aspire 3', 'Acer', 'AMD Ryzen 5 7520U', 8, 512, 0, '2023-03-22', 'Kedvező árú laptop, irodai és tanulási célokra.');

--
-- Indexek a kiírt táblákhoz
--

--
-- A tábla indexei `laptops`
--
ALTER TABLE `laptops`
  ADD PRIMARY KEY (`id`);

--
-- A kiírt táblák AUTO_INCREMENT értéke
--

--
-- AUTO_INCREMENT a táblához `laptops`
--
ALTER TABLE `laptops`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=10;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
