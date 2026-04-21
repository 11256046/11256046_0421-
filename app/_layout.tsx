import { Stack } from 'expo-router';

export default function RootLayout() {
  return (
    <Stack>
      {/* 讓系統只抓取 app/index.tsx */}
      <Stack.Screen name="index" options={{ headerShown: false }} />
    </Stack>
  );
}