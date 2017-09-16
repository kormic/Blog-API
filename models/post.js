const mongoose = require('mongoose');

//Post Schema
const PostSchema = mongoose.Schema({
    user_id: {
        type: mongoose.Schema.ObjectId,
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
        type: [mongoose.Schema.ObjectId]
    },
    category: {
        type: [mongoose.Schema.ObjectId]
    }
});

const Post = module.exports = mongoose.model('Post', PostSchema);

module.exports.addPost = function(newPost, callback) {
    newPost.save(callback);
}

module.exports.getPosts = function(callback) {
    Post.find({}, callback);
}

module.exports.getPostsByUserId = function(userId, callback) {
    Post.find({user_id:userId}, callback);
}

module.exports.getPostById = function(postId, callback) {
    Post.find({id:postId},callback);
}