import { ProfileUserDefinition } from "../../../Domain/Dtos/User/ProfileUserResponseDTO";

const getUserByPostId = {
    "/users/byPostId/{postId}": {
        get: {
            tags: ['Users'],
            description: "Returns the user's information that matches the given id",
            operationId: 'getUserById',
            responses: {
                200: {
                    description: "The user's information.",
                    content: {
                        "application/json": {
                            schema: {
                                $ref: "#/definitions/ProfileUserDefinition"
                            }
                        }
                    }
                }
            },
            parameters: [{
                name: "postId",
                in: "path",
                required: true,
                description: "The ID of the post",
                schema: {
                    type: "string",
                    example: "148"
                },
            }],
        }
    }
};

const getUserById = {
    "/users/{id}": {
        get: {
            security: [{
                bearerAuth: []
            }],
            tags: ['Users'],
            description: "Returns the user's information that matches the given post id",
            operationId: 'getUserByPostId',
            responses: {
                200: {
                    description: "The user's information.",
                    content: {
                        "application/json": {
                            schema: {
                                $ref: "#/definitions/UserByPostIdDefinition"
                            }
                        }
                    }
                }
            },
            parameters: [{
                name: "id",
                in: "path",
                required: true,
                description: "The ID of the user",
                schema: {
                    type: "string",
                    example: "27"
                },
            }]
        }
    }
};


export const UsersPaths = {
    ...getUserById,
    ...getUserByPostId
}

export const UsersDefinitions = {
    UserByPostIdDefinition: {
        type: "object",
        properties: {
            success: {
                type: "boolean",
                example: true
            },
            ...ProfileUserDefinition.properties
        }
    },
    ProfileUserDefinition: ProfileUserDefinition
}