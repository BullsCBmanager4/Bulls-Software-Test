INSERT INTO users (name, email, password_hash, role)
VALUES
  ('Admin', 'admin@bulls.software', '$2a$10$vSzdU/IvyAVCvtBRgjX1kOhdPmn1SKYUOg5dnlioSAJsje6/B4qJS', 'admin'),
  ('Client Demo', 'client@bulls.software', '$2a$10$vSzdU/IvyAVCvtBRgjX1kOhdPmn1SKYUOg5dnlioSAJsje6/B4qJS', 'client')
ON CONFLICT (email) DO NOTHING;

INSERT INTO blog_posts (title, slug, category, excerpt, content, published, author_id)
VALUES
  ('How founders scale faster with custom software', 'founders-scale-custom-software', 'Growth', 'Where automation replaces chaos and creates predictable growth.', 'Detailed playbook on how custom software reduces operational friction and creates measurable growth outcomes for modern teams.', true, (SELECT id FROM users WHERE email='admin@bulls.software')),
  ('Landing pages that convert premium clients', 'landing-pages-convert-premium-clients', 'Marketing', 'Design and copy patterns that increase conversion quality.', 'A practical framework combining hierarchy, social proof and intent-driven UX to acquire high-value leads.', true, (SELECT id FROM users WHERE email='admin@bulls.software'))
ON CONFLICT (slug) DO NOTHING;
