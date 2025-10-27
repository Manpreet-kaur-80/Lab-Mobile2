
import { SafeAreaView, StyleSheet } from "react-native";

import ToDoForm from "./components/ToDoForm";
import ToDoList from "./components/ToDoList";

export default function App() {
  return (

    <SafeAreaView style={styles.container}>
      <ToDoList />  
      {/* importing hard coded ToDoList */}

      <ToDoForm />
      {/* importing TODoForm */}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1, // fills the full screen
  },
});

