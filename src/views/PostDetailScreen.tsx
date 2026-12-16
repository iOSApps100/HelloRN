import { ActivityIndicator, ScrollView, StyleSheet, Text, View } from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "../navigation/types";
import { usePostDetailViewModel } from "../viewmodels/usePostDetialViewModel";

type Props = NativeStackScreenProps<RootStackParamList, 'PostDetail'>;

export function PostDetailScreen({ route }: Props) {

    const { postId } = route.params;
    const { post, loading, error } = usePostDetailViewModel(postId)

    if (loading) {
        return (
            <View style={styles.center}>
                <ActivityIndicator size='large' />
            </View>
        );
    }

    if (error || !post) {
        return (
            <View style={styles.center}>
                <Text style={styles.error}>{error ?? 'Post not found'}</Text>
            </View>
        );
    }

    return (
        <ScrollView contentContainerStyle={styles.content}>
            <Text style={styles.title}>{post.title}</Text>
            <Text style={styles.body}>{post.body}</Text>
        </ScrollView>
    );
}

const styles = StyleSheet.create({

    center: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center'
    },
    error: {
        color: 'red'
    },
    content: {
        padding: 16
    },
    title: {
        fontSize: 22,
        fontWeight: 'bold',
        marginBottom: 12
    },
    body: {
        fontSize: 16, lineHeight: 24
    },
});