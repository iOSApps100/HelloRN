import { useEffect, useState } from "react";
import { Post } from "../models/Post";
import { fetchPostById } from "../services/PostService";

export function usePostDetailViewModel(postId: number) {
    const [post, setPost] = useState<Post | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<String | null>(null);

    useEffect(() => {

        const load = async () => {
            setLoading(true);
            setError(null);
            try {
                const data = await fetchPostById(postId);
                setPost(data);
            } catch(e) {
                setError(e instanceof Error ? e.message : 'Something went wrong');
            } finally {
                setLoading(false);
            }
        };
        load();
    }, [postId]);
    return { post, loading, error };
}