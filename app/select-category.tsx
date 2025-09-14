import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  Alert,
} from "react-native";
import { Stack, router, useLocalSearchParams } from "expo-router";
import { ArrowLeft, Construction, Trash2, Lightbulb, Car, MoreHorizontal } from "lucide-react-native";

export default function SelectCategoryScreen() {
  const params = useLocalSearchParams<{ 
    images: string; 
    description: string;
    contactName: string;
    contactPhone: string;
    alternateContactName: string;
    alternateContactPhone: string;
  }>();
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const categories = [
    { id: "potholes", label: "Potholes", icon: Construction },
    { id: "garbage_disposal", label: "Garbage Disposal", icon: Trash2 },
    { id: "street_light", label: "Street Light", icon: Lightbulb },
    { id: "road_blockage", label: "Road Blockage", icon: Car },
    { id: "others", label: "Others", icon: MoreHorizontal },
  ];

  const handleSubmit = () => {
    if (!selectedCategory) {
      Alert.alert("Category Required", "Please select a category for your report.");
      return;
    }

    console.log('Report Data:', {
      images: params.images ? JSON.parse(params.images) : [],
      description: params.description,
      category: selectedCategory,
      contactName: params.contactName,
      contactPhone: params.contactPhone,
      alternateContactName: params.alternateContactName,
      alternateContactPhone: params.alternateContactPhone,
    });

    Alert.alert(
      "Report Submitted",
      "Thank you! Your complaint has been submitted successfully. You can track its progress in the Track Complaint Status section.",
      [
        {
          text: "OK",
          onPress: () => router.push("/(tabs)/home"),
        },
      ]
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <Stack.Screen 
        options={{ 
          headerShown: true,
          title: "Select Category",
          headerLeft: () => (
            <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
              <ArrowLeft color="#374151" size={24} />
            </TouchableOpacity>
          ),
        }} 
      />
      
      <View style={styles.content}>
        <Text style={styles.title}>Select Complaint Category</Text>
        
        <View style={styles.categoriesGrid}>
          {categories.map((category) => {
            const IconComponent = category.icon;
            const isSelected = selectedCategory === category.id;
            
            return (
              <TouchableOpacity
                key={category.id}
                style={[styles.categoryCard, isSelected && styles.categoryCardSelected]}
                onPress={() => setSelectedCategory(category.id)}
              >
                <IconComponent 
                  color={isSelected ? "#8BC34A" : "#6B7280"} 
                  size={32} 
                />
                <Text style={[styles.categoryLabel, isSelected && styles.categoryLabelSelected]}>
                  {category.label}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>

        <TouchableOpacity 
          style={[styles.submitButton, !selectedCategory && styles.submitButtonDisabled]} 
          onPress={handleSubmit}
          disabled={!selectedCategory}
        >
          <Text style={[styles.submitButtonText, !selectedCategory && styles.submitButtonTextDisabled]}>
            Submit Complaint
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },
  backButton: {
    padding: 8,
    marginLeft: -8,
  },
  content: {
    flex: 1,
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: "700",
    color: "#111827",
    marginBottom: 32,
  },
  categoriesGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 16,
    marginBottom: 32,
  },
  categoryCard: {
    width: "47%",
    aspectRatio: 1,
    backgroundColor: "#F9FAFB",
    borderWidth: 2,
    borderColor: "#E5E7EB",
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
    padding: 16,
  },
  categoryCardSelected: {
    borderColor: "#8BC34A",
    backgroundColor: "#F0F9FF",
  },
  categoryLabel: {
    fontSize: 14,
    fontWeight: "600",
    color: "#6B7280",
    textAlign: "center",
    marginTop: 12,
  },
  categoryLabelSelected: {
    color: "#8BC34A",
  },
  submitButton: {
    backgroundColor: "#8BC34A",
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 60,
  },
  submitButtonDisabled: {
    backgroundColor: "#D1D5DB",
  },
  submitButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "600",
  },
  submitButtonTextDisabled: {
    color: "#9CA3AF",
  },
});