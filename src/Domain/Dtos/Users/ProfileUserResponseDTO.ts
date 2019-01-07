import Role from "../../../models/domain/Role";

interface ProfileUserResponseDTO {
    id: number,
    role: Role,
    first_name: string,
    last_name: string,
    email: string,
    username: string,
    job_desc: string,
    address: string,
    mobile: number,
    profileImageUrl: string,
    registration_date: string
}

export default ProfileUserResponseDTO;