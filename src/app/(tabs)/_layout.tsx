import { NativeTabs } from "expo-router/build/native-tabs/NativeTabs.js";

export default function RootLayout() {
  return (
    <NativeTabs>
      <NativeTabs.Trigger name="list">
        <NativeTabs.Trigger.Icon
          sf={{
            default: "list.bullet",
            selected: "list.bullet.rectangle.fill",
          }}
          selectedColor={"#ff4529"}
        ></NativeTabs.Trigger.Icon>
        <NativeTabs.Trigger.Label>List</NativeTabs.Trigger.Label>
      </NativeTabs.Trigger>

      <NativeTabs.Trigger name="saved" rippleColor={"purple"}>
        <NativeTabs.Trigger.Icon
          sf={{ default: "bookmark", selected: "bookmark.fill" }}
          selectedColor={"#ff4529"}
        ></NativeTabs.Trigger.Icon>
        <NativeTabs.Trigger.Label>Saved</NativeTabs.Trigger.Label>
      </NativeTabs.Trigger>

      <NativeTabs.Trigger name="about">
        <NativeTabs.Trigger.Icon
          sf={{ default: "person.crop.circle", selected: "person.crop.circle" }}
          selectedColor={"#ff4529"}
        ></NativeTabs.Trigger.Icon>
      </NativeTabs.Trigger>
    </NativeTabs>
  );
}
