import Role from '../domain/Role';

interface UserDTO {
    id: number,
    role: Role,
    first_name: string,
    last_name: string,
    email: string,
    username: string,
    password: string,
    job_desc: string,
    address: string,
    mobile: number
}

export default UserDTO;