interface PostResponseDTO {
    id: number,
    title: string,
    short_body: string,
    body: string,
    likes: number,
    categoryId?: number
}

export default PostResponseDTO;