import { useReports } from "@/hooks/useReport";
import { Bell, MapPin, MessageCircle, Star, X } from "lucide-react-native";
import React, { useState } from "react";
import {
  Alert,
  Modal,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

type ChatStep = 'select_report' | 'select_issue' | 'submitted';
type FeedbackStep = 'rating' | 'behavior' | 'submitted';

export default function TrackingScreen() {
  const { userReports } = useReports();
  const insets = useSafeAreaInsets();
  const [showChatbot, setShowChatbot] = useState<boolean>(false);
  const [showFeedback, setShowFeedback] = useState<boolean>(false);
  const [selectedReportForChat, setSelectedReportForChat] = useState<string | null>(null);
  const [selectedReportForFeedback, setSelectedReportForFeedback] = useState<string | null>(null);
  const [chatStep, setChatStep] = useState<ChatStep>('select_report');
  const [feedbackStep, setFeedbackStep] = useState<FeedbackStep>('rating');
  const [satisfactionRating, setSatisfactionRating] = useState<number>(0);
  const [workerBehaviorRating, setWorkerBehaviorRating] = useState<number>(0);

  const getStatusColor = (status: string) => {
    switch (status) {
      case "resolved":
        return "#10B981";
      case "in_progress":
        return "#F59E0B";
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
      default:
        return "Reported";
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "resolved":
        return "✓";
      case "in_progress":
        return "↻";
      default:
        return "○";
    }
  };

  const handleChatbotOpen = () => {
    setShowChatbot(true);
    setChatStep('select_report');
    setSelectedReportForChat(null);
  };

  const handleFeedbackOpen = (reportId: string) => {
    setSelectedReportForFeedback(reportId);
    setShowFeedback(true);
    setFeedbackStep('rating');
    setSatisfactionRating(0);
    setWorkerBehaviorRating(0);
  };

  const handleChatSubmit = (issueType: string) => {
    if (!issueType.trim() || issueType.length > 100) return;
    const sanitizedIssue = issueType.trim();
    console.log('Reopening report:', selectedReportForChat, 'Issue:', sanitizedIssue);
    setChatStep('submitted');
    setTimeout(() => {
      setShowChatbot(false);
      Alert.alert('Request Submitted', 'Your request to reopen the complaint has been submitted. Our team will review it shortly.');
    }, 1500);
  };

  const handleFeedbackSubmit = () => {
    console.log('Feedback submitted:', {
      reportId: selectedReportForFeedback,
      satisfaction: satisfactionRating,
      workerBehavior: workerBehaviorRating
    });
    setFeedbackStep('submitted');
    setTimeout(() => {
      setShowFeedback(false);
      Alert.alert('Thank You!', 'Your feedback has been submitted successfully.');
    }, 1500);
  };

  const renderChatbot = () => {
    if (chatStep === 'select_report') {
      return (
        <View style={styles.chatContent}>
          <Text style={styles.chatTitle}>Which complaint do you want to reopen?</Text>
          {userReports.filter(r => r.status === 'resolved').map((report) => (
            <TouchableOpacity 
              key={report.id} 
              style={styles.chatOption}
              onPress={() => {
                setSelectedReportForChat(report.id);
                setChatStep('select_issue');
              }}
            >
              <Text style={styles.chatOptionText}>{report.title}</Text>
              <Text style={styles.chatOptionSubtext}>{report.location}</Text>
            </TouchableOpacity>
          ))}
        </View>
      );
    }

    if (chatStep === 'select_issue') {
      const issueOptions = [
        'Problem not solved completely',
        'Issue has reoccurred',
        'Poor quality of work',
        'Additional damage caused',
        'Other concerns'
      ];

      return (
        <View style={styles.chatContent}>
          <Text style={styles.chatTitle}>What is the issue with the resolved complaint?</Text>
          {issueOptions.map((option, index) => (
            <TouchableOpacity 
              key={`issue-${index}`} 
              style={styles.chatOption}
              onPress={() => {
                if (!option.trim() || option.length > 100) return;
                handleChatSubmit(option);
              }}
            >
              <Text style={styles.chatOptionText}>{option}</Text>
            </TouchableOpacity>
          ))}
        </View>
      );
    }

    return (
      <View style={styles.chatContent}>
        <Text style={styles.chatTitle}>Request Submitted!</Text>
        <Text style={styles.chatSubtitle}>Our team will review your request and get back to you soon.</Text>
      </View>
    );
  };

  const renderFeedback = () => {
    if (feedbackStep === 'rating') {
      return (
        <View style={styles.feedbackContent}>
          <Text style={styles.feedbackTitle}>How satisfied are you with the solution?</Text>
          <View style={styles.starsContainer}>
            {[1, 2, 3, 4, 5].map((star) => (
              <TouchableOpacity 
                key={star} 
                onPress={() => {
                  if (typeof star !== 'number' || star < 1 || star > 5) return;
                  setSatisfactionRating(star);
                }}
              >
                <Star 
                  color={star <= satisfactionRating ? "#FFD700" : "#D1D5DB"} 
                  fill={star <= satisfactionRating ? "#FFD700" : "transparent"}
                  size={32} 
                />
              </TouchableOpacity>
            ))}
          </View>
          <TouchableOpacity 
            style={[styles.feedbackButton, satisfactionRating === 0 && styles.feedbackButtonDisabled]}
            onPress={() => satisfactionRating > 0 && setFeedbackStep('behavior')}
            disabled={satisfactionRating === 0}
          >
            <Text style={styles.feedbackButtonText}>Next</Text>
          </TouchableOpacity>
        </View>
      );
    }

    if (feedbackStep === 'behavior') {
      return (
        <View style={styles.feedbackContent}>
          <Text style={styles.feedbackTitle}>How was the worker&apos;s behavior?</Text>
          <View style={styles.starsContainer}>
            {[1, 2, 3, 4, 5].map((star) => (
              <TouchableOpacity 
                key={star} 
                onPress={() => {
                  if (typeof star !== 'number' || star < 1 || star > 5) return;
                  setWorkerBehaviorRating(star);
                }}
              >
                <Star 
                  color={star <= workerBehaviorRating ? "#FFD700" : "#D1D5DB"} 
                  fill={star <= workerBehaviorRating ? "#FFD700" : "transparent"}
                  size={32} 
                />
              </TouchableOpacity>
            ))}
          </View>
          <TouchableOpacity 
            style={[styles.feedbackButton, workerBehaviorRating === 0 && styles.feedbackButtonDisabled]}
            onPress={() => workerBehaviorRating > 0 && handleFeedbackSubmit()}
            disabled={workerBehaviorRating === 0}
          >
            <Text style={styles.feedbackButtonText}>Submit Feedback</Text>
          </TouchableOpacity>
        </View>
      );
    }

    return (
      <View style={styles.feedbackContent}>
        <Text style={styles.feedbackTitle}>Thank You!</Text>
        <Text style={styles.feedbackSubtitle}>Your feedback helps us improve our service quality.</Text>
      </View>
    );
  };

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>My Reports</Text>
        <View style={styles.headerActions}>
          <TouchableOpacity style={styles.iconButton} onPress={handleChatbotOpen}>
            <MessageCircle color="#8BC34A" size={24} />
          </TouchableOpacity>
          <TouchableOpacity style={styles.iconButton}>
            <Bell color="#374151" size={24} />
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>My Submissions</Text>
            <TouchableOpacity onPress={handleChatbotOpen} style={styles.chatbotButton}>
              <MessageCircle color="#8BC34A" size={16} />
              <Text style={styles.chatbotButtonText}>Need Help?</Text>
            </TouchableOpacity>
          </View>
          
          {userReports.map((report) => (
            <View key={report.id} style={styles.reportCard}>
              <View style={styles.reportHeader}>
                <Text style={styles.reportTitle}>{report.title}</Text>
                <Text style={styles.reportDate}>{report.date}</Text>
              </View>
              
              <Text style={styles.reportCategory}>{report.category}</Text>
              
              <Text style={styles.reportDescription} numberOfLines={2}>
                {report.description}
              </Text>
              
              <View style={styles.reportFooter}>
                <View style={styles.statusContainer}>
                  <Text style={styles.statusIcon}>{getStatusIcon(report.status)}</Text>
                  <Text style={[styles.statusText, { color: getStatusColor(report.status) }]}>
                    {getStatusText(report.status)}
                  </Text>
                </View>
                
                <View style={styles.locationContainer}>
                  <MapPin color="#9CA3AF" size={12} />
                  <Text style={styles.locationText}>{report.location}</Text>
                </View>
              </View>
              
              {report.status === 'resolved' && (
                <TouchableOpacity 
                  style={styles.feedbackButton}
                  onPress={() => handleFeedbackOpen(report.id)}
                >
                  <Star color="#8BC34A" size={16} />
                  <Text style={styles.feedbackButtonText}>Give Feedback</Text>
                </TouchableOpacity>
              )}
            </View>
          ))}
        </View>
      </ScrollView>

      <Modal visible={showChatbot} transparent animationType="slide">
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Reopen Complaint</Text>
              <TouchableOpacity onPress={() => setShowChatbot(false)}>
                <X color="#6B7280" size={24} />
              </TouchableOpacity>
            </View>
            {renderChatbot()}
          </View>
        </View>
      </Modal>

      <Modal visible={showFeedback} transparent animationType="slide">
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Feedback</Text>
              <TouchableOpacity onPress={() => setShowFeedback(false)}>
                <X color="#6B7280" size={24} />
              </TouchableOpacity>
            </View>
            {renderFeedback()}
          </View>
        </View>
      </Modal>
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
  headerActions: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  iconButton: {
    padding: 4,
  },
  content: {
    flex: 1,
    paddingTop: 20,
  },
  section: {
    paddingHorizontal: 20,
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: "#111827",
  },
  chatbotButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    paddingHorizontal: 12,
    paddingVertical: 6,
    backgroundColor: "#F0F9FF",
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#8BC34A",
  },
  chatbotButtonText: {
    fontSize: 12,
    color: "#8BC34A",
    fontWeight: "500",
  },
  reportCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  reportHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 8,
  },
  reportTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#111827",
    flex: 1,
    marginRight: 12,
  },
  reportDate: {
    fontSize: 12,
    color: "#9CA3AF",
  },
  reportCategory: {
    fontSize: 12,
    color: "#6B7280",
    fontWeight: "500",
    marginBottom: 8,
  },
  reportDescription: {
    fontSize: 14,
    color: "#6B7280",
    lineHeight: 18,
    marginBottom: 12,
  },
  reportFooter: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },
  statusContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  statusIcon: {
    fontSize: 12,
    fontWeight: "600",
  },
  statusText: {
    fontSize: 12,
    fontWeight: "600",
  },
  locationContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  locationText: {
    fontSize: 12,
    color: "#9CA3AF",
  },
  feedbackButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
    paddingVertical: 8,
    paddingHorizontal: 12,
    backgroundColor: "#F0F9FF",
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#8BC34A",
  },
  feedbackButtonText: {
    fontSize: 14,
    color: "#8BC34A",
    fontWeight: "500",
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    justifyContent: "flex-end",
  },
  modalContent: {
    backgroundColor: "#FFFFFF",
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    maxHeight: "80%",
  },
  modalHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: "#E5E7EB",
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: "#111827",
  },
  chatContent: {
    padding: 20,
  },
  chatTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#111827",
    marginBottom: 16,
  },
  chatSubtitle: {
    fontSize: 14,
    color: "#6B7280",
    textAlign: "center",
    marginTop: 8,
  },
  chatOption: {
    padding: 16,
    backgroundColor: "#F9FAFB",
    borderRadius: 8,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },
  chatOptionText: {
    fontSize: 14,
    fontWeight: "500",
    color: "#111827",
  },
  chatOptionSubtext: {
    fontSize: 12,
    color: "#6B7280",
    marginTop: 4,
  },
  feedbackContent: {
    padding: 20,
    alignItems: "center",
  },
  feedbackTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#111827",
    marginBottom: 20,
    textAlign: "center",
  },
  feedbackSubtitle: {
    fontSize: 14,
    color: "#6B7280",
    textAlign: "center",
    marginTop: 8,
  },
  starsContainer: {
    flexDirection: "row",
    gap: 8,
    marginBottom: 24,
  },
  feedbackButtonDisabled: {
    backgroundColor: "#D1D5DB",
  },
});