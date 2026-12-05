import { Stack } from "expo-router";

export default function RootLayout() {
  return (
    <Stack>
      <Stack.Screen name="(tabs)" options={{ headerShown: false }}>
        <Stack.Header></Stack.Header>
      </Stack.Screen>
    </Stack>
  );
}
