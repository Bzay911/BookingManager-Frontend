import { TouchableOpacity, View, Text } from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function FeaturedCard({ item }) {
  return (
    <TouchableOpacity
      activeOpacity={0.85}
      className="w-44 bg-white rounded-2xl p-4 mr-3 border border-gray-100 shadow-sm"
    >
      <View className="flex-row justify-between items-center mb-2">
        <Text className="text-xs font-semibold text-gray-500">{item.category}</Text>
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

      <Text className="text-sm font-bold text-gray-900 mb-1" numberOfLines={1}>
        {item.name}
      </Text>

      <View className="flex-row items-center mb-2 space-x-1">
        <Ionicons name="star" size={12} color="#facc15" />
        <Text className="text-xs font-semibold text-gray-700">{item.rating}</Text>
        <Text className="text-xs text-gray-300">·</Text>
        <Text className="text-xs text-gray-400">{item.distance}</Text>
      </View>

      <View className="flex-row items-center space-x-1 mb-3">
        <Ionicons name="people-outline" size={13} color="#9ca3af" />
        <Text className="text-xs text-gray-500">{item.queue} in queue</Text>
      </View>

      <TouchableOpacity className="bg-gray-900 py-2 rounded-xl items-center">
        <Text className="text-white text-xs font-bold">View</Text>
      </TouchableOpacity>
    </TouchableOpacity>
  );
}