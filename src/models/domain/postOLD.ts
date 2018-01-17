import { Document, model, Model, Schema } from 'mongoose';


//Post Schema
const PostSchema:Schema = new Schema({
    user_id: {
        type: Schema.Types.ObjectId,
        required: true
    },
    date: {
        type: Date,
        required: true
    },
    title: {
        type: String,
        required: true
    },
    short_body: {
        type: String,
        required: true
    },
    body: {
        type: String,
        required: true
    },
    likes: {
        type: Number
    },
    tags: {
        type: [Schema.Types.ObjectId]
    },
    category: {
        type: [Schema.Types.ObjectId]
    }
});

export interface IPost extends Document {
    user_id: Schema.Types.ObjectId,
    date: Date,
    title: string,
    short_body: string
    body: string,
    likes: number,
    tags: [Schema.Types.ObjectId],
    category: [Schema.Types.ObjectId]
}

export const PostModel:Model<IPost> = model<IPost>('Post', PostSchema);

export class PostClass {

    static addPost(newPost, callback) {
        newPost.save(callback);
    };
    
    static getPosts(callback) {
        PostModel.find({}, callback);
    };
    
    static getPostsByUserId(userId, callback) {
        PostModel.find({user_id:userId}, callback);
    };
    
    static getPostById(postId, callback) {
        PostModel.find({id:postId},callback);
    };

}