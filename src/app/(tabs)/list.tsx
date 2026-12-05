import { Text, View, StyleSheet } from "react-native";

export default function List() {
  return (
    <View style={styles.container}>
      <Text>list page will be here</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
});
