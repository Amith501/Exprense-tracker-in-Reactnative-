import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { StyleSheet } from "react-native";
import AddExpense from "../../screens/AddExpense";
import Expenses from "../../screens/Expenses";
iner;

const index = () => {
  const Stack = createNativeStackNavigator();
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack>
          <Stack.Screen name="addEpenses" component={AddExpense} />
          <Stack.Screen name="Expenses" component={Expenses} />
        </Stack>
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default index;

const styles = StyleSheet.create({});
