CREATE DATABASE  IF NOT EXISTS `basic_db`;
USE `basic_db`;

DROP TABLE IF EXISTS `name`;

CREATE TABLE `name` (
  `id` int NOT NULL AUTO_INCREMENT,
  `first_name` varchar(45) NOT NULL,
  `last_name` varchar(45) NOT NULL,
  `age` int NOT NULL,
  PRIMARY KEY (`id`)
);


INSERT INTO `name` VALUES (1,'Alice','Turner',29),(2,'Michael','Hughes',41),(3,'Sophie','Reed',33),(4,'Daniel','Carter',52),(5,'Emily','Shaw',27),(6,'Thomas','Barker',38),(7,'Laura','Fletcher',45),(8,'James','Walton',31),(9,'Chloe','Stevens',22),(10,'Robert','Khan',56);