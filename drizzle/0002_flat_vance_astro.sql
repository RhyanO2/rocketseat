CREATE TABLE "enrollments" (
	"userid" uuid NOT NULL,
	"courseid" uuid NOT NULL,
	"createdAt" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
ALTER TABLE "enrollments" ADD CONSTRAINT "enrollments_userid_users_id_fk" FOREIGN KEY ("userid") REFERENCES "public"."users"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "enrollments" ADD CONSTRAINT "enrollments_courseid_courses_id_fk" FOREIGN KEY ("courseid") REFERENCES "public"."courses"("id") ON DELETE no action ON UPDATE no action;