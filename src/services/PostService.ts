import { Post } from "../models/Post";

const BASE_URL = 'https://jsonplaceholder.typicode.com';

export async function fetchPosts(): Promise<Post[]> {

    const response = await fetch(`${BASE_URL}/posts`);

    if (!response.ok) {
        throw new Error('Request failed with status ${response.status}');

    }

    const data: Post[] = await response.json();
    return data;
}

export async function fetchPostById(id: number): Promise<Post> {
    const response = await fetch(`${BASE_URL}/posts/${id}`);

    if (!response.ok) {
        throw new Error(`Request failed with status ${response.status}`);
    }

    const data: Post = await response.json();
    return data;
}