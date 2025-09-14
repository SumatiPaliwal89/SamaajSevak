export interface Report {
  id: string;
  title: string;
  description: string;
  category: string;
  status: "reported" | "in_progress" | "resolved";
  location: string;
  image: string;
  timeAgo: string;
  date: string;
  userId?: string;
}

export interface TrendingIssue {
  id: string;
  title: string;
  category: string;
  location: string;
  image: string;
}

export interface MapReport {
  id: string;
  title: string;
  category: string;
  status: "reported" | "in_progress" | "resolved" | "pending" | "ongoing";
  coordinates: {
    x: number;
    y: number;
  };
}