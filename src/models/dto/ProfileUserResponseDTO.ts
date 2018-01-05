import Role from '../domain/Role';

interface ProfileUserResponseDTO {
    id: number,
    first_name: string,
    last_name: string,
    email: string,
    username: string,
    job_desc: string,
    address: string,
    mobile: number,
    registration_date: Date
}

export default ProfileUserResponseDTO;