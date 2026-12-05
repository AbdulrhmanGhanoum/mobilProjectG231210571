import { Stack } from "expo-router";

export default function RootLayout() {
  return (
    <Stack>
      <Stack.Screen name="(tabs)" options={{ headerShown: false }}>
        <Stack.Header hidden={true}></Stack.Header>
      </Stack.Screen>
    </Stack>
  );
}
