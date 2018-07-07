import { Role } from '../../../mockData/roles';
import { Post } from 'app/model/domain/post/Post';

export class User {
  id: number;
  first_name: string;
  last_name: string;
  role: Role;
  email: string;
  username: string;
  job_desc: string;
  address: string;
  mobile: number;
  profileImageUrl: string;
  registration_date: Date;
  posts: Post[];
}
