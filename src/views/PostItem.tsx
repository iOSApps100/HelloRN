import { Clipboard, Pressable, StyleSheet, Text } from "react-native";
import { Post } from "../models/Post";

type Props = {
    post: Post;
    onPress: (post: Post) => void;
}

export function PostItem({post, onPress}: Props) {

    return (
        <Pressable style={sytles.card} onPress={() => onPress(post)}>
            <Text style={sytles.title} numberOfLines={1}>
                {post.title}
            </Text>
            <Text style={sytles.body} numberOfLines={2}>
            {post.body}
            </Text>
        </Pressable>
    )
}

const sytles = StyleSheet.create({
    card: {
        backgroundColor: '#fff',
        padding: 16,
        marginHorizontal: 16,
        marginVertical: 10,
        borderRadius: 10,
        
        
    },
    title: {
        fontSize: 16,
        fontWeight: '600',
        marginBottom: 4,
    },
    body: {
        fontSize: 14,
        color: '#555',
    },
})