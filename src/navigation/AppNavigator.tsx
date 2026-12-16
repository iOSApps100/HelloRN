import { createNativeStackNavigator  } from "@react-navigation/native-stack";
import { PostListScreen } from "../views/PostListScreen";
import { PostDetailScreen } from "../views/PostDetailScreen";
import { RootStackParamList } from "./types";

const Stack = createNativeStackNavigator<RootStackParamList>()

export function AppNavigator() {

    return (
        <Stack.Navigator initialRouteName="PostList">
            <Stack.Screen 
            name="PostList"
            component={PostListScreen}
            options={{title: 'Posts'}}
            /> 
            <Stack.Screen 
            name="PostDetail"
            component={PostDetailScreen}
            options={{title: 'Post'}}
            /> 
        </Stack.Navigator> 
    );
}