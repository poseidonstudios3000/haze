-- "Check Your Date" form: three new answers per inquiry.
-- Nullable on purpose, so inquiries from the old form stay valid and readable.
-- City & venue is stored in the existing "location" column.
ALTER TABLE "inquiries" ADD COLUMN IF NOT EXISTS "guest_count" text;
ALTER TABLE "inquiries" ADD COLUMN IF NOT EXISTS "budget" text;
ALTER TABLE "inquiries" ADD COLUMN IF NOT EXISTS "message" text;
