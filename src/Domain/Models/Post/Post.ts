import PostResponseDTO from "../../Dtos/Post/PostResponseDTO";

class Post {

    constructor(
        public id: number,
        public title: string,
        public short_body: string,
        public body: string,
        public likes: number,
        public user_id: number,
        public createdAt: string,
        public imageUrl: string,
        public profileImageUrl: string,
        public categoryId?: number
    ) {
        if(!title)
            throw new Error("A post should have a title");

        if(!user_id)
            throw new Error("A post should have a user id");

        if(!body)
            throw new Error("A post should have a body text");

        if(!imageUrl)
            throw new Error("A post should have an image url");
        
        if(!profileImageUrl)
            throw new Error("A post should have the user's image url");

        if(!likes)
            this.likes = 0;

        if(!short_body)
            this.short_body = this.body.substring(0,20); 
     }

    static toPostResponse(post: Post): PostResponseDTO {
        return {
            id: post.id,
            title: post.title,
            short_body: post.short_body,
            body: post.body,
            likes: post.likes,
            createdAt: post.createdAt,
            imageUrl: post.imageUrl,
            categoryId: post.categoryId || -1,
            profileImageUrl: post.profileImageUrl
        }
    }

    static toPostArrayResponse(posts: Post[]): PostResponseDTO[] {

        let postResponsesArray: PostResponseDTO[] = [];

        for (let post of posts) {
            postResponsesArray.push(Post.toPostResponse(post));
        }

        return postResponsesArray;
    }
}

export default Post;