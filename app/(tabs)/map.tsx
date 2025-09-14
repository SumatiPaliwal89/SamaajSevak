import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from "react-native";
import { Bell } from "lucide-react-native";
import { useReports } from "@/hooks/useReport";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function MapScreen() {
  const { mapReports } = useReports();
  const [selectedFilter, setSelectedFilter] = useState<string>("all");
  const insets = useSafeAreaInsets();

  const filters = [
    { id: "all", label: "All Issues", color: "#8BC34A" },
    { id: "road_damage", label: "Road Damage", color: "#8BC34A" },
    { id: "construction", label: "Construction", color: "#6B7280" },
    { id: "environment", label: "Environment", color: "#10B981" },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "resolved":
        return "#10B981";
      case "in_progress":
        return "#F59E0B";
      case "pending":
        return "#8B5CF6";
      case "ongoing":
        return "#EF4444";
      default:
        return "#6B7280";
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case "resolved":
        return "Resolved";
      case "in_progress":
        return "In Progress";
      case "pending":
        return "Pending";
      case "ongoing":
        return "Ongoing";
      default:
        return "Reported";
    }
  };

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Community Map</Text>
        <TouchableOpacity style={styles.iconButton}>
          <Bell color="#374151" size={24} />
        </TouchableOpacity>
      </View>

      <View style={styles.filtersContainer}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.filtersScroll}>
          {filters.map((filter) => (
            <TouchableOpacity
              key={filter.id}
              style={[
                styles.filterChip,
                selectedFilter === filter.id && { backgroundColor: filter.color },
              ]}
              onPress={() => setSelectedFilter(filter.id)}
            >
              <Text
                style={[
                  styles.filterText,
                  selectedFilter === filter.id && styles.filterTextActive,
                ]}
              >
                {filter.label}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      <View style={styles.mapContainer}>
        <View style={styles.mapPlaceholder}>
          <Text style={styles.mapPlaceholderText}>Interactive Map View</Text>
          <Text style={styles.mapSubtext}>
            Map integration with react-native-maps would go here
          </Text>
        </View>

        {mapReports.map((report) => (
          <View
            key={report.id}
            style={[
              styles.mapPin,
              {
                top: report.coordinates.y,
                left: report.coordinates.x,
                backgroundColor: getStatusColor(report.status),
              },
            ]}
          >
            <View style={styles.pinTooltip}>
              <Text style={styles.pinStatus}>{getStatusText(report.status)}</Text>
              <Text style={styles.pinTitle}>{report.title}</Text>
              <Text style={styles.pinCategory}>{report.category}</Text>
            </View>
          </View>
        ))}
      </View>

      <View style={styles.legendContainer}>
        <Text style={styles.legendTitle}>Legend</Text>
        <View style={styles.legendItems}>
          <View style={styles.legendItem}>
            <View style={[styles.legendDot, { backgroundColor: "#6B7280" }]} />
            <Text style={styles.legendText}>Reported</Text>
          </View>
          <View style={styles.legendItem}>
            <View style={[styles.legendDot, { backgroundColor: "#F59E0B" }]} />
            <Text style={styles.legendText}>In Progress</Text>
          </View>
          <View style={styles.legendItem}>
            <View style={[styles.legendDot, { backgroundColor: "#10B981" }]} />
            <Text style={styles.legendText}>Resolved</Text>
          </View>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F9FAFB",
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingVertical: 16,
    backgroundColor: "#FFFFFF",
    borderBottomWidth: 1,
    borderBottomColor: "#E5E7EB",
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: "600",
    color: "#111827",
  },
  iconButton: {
    padding: 4,
  },
  filtersContainer: {
    backgroundColor: "#FFFFFF",
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#E5E7EB",
  },
  filtersScroll: {
    paddingHorizontal: 20,
  },
  filterChip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: "#F3F4F6",
    marginRight: 12,
  },
  filterText: {
    fontSize: 14,
    color: "#6B7280",
    fontWeight: "500",
  },
  filterTextActive: {
    color: "#FFFFFF",
  },
  mapContainer: {
    flex: 1,
    position: "relative",
  },
  mapPlaceholder: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#E5E7EB",
    margin: 20,
    borderRadius: 12,
  },
  mapPlaceholderText: {
    fontSize: 18,
    fontWeight: "600",
    color: "#6B7280",
    marginBottom: 8,
  },
  mapSubtext: {
    fontSize: 14,
    color: "#9CA3AF",
    textAlign: "center",
  },
  mapPin: {
    position: "absolute",
    width: 12,
    height: 12,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: "#FFFFFF",
  },
  pinTooltip: {
    position: "absolute",
    bottom: 16,
    left: -60,
    backgroundColor: "#FFFFFF",
    padding: 8,
    borderRadius: 8,
    minWidth: 120,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  pinStatus: {
    fontSize: 10,
    fontWeight: "600",
    color: "#8BC34A",
    marginBottom: 2,
  },
  pinTitle: {
    fontSize: 12,
    fontWeight: "600",
    color: "#111827",
    marginBottom: 2,
  },
  pinCategory: {
    fontSize: 10,
    color: "#6B7280",
  },
  legendContainer: {
    backgroundColor: "#FFFFFF",
    padding: 20,
    borderTopWidth: 1,
    borderTopColor: "#E5E7EB",
  },
  legendTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#111827",
    marginBottom: 12,
  },
  legendItems: {
    flexDirection: "row",
    justifyContent: "space-around",
  },
  legendItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  legendDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  legendText: {
    fontSize: 12,
    color: "#6B7280",
  },
});