/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */
import { NavigationContainer } from '@react-navigation/native';
import { StatusBar, StyleSheet, useColorScheme, View } from 'react-native';
import {
  SafeAreaProvider,
  useSafeAreaInsets,
  SafeAreaView,
} from 'react-native-safe-area-context';
import { PostListScreen } from './src/views/PostListScreen';
import { AppNavigator } from './src/navigation/AppNavigator';

function App() {
  const isDarkMode = useColorScheme() === 'dark';

  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <AppNavigator />
          
            <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
            
         
        
      </NavigationContainer>
    </SafeAreaProvider>
  );
}

// function AppContent() {
//   const safeAreaInsets = useSafeAreaInsets();

//   return (
//     <View style={styles.container}>
//       <PostListScreen/>
//     </View>
//   );
// }

const styles = StyleSheet.create({
  container: {
    flex: 1
  },
});

export default App;
