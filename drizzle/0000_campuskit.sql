CREATE TABLE `booking_requests` (
	`id` text PRIMARY KEY NOT NULL,
	`createdAt` text NOT NULL,
	`date` text NOT NULL,
	`status` text DEFAULT 'New' NOT NULL,
	`price` integer NOT NULL,
	`details` text NOT NULL
);
--> statement-breakpoint
CREATE UNIQUE INDEX `one_confirmation_per_night` ON `booking_requests` (`date`) WHERE "booking_requests"."status" = 'Confirmed';--> statement-breakpoint
CREATE TABLE `booking_settings` (
	`id` integer PRIMARY KEY NOT NULL,
	`price` integer NOT NULL,
	`open` integer NOT NULL,
	`games` text NOT NULL
);
