import { View, Text, Image, ViewBase } from "react-native";
import { Title } from "./Title";
import { Option } from "./Option";
import { Switch } from "@/components/Switch";
import { useState } from "react";

export function Preferences() {
    const [isEnabled, setIsEnabled] = useState(false);
    return (
        <View className="flex-1 bg-gray-700">
            <Title>Preferências</Title>

            <Option>
                <Option.Icon icon="dark-mode" />
                <Option.Title>Dark Mode</Option.Title>
                <Switch />
            </Option>

            <Option>
                <Option.Icon icon="email" />
                <Option.Title>Public Email</Option.Title>
            </Option>
        </View>
    )
}