import AddPostDTO from '../../../Domain/Dtos/Post/AddPostDTO';
import IPostService from '../../../Application.Services/Post/IPostService';
import IAuthorizationService from '../../../Application.Services/Authorization/IAuthorizationService';
import { AuthenticatedRequest } from '../../../Domain/Models/User/AuthenticatedRequest';

export async function handleAddPost(
  req: AuthenticatedRequest,
  postService: IPostService,
  authorizationService: IAuthorizationService
): Promise<{ success: boolean; postID?: number; msg: string }> {
  if (authorizationService.getCanAddPost(req.user)) {
    const newPost = <AddPostDTO>req.body;

    if (
      !newPost.user_id ||
      !newPost.title ||
      !newPost.body ||
      !newPost.short_body ||
      !newPost.categoryId
    ) {
      return { success: false, msg: 'Required fields are missing' };
    }

    if (newPost.title.length < 3) {
      return {
        success: false,
        msg: 'Title is too short. It should be at least 3 characters'
      };
    }

    const result = await postService.addPost(newPost);

    return { success: true, postID: result.insertId, msg: 'Post added' };
  } else {
    throw { stack: null, message: 'You are not allowed to add a post' };
  }
}
