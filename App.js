import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import LoginScreen from "./screens/LoginScreen";
import UserDetailScreen from "./screens/UserDetailScreen";
import UserListScreen from "./screens/UserListScreen";

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen name="Login" component={LoginScreen} />
        <Stack.Screen name="Users" component={UserListScreen} />
        <Stack.Screen name="User Detail" component={UserDetailScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}