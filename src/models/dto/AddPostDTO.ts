interface AddPostDTO {
    user_id: number,
    title: string,
    short_body: string
    body: string,
    categoryId: number 
}

export default AddPostDTO;