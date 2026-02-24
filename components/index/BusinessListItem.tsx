import { View, TouchableOpacity, Text } from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function BusinessListItem({ item }) {
  return (
    <TouchableOpacity
      activeOpacity={0.85}
      className="bg-white rounded-2xl p-4 mb-3 border border-gray-100 shadow-sm flex-row items-center"
    >
      <View className="flex-1">
        <View className="flex-row justify-between items-center mb-1">
          <Text className="text-base font-bold text-gray-900" numberOfLines={1}>
            {item.name}
          </Text>
          <View
            className={`px-2 py-0.5 rounded-full ${
              item.isOpen ? "bg-green-100" : "bg-red-100"
            }`}
          >
            <Text
              className={`text-[10px] font-bold ${
                item.isOpen ? "text-green-600" : "text-red-600"
              }`}
            >
              {item.isOpen ? "OPEN" : "CLOSED"}
            </Text>
          </View>
        </View>

        <View className="flex-row items-center space-x-1 mb-1">
          <Text className="text-xs text-gray-400">{item.category}</Text>
          <Text className="text-xs text-gray-300">·</Text>
          <Ionicons name="star" size={11} color="#facc15" />
          <Text className="text-xs font-semibold text-gray-700">{item.rating}</Text>
          <Text className="text-xs text-gray-300">·</Text>
          <Text className="text-xs text-gray-400">{item.distance}</Text>
        </View>

        <View className="flex-row items-center space-x-1">
          <Ionicons name="people-outline" size={13} color="#9ca3af" />
          <Text className="text-xs text-gray-500">{item.queue} in queue</Text>
        </View>
      </View>

      <Ionicons name="chevron-forward" size={16} color="#d1d5db" />
    </TouchableOpacity>
  );
}