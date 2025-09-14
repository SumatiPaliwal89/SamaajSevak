import { useReports } from "@/hooks/useReport"
import { router } from "expo-router"
import { Bell, Calendar, CheckCircle, Clock, MapPin, Plus, Users } from "lucide-react-native"
import { useEffect, useState } from "react"
import { Dimensions, Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native"
import { useSafeAreaInsets } from "react-native-safe-area-context"

const { width } = Dimensions.get("window")

export default function HomeScreen() {
  const { recentReports } = useReports()
  const insets = useSafeAreaInsets()
  const [currentSlide, setCurrentSlide] = useState(0)

  const userName = "Rajesh" // This would come from user context/auth

  const statistics = [
    {
      icon: <Calendar color="#FFFFFF" size={24} />,
      title: "Problems Solved Today",
      value: "47",
      subtitle: "Issues resolved in last 24 hours",
    },
    {
      icon: <CheckCircle color="#FFFFFF" size={24} />,
      title: "Total Problems Solved",
      value: "2,847",
      subtitle: "Since platform launch",
    },
    {
      icon: <Users color="#FFFFFF" size={24} />,
      title: "Happy Citizens",
      value: "15,234",
      subtitle: "Satisfied community members",
    },
  ]

  const happyPeople = [
    {
      id: 1,
      name: "Priya Sharma",
      image: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=facearea&w=256&h=256&facepad=2&q=80",
      testimonial: "Road pothole fixed in 2 days!",
      location: "Sector 15, Noida",
    },
    {
      id: 2,
      name: "Amit Kumar",
      image: "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?auto=format&fit=facearea&w=256&h=256&facepad=2&q=80",
      testimonial: "Street light issue resolved quickly",
      location: "MG Road, Delhi",
    },
    {
      id: 3,
      name: "Sunita Devi",
      image: "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?auto=format&fit=facearea&w=256&h=256&facepad=2&q=80",
      testimonial: "Water supply problem solved",
      location: "Lajpat Nagar, Delhi",
    },
    {
      id: 4,
      name: "Vikash Singh",
      image: "https://images.unsplash.com/photo-1511367461989-f85a21fda167?auto=format&fit=facearea&w=256&h=256&facepad=2&q=80",
      testimonial: "Garbage collection improved",
      location: "Vasant Kunj, Delhi",
    },
  ]

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % statistics.length)
    }, 3000)
    return () => clearInterval(interval)
  }, [])

  const getStatusColor = (status: string) => {
    switch (status) {
      case "resolved":
        return "#10B981"
      case "in_progress":
        return "#F59E0B"
      default:
        return "#6B7280"
    }
  }

  const getStatusText = (status: string) => {
    switch (status) {
      case "resolved":
        return "Resolved"
      case "in_progress":
        return "In Progress"
      default:
        return "Reported"
    }
  }

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>SamaajSevak</Text>
        <View style={styles.headerIcons}>
          <TouchableOpacity style={styles.iconButton}>
            <Bell color="#374151" size={24} />
          </TouchableOpacity>
          <View style={styles.profileIcon}>
            <View style={styles.profileDot} />
          </View>
        </View>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.welcomeSection}>
          <Text style={styles.welcomeTitle}>Welcome {userName} </Text>
          <Text style={styles.welcomeSubtitle}>Your platform to report and track local issues.</Text>

          <TouchableOpacity style={styles.reportButton} onPress={() => router.push("/report-issue")}>
            <Plus color="#FFFFFF" size={20} />
            <Text style={styles.reportButtonText}>Report New Issue</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.communityHeroSection}>
          <Image source={require("@/assets/images/citizens.png")} style={styles.communityHeroImage} />
          <View style={styles.heroOverlay}>
            <View style={styles.statisticsSlider}>
              <View style={styles.statisticsOverlayCard}>
                <View style={styles.statisticsIcon}>{statistics[currentSlide].icon}</View>
                <Text style={styles.statisticsValue}>{statistics[currentSlide].value}</Text>
                <Text style={styles.statisticsTitle}>{statistics[currentSlide].title}</Text>
                <Text style={styles.statisticsSubtitle}>{statistics[currentSlide].subtitle}</Text>
              </View>

              <View style={styles.slideIndicators}>
                {statistics.map((_, index) => (
                  <View
                    key={index}
                    style={[
                      styles.slideIndicator,
                      { backgroundColor: index === currentSlide ? "#FFFFFF" : "rgba(255,255,255,0.5)" },
                    ]}
                  />
                ))}
              </View>
            </View>
          </View>
        </View>

        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Satisfied Citizens</Text>
            <TouchableOpacity>
              <Text style={styles.viewAllText}>View All</Text>
            </TouchableOpacity>
          </View>

          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.happyPeopleScroll}>
            {happyPeople.map((person) => (
              <TouchableOpacity key={person.id} style={styles.happyPersonCard}>
                <Image source={{ uri: person.image }} style={styles.happyPersonImage} />
                <View style={styles.happyPersonContent}>
                  <Text style={styles.happyPersonName}>{person.name}</Text>
                  <Text style={styles.happyPersonTestimonial} numberOfLines={2}>
                    "{person.testimonial}"
                  </Text>
                  <View style={styles.locationRow}>
                    <MapPin color="#9CA3AF" size={12} />
                    <Text style={styles.happyPersonLocation}>{person.location}</Text>
                  </View>
                </View>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Recent Community Reports</Text>
            <TouchableOpacity>
              <Text style={styles.viewAllText}>View All</Text>
            </TouchableOpacity>
          </View>

          {recentReports.map((report) => (
            <TouchableOpacity key={report.id} style={styles.reportCard}>
              <Image source={{ uri: report.image }} style={styles.reportImage} />
              <View style={styles.reportContent}>
                <Text style={styles.reportTitle}>{report.title}</Text>
                <View style={[styles.statusBadge, { backgroundColor: getStatusColor(report.status) }]}>
                  <Text style={styles.statusText}>{getStatusText(report.status)}</Text>
                </View>
                <Text style={styles.reportDescription} numberOfLines={2}>
                  {report.description}
                </Text>
                <View style={styles.reportMeta}>
                  <View style={styles.locationRow}>
                    <MapPin color="#9CA3AF" size={12} />
                    <Text style={styles.metaText}>{report.location}</Text>
                  </View>
                  <View style={styles.locationRow}>
                    <Clock color="#9CA3AF" size={12} />
                    <Text style={styles.metaText}>{report.timeAgo}</Text>
                  </View>
                </View>
              </View>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </View>
  )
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
  headerIcons: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  iconButton: {
    padding: 4,
  },
  profileIcon: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: "#10B981",
    justifyContent: "center",
    alignItems: "center",
  },
  profileDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "#FFFFFF",
  },
  content: {
    flex: 1,
  },
  welcomeSection: {
    padding: 20,
    backgroundColor: "#FFFFFF",
    marginBottom: 16,
  },
  welcomeTitle: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#111827",
    textAlign: "center",
    marginBottom: 8,
  },
  welcomeSubtitle: {
    fontSize: 16,
    color: "#6B7280",
    textAlign: "center",
    marginBottom: 24,
  },
  reportButton: {
    backgroundColor: "#8BC34A",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 16,
    borderRadius: 12,
    gap: 8,
  },
  reportButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "600",
  },
  communityHeroSection: {
    marginBottom: 24,
    marginHorizontal: 20,
    borderRadius: 16,
    overflow: "hidden",
    height: 280,
    position: "relative",
  },
  communityHeroImage: {
    width: "100%",
    height: "100%",
    resizeMode: "cover",
  },
  heroOverlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "rgba(0, 0, 0, 0.4)",
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  statisticsOverlayCard: {
    alignItems: "center",
    backgroundColor: "rgba(139, 195, 74, 0.4)",
    padding: 24,
    borderRadius: 16,
    marginBottom: 16,
    minWidth: 200,
  },
  statisticsSection: {
    marginBottom: 24,
    paddingHorizontal: 20,
  },
  statisticsSlider: {
    alignItems: "center",
  },
  statisticsIcon: {
    marginBottom: 12,
  },
  statisticsValue: {
    fontSize: 36,
    fontWeight: "800",
    color: "#FFFFFF",
    marginBottom: 8,
  },
  statisticsTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: "#FFFFFF",
    textAlign: "center",
    marginBottom: 4,
  },
  statisticsSubtitle: {
    fontSize: 14,
    color: "#FFFFFF",
    opacity: 0.9,
    textAlign: "center",
  },
  slideIndicators: {
    flexDirection: "row",
    gap: 8,
  },
  slideIndicator: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  section: {
    marginBottom: 24,
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: "#111827",
  },
  viewAllText: {
    fontSize: 14,
    color: "#8BC34A",
    fontWeight: "500",
  },
  happyPeopleScroll: {
    paddingLeft: 20,
    paddingBottom: 8,
  },
  happyPersonCard: {
    width: 160,
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    padding: 12,
    marginRight: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  happyPersonImage: {
    width: 60,
    height: 60,
    borderRadius: 30,
    alignSelf: "center",
    marginBottom: 8,
  },
  happyPersonContent: {
    alignItems: "center",
  },
  happyPersonName: {
    fontSize: 14,
    fontWeight: "600",
    color: "#111827",
    marginBottom: 4,
    textAlign: "center",
  },
  happyPersonTestimonial: {
    fontSize: 12,
    color: "#6B7280",
    textAlign: "center",
    marginBottom: 8,
    lineHeight: 16,
  },
  happyPersonLocation: {
    fontSize: 10,
    color: "#9CA3AF",
  },
  locationRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  reportCard: {
    flexDirection: "row",
    backgroundColor: "#FFFFFF",
    marginHorizontal: 20,
    marginBottom: 12,
    borderRadius: 12,
    padding: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  reportImage: {
    width: 60,
    height: 60,
    borderRadius: 8,
    marginRight: 12,
  },
  reportContent: {
    flex: 1,
  },
  reportTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#111827",
    marginBottom: 4,
  },
  statusBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
    alignSelf: "flex-start",
    marginBottom: 4,
  },
  statusText: {
    color: "#FFFFFF",
    fontSize: 10,
    fontWeight: "600",
  },
  reportDescription: {
    fontSize: 14,
    color: "#6B7280",
    marginBottom: 8,
    lineHeight: 18,
  },
  reportMeta: {
    flexDirection: "row",
    gap: 16,
  },
  metaText: {
    fontSize: 12,
    color: "#9CA3AF",
  },
})
