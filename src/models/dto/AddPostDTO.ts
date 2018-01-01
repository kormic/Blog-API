interface AddPostDTO {
    user_id: number,
    date: Date,
    title: string,
    short_body: string
    body: string,
    likes: number
}

export default AddPostDTO;