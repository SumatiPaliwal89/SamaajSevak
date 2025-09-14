import { useState, useEffect } from "react";
import { mockReports } from "@/mocks/report";
import type { Report, TrendingIssue, MapReport } from "@/types/report";

export function useReports() {
  const [reports, setReports] = useState<Report[]>([]);
  const [trendingIssues, setTrendingIssues] = useState<TrendingIssue[]>([]);
  const [recentReports, setRecentReports] = useState<Report[]>([]);
  const [userReports, setUserReports] = useState<Report[]>([]);
  const [mapReports, setMapReports] = useState<MapReport[]>([]);

  useEffect(() => {
    const { trending, recent, user, map } = mockReports;
    setTrendingIssues(trending);
    setRecentReports(recent);
    setUserReports(user);
    setMapReports(map);
  }, []);

  return {
    reports,
    trendingIssues,
    recentReports,
    userReports,
    mapReports,
  };
}