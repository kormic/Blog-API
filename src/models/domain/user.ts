import ProfileUserResponseDTO from "../dto/ProfileUserResponseDTO";

class User {

    constructor(
        public first_name: string,
        public last_name: string,
        public email: string,
        public username: string,
        public password: string,
        public job_desc: string,
        public address: string,
        public mobile: number,
        public registration_date: Date
    ) { }

    static toProfileResponse(user: User): ProfileUserResponseDTO {
        return {
            first_name: user.first_name,
            last_name: user.last_name,
            email: user.email,
            username: user.username,
            job_desc: user.job_desc,
            address: user.address,
            mobile: user.mobile,
            registration_date: user.registration_date
        }
    }
}

export default User;