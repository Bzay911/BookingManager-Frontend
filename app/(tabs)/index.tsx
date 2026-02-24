import { useState } from "react";
import {
  View,
  Text,
  TextInput,
  FlatList,
  ScrollView,
  TouchableOpacity,
  StatusBar,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import FeaturedCard from "@/components/index/FeaturedCard";
import BusinessListItem from "@/components/index/BusinessListItem";

const MOCK_BUSINESSES = [
  { id: "1", name: "Fade & Glory", category: "Barber", rating: 4.9, distance: "0.3 km", queue: 2, isOpen: true },
  { id: "2", name: "Serenity Nails", category: "Salon", rating: 4.8, distance: "0.7 km", queue: 0, isOpen: true },
  { id: "3", name: "QuickFix Auto", category: "Mechanic", rating: 4.7, distance: "1.2 km", queue: 6, isOpen: true },
  { id: "4", name: "ClearSkin Clinic", category: "Clinic", rating: 4.9, distance: "1.8 km", queue: 2, isOpen: false },
  { id: "5", name: "The Grooming Den", category: "Barber", rating: 4.6, distance: "2.1 km", queue: 1, isOpen: true },
  { id: "6", name: "Zen Flow Spa", category: "Salon", rating: 5.0, distance: "2.6 km", queue: 4, isOpen: true },
];

const FILTERS = ["All", "Barber", "Salon", "Mechanic", "Clinic"];

export default function HomeScreen() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [search, setSearch] = useState("");

  const filtered = MOCK_BUSINESSES.filter(
    (b) =>
      (activeFilter === "All" || b.category === activeFilter) &&
      b.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <View className="flex-1 bg-gray-50">
      <StatusBar barStyle="dark-content" backgroundColor="#f9fafb" />

      <FlatList
        data={filtered}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 100, paddingHorizontal: 20 }}
        renderItem={({ item }) => <BusinessListItem item={item} />}
        ListEmptyComponent={
          <View className="items-center pt-16">
            <Text className="text-sm text-gray-400">No businesses found</Text>
          </View>
        }
        ListHeaderComponent={
          <View>
            {/* Header */}
            <View className="flex-row justify-between items-center pt-14 mb-5">
              <View>
                <Text className="text-md text-gray-400 mb-0.5">
                  Welcome user
                </Text>
                <Text className="text-2xl font-extrabold text-gray-900">
                  Anonymous
                </Text>
              </View>
              <TouchableOpacity className="w-11 h-11 rounded-xl bg-white items-center justify-center border border-gray-200">
                <Ionicons name="notifications-outline" size={20} color="#111827" />
              </TouchableOpacity>
            </View>

            {/* Search */}
            <View className="flex-row items-center bg-white rounded-xl px-4 py-3 border border-gray-200 mb-4">
              <Ionicons name="search-outline" size={18} color="#9ca3af" />
              <TextInput
                placeholder="Search businesses..."
                placeholderTextColor="#9ca3af"
                value={search}
                onChangeText={setSearch}
                className="flex-1 ml-2 text-sm text-gray-900"
              />
            </View>

            {/* Filters */}
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              className="mb-6"
            >
              {FILTERS.map((f) => {
                const active = activeFilter === f;
                return (
                  <TouchableOpacity
                    key={f}
                    onPress={() => setActiveFilter(f)}
                    className={`px-4 py-2 rounded-full mr-2 border ${
                      active
                        ? "bg-gray-900 border-gray-900"
                        : "bg-white border-gray-200"
                    }`}
                  >
                    <Text
                      className={`text-sm font-semibold ${
                        active ? "text-white" : "text-gray-700"
                      }`}
                    >
                      {f}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </ScrollView>

            {/* Popular */}
            <Text className="text-lg font-extrabold text-gray-900 mb-3">
              Popular Near You
            </Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} className="mb-7 p-2">
              {MOCK_BUSINESSES.map((item) => (
                <FeaturedCard key={item.id} item={item} />
              ))}
            </ScrollView>

            {/* Nearby */}
            <Text className="text-lg font-extrabold text-gray-900 mb-3">
              Nearby ({filtered.length})
            </Text>
          </View>
        }
      />
    </View>
  );
}