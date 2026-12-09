-- Enable PostgreSQL trigram extension for typo-tolerant search & autosuggest
CREATE EXTENSION IF NOT EXISTS pg_trgm;

-- Trigram GIN indexes for fast fuzzy / ILIKE / similarity() lookups
CREATE INDEX IF NOT EXISTS "Product_title_trgm_idx" ON "Product" USING GIN ("title" gin_trgm_ops);
CREATE INDEX IF NOT EXISTS "Product_subtitle_trgm_idx" ON "Product" USING GIN ("subtitle" gin_trgm_ops);
CREATE INDEX IF NOT EXISTS "Brand_name_trgm_idx" ON "Brand" USING GIN ("name" gin_trgm_ops);
CREATE INDEX IF NOT EXISTS "Category_name_trgm_idx" ON "Category" USING GIN ("name" gin_trgm_ops);

-- Full-text search GIN index across product title, subtitle, and description
CREATE INDEX IF NOT EXISTS "Product_fts_idx" ON "Product" USING GIN (
  to_tsvector('english', coalesce("title", '') || ' ' || coalesce("subtitle", '') || ' ' || coalesce("description", ''))
);

-- Array GIN index for product tags
CREATE INDEX IF NOT EXISTS "Product_tags_gin_idx" ON "Product" USING GIN ("tags");
