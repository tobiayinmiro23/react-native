import { Tabs } from "expo-router";

export default function TabsLayout() {

    return (
        <Tabs>
            <Tabs.Screen name="index" options={{ title: 'home', headerShown: false }} />
            <Tabs.Screen name="you" options={{ title: 'you', headerShown: false }} />
        </Tabs>
    );
}
