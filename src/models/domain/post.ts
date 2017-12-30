import PostResponseDTO from "../dto/PostResponseDTO";

class Post {

    constructor(
        public id: number,
        public title: string,
        public short_body: string,
        public body: string,
        public likes: number,
        public user_id: number,
    ) { }

    static toPostResponse(post: Post): PostResponseDTO {
        return {
            id: post.id,
            title: post.title,
            short_body: post.short_body,
            body: post.body,
            likes: post.likes
        }
    }
}

export default Post;