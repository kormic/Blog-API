ALTER TABLE posts_categories ADD CONSTRAINT posts_categories_FK FOREIGN KEY (post_id) REFERENCES posts(id) ON DELETE CASCADE;
