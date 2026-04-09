CREATE TABLE `cards` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`text` text NOT NULL,
	`translation` text NOT NULL,
	`examples` text NOT NULL,
	`createdAt` integer NOT NULL
);
