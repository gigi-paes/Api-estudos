CREATE TABLE "users" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"name" text NOT NULL,
	"email" text NOT NULL,
	CONSTRAINT "users_email_unique" UNIQUE("email")
);
/*AUJSDFIUHASIUODUIHAS criamos o sql mas com npx drizzle-kit generate
mas falta o npx drizzle-kit migrate pra criar realmente