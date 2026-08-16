-- MySQL dump 10.13  Distrib 8.0.43, for Win64 (x86_64)
--
-- Host: localhost    Database: lib_man
-- ------------------------------------------------------
-- Server version	8.0.43

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!50503 SET NAMES utf8 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;

--
-- Table structure for table `author`
--

DROP TABLE IF EXISTS `author`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `author` (
  `AUTH_ID` int NOT NULL,
  `F_NAME` varchar(15) NOT NULL,
  `L_NAME` varchar(15) DEFAULT NULL,
  PRIMARY KEY (`AUTH_ID`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `author`
--

LOCK TABLES `author` WRITE;
/*!40000 ALTER TABLE `author` DISABLE KEYS */;
INSERT INTO `author` VALUES (1,'Ravi','Kumar'),(2,'Priya','Menon'),(3,'Kiran','Patel'),(4,'Anita','Rao'),(5,'Arjun','Nair');
/*!40000 ALTER TABLE `author` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `book_author`
--

DROP TABLE IF EXISTS `book_author`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `book_author` (
  `BOOK_ID` int NOT NULL,
  `AUTH_ID` int NOT NULL,
  PRIMARY KEY (`BOOK_ID`,`AUTH_ID`),
  KEY `AUTH_ID` (`AUTH_ID`),
  CONSTRAINT `book_author_ibfk_1` FOREIGN KEY (`BOOK_ID`) REFERENCES `books` (`BOOK_ID`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `book_author_ibfk_2` FOREIGN KEY (`AUTH_ID`) REFERENCES `author` (`AUTH_ID`) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `book_author`
--

LOCK TABLES `book_author` WRITE;
/*!40000 ALTER TABLE `book_author` DISABLE KEYS */;
INSERT INTO `book_author` VALUES (1,1),(5,1),(2,2),(1,3),(3,3),(4,4),(2,5),(5,5);
/*!40000 ALTER TABLE `book_author` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `books`
--

DROP TABLE IF EXISTS `books`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `books` (
  `BOOK_ID` int NOT NULL,
  `TITLE` varchar(30) NOT NULL,
  `ISBN` varchar(20) NOT NULL,
  `PUBLISHED_DATE` date DEFAULT NULL,
  `CAT_ID` int DEFAULT NULL,
  `AUT_ID` int DEFAULT NULL,
  PRIMARY KEY (`BOOK_ID`),
  UNIQUE KEY `unique_isbn` (`ISBN`),
  KEY `fk_category` (`CAT_ID`),
  KEY `FK_AUTHOR` (`AUT_ID`),
  CONSTRAINT `FK_AUTHOR` FOREIGN KEY (`AUT_ID`) REFERENCES `author` (`AUTH_ID`),
  CONSTRAINT `fk_category` FOREIGN KEY (`CAT_ID`) REFERENCES `categories` (`CAT_ID`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `books`
--

LOCK TABLES `books` WRITE;
/*!40000 ALTER TABLE `books` DISABLE KEYS */;
INSERT INTO `books` VALUES (1,'DBMS Concepts','978-DB01','2021-05-10',3,1),(2,'AI for All','978-AI11','2020-07-18',3,2),(3,'Time Machine','978-TM22','2019-01-23',2,3),(4,'Modern India','978-MI44','2018-06-12',4,4),(5,'Quantum World','978-QW55','2022-09-30',1,5);
/*!40000 ALTER TABLE `books` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `categories`
--

DROP TABLE IF EXISTS `categories`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `categories` (
  `CAT_ID` int NOT NULL,
  `CAT_NAME` varchar(20) NOT NULL,
  PRIMARY KEY (`CAT_ID`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `categories`
--

LOCK TABLES `categories` WRITE;
/*!40000 ALTER TABLE `categories` DISABLE KEYS */;
INSERT INTO `categories` VALUES (1,'Science'),(2,'Fiction'),(3,'Technology'),(4,'History'),(5,'Philosophy');
/*!40000 ALTER TABLE `categories` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `checkout`
--

DROP TABLE IF EXISTS `checkout`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `checkout` (
  `CHECK_ID` int NOT NULL,
  `CHECK_DATE` date DEFAULT NULL,
  `DUE_DATE` date DEFAULT NULL,
  `BOOK_ID` int DEFAULT NULL,
  `MEM_ID` int DEFAULT NULL,
  PRIMARY KEY (`CHECK_ID`),
  KEY `MEM_ID` (`MEM_ID`),
  KEY `BOOK_ID` (`BOOK_ID`),
  CONSTRAINT `checkout_ibfk_1` FOREIGN KEY (`MEM_ID`) REFERENCES `members` (`MEM_ID`),
  CONSTRAINT `checkout_ibfk_2` FOREIGN KEY (`BOOK_ID`) REFERENCES `books` (`BOOK_ID`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `checkout`
--

LOCK TABLES `checkout` WRITE;
/*!40000 ALTER TABLE `checkout` DISABLE KEYS */;
INSERT INTO `checkout` VALUES (1,'2024-10-01','2024-10-15',1,1),(2,'2024-10-03','2024-10-17',3,2),(3,'2024-10-05','2024-10-19',2,3),(4,'2024-10-06','2024-10-20',4,4),(5,'2024-10-07','2024-10-21',5,5);
/*!40000 ALTER TABLE `checkout` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `fines`
--

DROP TABLE IF EXISTS `fines`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `fines` (
  `CHECK_ID` int DEFAULT NULL,
  `FINE_AMT` int DEFAULT NULL,
  `DATE_ISSUE` date DEFAULT NULL,
  `PAID_STATUS` enum('Paid','Unpaid','Pending') NOT NULL DEFAULT 'Pending',
  KEY `CHECK_ID` (`CHECK_ID`),
  CONSTRAINT `fines_ibfk_1` FOREIGN KEY (`CHECK_ID`) REFERENCES `checkout` (`CHECK_ID`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `fines`
--

LOCK TABLES `fines` WRITE;
/*!40000 ALTER TABLE `fines` DISABLE KEYS */;
INSERT INTO `fines` VALUES (1,50,'2024-10-20','Unpaid'),(2,0,'2024-10-22','Paid'),(3,100,'2024-10-25','Pending');
/*!40000 ALTER TABLE `fines` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `members`
--

DROP TABLE IF EXISTS `members`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `members` (
  `MEM_ID` int NOT NULL,
  `EMAIL` varchar(50) NOT NULL,
  `F_NAME` varchar(25) NOT NULL,
  `L_NAME` varchar(25) DEFAULT NULL,
  `JOIN_YEAR` year DEFAULT NULL,
  PRIMARY KEY (`MEM_ID`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `members`
--

LOCK TABLES `members` WRITE;
/*!40000 ALTER TABLE `members` DISABLE KEYS */;
INSERT INTO `members` VALUES (1,'john@gmail.com','John','Doe',2022),(2,'mary@gmail.com','Mary','Ann',2023),(3,'raj@gmail.com','Raj','Singh',2023),(4,'sam@gmail.com','Sam','Patil',2024),(5,'divya@gmail.com','Divya','Sharma',2024);
/*!40000 ALTER TABLE `members` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `ph_no`
--

DROP TABLE IF EXISTS `ph_no`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `ph_no` (
  `PHONE_ID` int NOT NULL AUTO_INCREMENT,
  `MEM_ID` int DEFAULT NULL,
  `PHONE_NO` varchar(15) NOT NULL,
  PRIMARY KEY (`PHONE_ID`),
  KEY `MEM_ID` (`MEM_ID`),
  CONSTRAINT `ph_no_ibfk_1` FOREIGN KEY (`MEM_ID`) REFERENCES `members` (`MEM_ID`)
) ENGINE=InnoDB AUTO_INCREMENT=8 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `ph_no`
--

LOCK TABLES `ph_no` WRITE;
/*!40000 ALTER TABLE `ph_no` DISABLE KEYS */;
INSERT INTO `ph_no` VALUES (1,1,'9876543210'),(2,2,'9988776655'),(3,3,'9123456780'),(4,4,'9000012345'),(5,5,'9456123789'),(6,2,'8854976255'),(7,5,'9654856788');
/*!40000 ALTER TABLE `ph_no` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `renewal`
--

DROP TABLE IF EXISTS `renewal`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `renewal` (
  `RENEW_ID` int NOT NULL,
  `CHECK_ID` int DEFAULT NULL,
  `RENEW_DATE` date DEFAULT NULL,
  `NEW_DUE_DATE` date DEFAULT NULL,
  PRIMARY KEY (`RENEW_ID`),
  KEY `CHECK_ID` (`CHECK_ID`),
  CONSTRAINT `renewal_ibfk_1` FOREIGN KEY (`CHECK_ID`) REFERENCES `checkout` (`CHECK_ID`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `renewal`
--

LOCK TABLES `renewal` WRITE;
/*!40000 ALTER TABLE `renewal` DISABLE KEYS */;
INSERT INTO `renewal` VALUES (1,1,'2025-10-09','2025-10-16'),(2,1,'2025-10-09','2025-10-16'),(3,2,'2025-10-09','2025-10-16'),(4,3,'2025-10-09','2025-10-16'),(5,3,'2025-10-09','2025-10-16'),(6,4,'2025-10-09','2025-10-16'),(7,5,'2025-10-09','2025-10-16'),(8,1,'2025-10-09','2025-10-16'),(9,1,'2025-10-09','2025-10-16');
/*!40000 ALTER TABLE `renewal` ENABLE KEYS */;
UNLOCK TABLES;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2025-10-31 14:28:30
