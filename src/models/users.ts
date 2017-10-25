import { Role } from '../shared/Role';
import { Document, model, Model, Schema } from 'mongoose';
const bcrypt = require('bcryptjs');

//User Schema
const UserSchema:Schema = new Schema({
    role: {
        type: String,
        enum:[Role.Human, Role.SuperHuman, Role.God],
        required: true
    },
    first_name: {
        type: String,
        required: true
    },
    last_name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true
    },
    username: {
        type: String,
        required: true
    },
    password: {
        type: String,
        required: true
    },
    job_desc: {
        type: String
    },
    address: {
        type: String
    },
    mobile: {
        type: Number
    },
    registration_date: {
        type: Date
    },
    posts: {
        type: [Schema.Types.ObjectId]
    },
    favourites: {
        type: [Schema.Types.ObjectId]
    },
    friends: {
        type: [Schema.Types.ObjectId]
    }
});

export interface IUser extends Document {
    role: Role,
    first_name: string,
    last_name: string,
    email: string,
    username: string,
    password: string,
    job_desc: string,
    address: string,
    mobile: number,
    registration_date: Date,
    posts: Schema.Types.ObjectId[],
    favourites: Schema.Types.ObjectId[],
    friends: Schema.Types.ObjectId[]
};

export const UserModel:Model<IUser> = model<IUser>('User', UserSchema);


export class UserClass {


    static getUserById = function(id, callback) {
        UserModel.findById(id, callback);
    };

    static getUserByUsername = function(username: string, callback) {
        const query = { username: username };
        UserModel.findOne(query, callback);
    };

    static getUserByEmail = function(email: string, callback) {
        const query = { email: email };
        UserModel.findOne(query, callback);
    };

    static addUser = function(newUser: IUser, callback) {
        bcrypt.genSalt(10, (err, salt) => {
            bcrypt.hash(newUser.password, salt, (err, hash) => {
                if (err) throw err;
                newUser.password = hash;
                newUser.save(callback)
            });
        });
    };

    static comparePassword = function(candidatePassword: string, hash: string, callback) {
        bcrypt.compare(candidatePassword, hash, (err, isMatch) => {
            if (err) {
                throw err;
            }
            callback(null, isMatch);
        })
    };
}