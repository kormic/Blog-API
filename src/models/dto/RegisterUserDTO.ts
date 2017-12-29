import Role from '../domain/Role';

interface RegisterUserDTO {
    first_name: string,
    last_name: string,
    email: string,
    username: string,
    password: string,
    job_desc: string,
    address: string,
    mobile: number
}

export default RegisterUserDTO;