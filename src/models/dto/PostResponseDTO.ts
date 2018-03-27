interface PostResponseDTO {
    id: number,
    title: string,
    short_body: string,
    body: string,
    likes: number,
    createdAt: string,
    categoryId?: number
}

export default PostResponseDTO;