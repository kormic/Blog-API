import * as express from'express';
import * as chai from 'chai';
const expect = chai.expect;

import { handleProfileRequest } from '../../../WebApi/Controllers/UserController/index';

import User from '../../../Domain/Models/User/User';
import Role from '../../../Domain/Models/Role/Role';
import ProfileUserResponseDTO from '../../../Domain/Dtos/User/ProfileUserResponseDTO';

function createTestUserWithId(id: number): User {
    return new User(
        id,
        Role.Human,
        "Test First Name",
        "Test Last Name",
        "test" + id + "@test.com",
        "test_username_" + id,
        "test_pass",
        "test job_desc",
        "test address",
        11111111,
        "http://www.someurl.com",
        new Date()
    )
}

describe('ProfileRouteRequestHandler', () => {
    let request: express.Request;
    let response: express.Response;

    beforeEach(() => {
        response = {
            send: (body?: any) => {},
            json: (body?: any) => {},
            redirect: (body?: any) => {},
            status: (body?: any) => {}
        } as express.Response;
        request = {
            get: (name: string) => {},
            user: JSON.stringify(createTestUserWithId(1))
        } as express.Request;
    });

    it('should return an object with a user property and a value of the profile user response', () => {
        const profileResponse = handleProfileRequest(request, response);

        expect(profileResponse).to.deep.equal({ user: <ProfileUserResponseDTO>request.user});
    });
});