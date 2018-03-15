import { Category } from "../../domain/Category";

export class Post {
    id: number
    title: string
    short_body: string
    body: string
    likes: number
    categoryId?: number
}
