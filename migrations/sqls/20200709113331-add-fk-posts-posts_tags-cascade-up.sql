ALTER TABLE komicgr.posts_tags ADD CONSTRAINT posts_tags_FK FOREIGN KEY (post_id) REFERENCES komicgr.posts(id) ON DELETE CASCADE;
