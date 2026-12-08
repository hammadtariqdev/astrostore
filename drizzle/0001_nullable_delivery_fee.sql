-- Preserve all existing delivery fees and totals while allowing new orders to start pending.
PRAGMA foreign_keys=OFF;
--> statement-breakpoint
CREATE TABLE `orders_new` (
    `id` text PRIMARY KEY NOT NULL,
    `reference` text NOT NULL,
    `status` text DEFAULT 'new' NOT NULL,
    `full_name` text NOT NULL,
    `phone` text NOT NULL,
    `alt_phone` text,
    `city` text NOT NULL,
    `address` text NOT NULL,
    `notes` text,
    `subtotal` integer NOT NULL,
    `delivery_fee` integer,
    `total` integer,
    `created_at` integer DEFAULT (unixepoch()) NOT NULL
);
--> statement-breakpoint
INSERT INTO `orders_new` (`id`, `reference`, `status`, `full_name`, `phone`, `alt_phone`, `city`, `address`, `notes`, `subtotal`, `delivery_fee`, `total`, `created_at`)
SELECT `id`, `reference`, `status`, `full_name`, `phone`, `alt_phone`, `city`, `address`, `notes`, `subtotal`, `delivery_fee`, `total`, `created_at` FROM `orders`;
--> statement-breakpoint
DROP TABLE `orders`;
--> statement-breakpoint
ALTER TABLE `orders_new` RENAME TO `orders`;
--> statement-breakpoint
CREATE UNIQUE INDEX `orders_reference_unique` ON `orders` (`reference`);
--> statement-breakpoint
CREATE INDEX `orders_status_idx` ON `orders` (`status`);
--> statement-breakpoint
CREATE INDEX `orders_created_idx` ON `orders` (`created_at`);
--> statement-breakpoint
PRAGMA foreign_keys=ON;
