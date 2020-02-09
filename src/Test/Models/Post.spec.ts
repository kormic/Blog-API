import * as chai from 'chai';
const expect = chai.expect;

import Post from '../../Domain/Models/Post/Post';

const createdAt = new Date();

function createTestPost(): Post {
    return new Post(
        1,
        "Test post title",
        "Test short body",
        "Test body",
        0,
        1,
        createdAt.toLocaleString(),
        "testImageurl",
        "/profile-images/26/profile.png"
    );
};

function createTestPostWithNoUserId(): Post {
    return new Post(
        1,
        "Test post title",
        "Test short body",
        "Test body",
        0,
        0,
        createdAt.toLocaleString(),
        "testImageurl",
        "/profile-images/26/profile.png"
    );
};

function createTestPostWithNoTitle(): Post {
    return new Post(
        2,
        "",
        "Test short body",
        "Test body",
        0,
        1,
        createdAt.toLocaleString(),
        "testImageurl",
        "/profile-images/26/profile.png"
    );
};

function createTestPostWithNoBody(): Post {
    return new Post(
        3,
        "Test post title",
        "Test short body",
        "",
        0,
        1,
        createdAt.toLocaleString(),
        "testImageurl",
        "/profile-images/26/profile.png"
    );
};

function createTestPostOnlyWithTitleAndBody(): Post {
    return new Post(
        4,
        "Test post title",
        "",
        "Test short body",
        0,
        1,
        createdAt.toLocaleString(),
        "testImageurl",
        "/profile-images/26/profile.png"
    );
};

function createTestPostWithNoImageUrl(): Post {
    return new Post(
        3,
        "Test post title",
        "Test short body",
        "Test body",
        0,
        1,
        createdAt.toLocaleString(),
        "",
        "/profile-images/26/profile.png"
    );
};

function createTestPostWithNoUserProfileImageUrl(): Post {
    return new Post(
        3,
        "Test post title",
        "Test short body",
        "Test body",
        0,
        1,
        createdAt.toLocaleString(),
        "testImageUrl",
        ""
    );
};

describe('Post model', () => {
    it('should throw an error if the post title is empty', () => {
        expect(createTestPostWithNoTitle).to.throw("A post should have a title");
    });

    it('should throw an error if the user id is empty', () => {
        expect(createTestPostWithNoUserId).to.throw("A post should have a user id");
    });

    it('should throw an error if the post body is empty', () => {
        expect(createTestPostWithNoBody).to.throw("A post should have a body text");
    });

    it('should throw an error if the post imageUrl is empty', () => {
        expect(createTestPostWithNoImageUrl).to.throw("A post should have an image url");
    });

    it('should throw an error if the post\'s user profileImageUrl is empty', () => {
        expect(createTestPostWithNoUserProfileImageUrl).to.throw("A post should have the user's image url");
    });

    it('should create a post with 0 likes and a short body created by the 20 first characters of body, if the short body and likes are null', () => {
        let post = createTestPostOnlyWithTitleAndBody();
        expect(post.likes).to.equal(0);
        expect(post.short_body).to.equal(post.body.substring(0,20));
    });

    it('should have a static function to convert Post to PostResponseDTO', () => {
        expect(Post.toPostResponse).to.be.a('function');
    });

    it('should have a static function to convert Post to PostArrayResponseDTO', () => {
        expect(Post.toPostArrayResponse).to.be.a('function');
    });

    it.skip('should convert a Post to a PostResponse correctly');
});