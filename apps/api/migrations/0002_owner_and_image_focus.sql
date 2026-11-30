-- Per-user data + photo focus points.

-- Every location belongs to the user who created it (users.id). Each user only sees and edits
-- their own. Nullable only because SQLite can't add a NOT NULL column without a default;
-- the API always sets it, and rows without an owner are invisible to everyone.
ALTER TABLE locations ADD COLUMN owner_id INTEGER REFERENCES users (id);

-- JSON object: image URL/path → focus point in % of the image, e.g.
-- {"/uploads/abc.jpg":{"x":30,"y":65}}. Cards and the gallery keep that point in view when they
-- crop a photo to fit their frame. Images without an entry are centred.
ALTER TABLE locations ADD COLUMN image_focus TEXT NOT NULL DEFAULT '{}';

-- Listing is always "this user's locations in display order".
CREATE INDEX locations_owner_position ON locations (owner_id, position);
