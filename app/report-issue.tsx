import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  Image,
  Platform,
  SafeAreaView,
  ScrollView,
  Alert,
} from "react-native";
import { Stack, router } from "expo-router";
import { Camera, Upload, ArrowLeft, X, User, Phone } from "lucide-react-native";
import * as ImagePicker from "expo-image-picker";


export default function ReportIssueScreen() {
  const [selectedImages, setSelectedImages] = useState<string[]>([]);
  const [description, setDescription] = useState<string>("");
  const [contactName, setContactName] = useState<string>("");
  const [contactPhone, setContactPhone] = useState<string>("");
  const [alternateContactName, setAlternateContactName] = useState<string>("");
  const [alternateContactPhone, setAlternateContactPhone] = useState<string>("");


  const pickImage = async () => {
    if (selectedImages.length >= 2) {
      Alert.alert("Maximum Images", "You can only upload up to 2 images.");
      return;
    }

    if (Platform.OS !== 'web') {
      const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
      if (status !== 'granted') {
        Alert.alert('Permission Required', 'Sorry, we need camera roll permissions to make this work!');
        return;
      }
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [4, 3],
      quality: 0.8,
    });

    if (!result.canceled) {
      setSelectedImages(prev => [...prev, result.assets[0].uri]);
    }
  };

  const takePhoto = async () => {
    if (selectedImages.length >= 2) {
      Alert.alert("Maximum Images", "You can only upload up to 2 images.");
      return;
    }

    if (Platform.OS !== 'web') {
      const { status } = await ImagePicker.requestCameraPermissionsAsync();
      if (status !== 'granted') {
        Alert.alert('Permission Required', 'Sorry, we need camera permissions to make this work!');
        return;
      }
    }

    const result = await ImagePicker.launchCameraAsync({
      allowsEditing: true,
      aspect: [4, 3],
      quality: 0.8,
    });

    if (!result.canceled) {
      setSelectedImages(prev => [...prev, result.assets[0].uri]);
    }
  };

  const removeImage = (index: number) => {
    setSelectedImages(prev => prev.filter((_, i) => i !== index));
  };

  const handleContinue = () => {
    if (selectedImages.length < 2) {
      Alert.alert("Photos Required", "Please add at least 2 photos to continue with your report.");
      return;
    }
    if (!description.trim()) {
      Alert.alert("Description Required", "Please provide a description of the issue.");
      return;
    }
    if (!contactName.trim() || !contactPhone.trim()) {
      Alert.alert("Contact Information Required", "Please provide your contact name and phone number.");
      return;
    }
    if (!alternateContactName.trim() || !alternateContactPhone.trim()) {
      Alert.alert("Alternate Contact Required", "Please provide alternate contact information.");
      return;
    }
    
    router.push({
      pathname: "/select-category",
      params: { 
        images: JSON.stringify(selectedImages), 
        description,
        contactName,
        contactPhone,
        alternateContactName,
        alternateContactPhone
      }
    });
  };

  return (
    <SafeAreaView style={styles.container}>
      <Stack.Screen 
        options={{ 
          headerShown: true,
          title: "Report New Issue",
          headerLeft: () => (
            <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
              <ArrowLeft color="#374151" size={24} />
            </TouchableOpacity>
          ),
        }} 
      />
      
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <Text style={styles.subtitle}>
          Please provide at least 2 photos and complete all required information.
        </Text>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Photos Required (Minimum 2) *</Text>
          <Text style={styles.sectionSubtitle}>
            Recommended: JPEG/PNG format, max 5MB per image
          </Text>
          
          <View style={styles.imagesContainer}>
            {selectedImages.map((image, index) => (
              <View key={`image-${index}`} style={styles.imageWrapper}>
                <Image source={{ uri: image }} style={styles.selectedImage} />
                <TouchableOpacity 
                  style={styles.removeImageButton}
                  onPress={() => removeImage(index)}
                >
                  <X color="#FFFFFF" size={16} />
                </TouchableOpacity>
              </View>
            ))}
            
            {selectedImages.length < 2 && (
              <TouchableOpacity style={styles.addImageButton} onPress={pickImage}>
                <Camera color="#9CA3AF" size={32} />
                <Text style={styles.addImageText}>Add Photo</Text>
              </TouchableOpacity>
            )}
          </View>

          <View style={styles.buttonRow}>
            <TouchableOpacity style={styles.actionButton} onPress={takePhoto}>
              <Camera color="#374151" size={20} />
              <Text style={styles.actionButtonText}>Take Photo</Text>
            </TouchableOpacity>
            
            <TouchableOpacity style={styles.actionButton} onPress={pickImage}>
              <Upload color="#374151" size={20} />
              <Text style={styles.actionButtonText}>Upload from Gallery</Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Problem Description *</Text>
          <TextInput
            style={styles.textInput}
            placeholder="Describe the issue in detail (e.g., 'Large pothole causing traffic disruption on Main Street near the library')"
            value={description}
            onChangeText={setDescription}
            multiline
            numberOfLines={4}
            textAlignVertical="top"
          />
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Contact Information *</Text>
          
          <View style={styles.inputGroup}>
            <View style={styles.inputWithIcon}>
              <User color="#6B7280" size={20} />
              <TextInput
                style={styles.textInputWithIcon}
                placeholder="Your full name"
                value={contactName}
                onChangeText={setContactName}
              />
            </View>
            
            <View style={styles.inputWithIcon}>
              <Phone color="#6B7280" size={20} />
              <TextInput
                style={styles.textInputWithIcon}
                placeholder="Your phone number"
                value={contactPhone}
                onChangeText={setContactPhone}
                keyboardType="phone-pad"
              />
            </View>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Alternate Contact Information *</Text>
          <Text style={styles.sectionSubtitle}>
            In case you&apos;re not available, workers can contact this person
          </Text>
          
          <View style={styles.inputGroup}>
            <View style={styles.inputWithIcon}>
              <User color="#6B7280" size={20} />
              <TextInput
                style={styles.textInputWithIcon}
                placeholder="Alternate contact name"
                value={alternateContactName}
                onChangeText={setAlternateContactName}
              />
            </View>
            
            <View style={styles.inputWithIcon}>
              <Phone color="#6B7280" size={20} />
              <TextInput
                style={styles.textInputWithIcon}
                placeholder="Alternate contact phone"
                value={alternateContactPhone}
                onChangeText={setAlternateContactPhone}
                keyboardType="phone-pad"
              />
            </View>
          </View>
        </View>

        <TouchableOpacity 
          style={[styles.continueButton, 
            (selectedImages.length < 2 || !description.trim() || !contactName.trim() || 
             !contactPhone.trim() || !alternateContactName.trim() || !alternateContactPhone.trim()) 
            && styles.continueButtonDisabled
          ]} 
          onPress={handleContinue}
        >
          <Text style={[styles.continueButtonText, 
            (selectedImages.length < 2 || !description.trim() || !contactName.trim() || 
             !contactPhone.trim() || !alternateContactName.trim() || !alternateContactPhone.trim()) 
            && styles.continueButtonTextDisabled
          ]}>
            Continue to Category Selection
          </Text>
        </TouchableOpacity>
      </ScrollView>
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
  subtitle: {
    fontSize: 16,
    color: "#6B7280",
    textAlign: "center",
    marginBottom: 24,
    lineHeight: 22,
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: "#111827",
    marginBottom: 8,
  },
  sectionSubtitle: {
    fontSize: 14,
    color: "#6B7280",
    marginBottom: 16,
  },
  imagesContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12,
    marginBottom: 16,
  },
  imageWrapper: {
    position: "relative",
    width: 120,
    height: 120,
  },
  selectedImage: {
    width: 120,
    height: 120,
    borderRadius: 8,
  },
  removeImageButton: {
    position: "absolute",
    top: 4,
    right: 4,
    backgroundColor: "#EF4444",
    borderRadius: 12,
    width: 24,
    height: 24,
    justifyContent: "center",
    alignItems: "center",
  },
  addImageButton: {
    width: 120,
    height: 120,
    borderWidth: 2,
    borderColor: "#E5E7EB",
    borderStyle: "dashed",
    borderRadius: 8,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#F9FAFB",
  },
  addImageText: {
    fontSize: 12,
    color: "#9CA3AF",
    marginTop: 4,
  },
  buttonRow: {
    flexDirection: "row",
    gap: 12,
  },
  actionButton: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderWidth: 1,
    borderColor: "#D1D5DB",
    borderRadius: 8,
    gap: 8,
  },
  actionButtonText: {
    fontSize: 14,
    color: "#374151",
    fontWeight: "500",
  },
  textInput: {
    borderWidth: 1,
    borderColor: "#D1D5DB",
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    color: "#111827",
    backgroundColor: "#F9FAFB",
    minHeight: 100,
  },
  inputGroup: {
    gap: 12,
  },
  inputWithIcon: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#D1D5DB",
    borderRadius: 8,
    paddingHorizontal: 12,
    backgroundColor: "#F9FAFB",
  },
  textInputWithIcon: {
    flex: 1,
    paddingVertical: 12,
    paddingLeft: 12,
    fontSize: 16,
    color: "#111827",
  },
  continueButton: {
    backgroundColor: "#8BC34A",
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 7,
    marginBottom: 70,
  },
  continueButtonDisabled: {
    backgroundColor: "#D1D5DB",
  },
  continueButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "600",
  },
  continueButtonTextDisabled: {
    color: "#9CA3AF",
  },
});