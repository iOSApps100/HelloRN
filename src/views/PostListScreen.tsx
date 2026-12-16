import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "../navigation/types";
import { ActivityIndicator, Button, FlatList, StyleSheet, Text, View }   from "react-native";
import { Post } from "../models/Post";
import { usePostsViewModel } from "../viewmodels/usePostsViewModel";
import { PostItem } from "./PostItem";

type Props = NativeStackScreenProps<RootStackParamList, 'PostList'>;

export function PostListScreen({ navigation }: Props) {
const {posts, loading, refreshing, error, doRefresh} = usePostsViewModel();

const handlePress = (post: Post) => {
    navigation.navigate('PostDetail', { postId: post.id});
};

if (loading) {
    return (
        <View style={styles.center}>
            <ActivityIndicator size="large"></ActivityIndicator>
        </View>
    );
}

if (error) {
    return (
        <View style={styles.center}>
            <Text style={styles.error}>{error}</Text>
            <Button title='Retry' onPress={doRefresh} />
        </View>
    );
}

return (
<FlatList data={posts} keyExtractor={item => String(item.id)}
renderItem={({item }) => (
    <PostItem post={item} onPress={handlePress}/>
)} 
refreshing={refreshing}
onRefresh={doRefresh}
/>
);
}

const styles = StyleSheet.create({
    center: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    error: {
        color: 'red',
        marginBottom: '12',
    },
});