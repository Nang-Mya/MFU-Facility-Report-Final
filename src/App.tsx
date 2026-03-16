import { AppProvider, useApp } from "@/context/AppContext";
import { ThemeProvider } from "@/context/ThemeContext";
import { LanguageProvider } from "@/context/LanguageContext";
import { LoginPage } from "@/pages/LoginPage";
import { SignupPage } from "@/pages/SignupPage";
import { StudentHome } from "@/pages/StudentHome";
import { ReportIssuePage } from "@/pages/ReportIssuePage";
import { MyIssuesPage } from "@/pages/MyIssuesPage";
import { AdminDashboard } from "@/pages/AdminDashboard";
import { AdminGuidePage } from "@/pages/AdminGuidePage";
import { StudentGuidePage } from "@/pages/StudentGuidePage";
import { AppHeader } from "@/components/AppHeader";
import { BottomNav } from "@/components/BottomNav";

function AppContent() {
  const { role, currentView } = useApp();

  if (!role) {
    if (currentView === "signup") {
      return <SignupPage />;
    }
    return <LoginPage />;
  }

  // Guide pages have their own headers, so don't show AppHeader
  const showHeader = currentView !== "guide";

  return (
    <div className="min-h-screen bg-background">
      {showHeader && <AppHeader />}
      {role === "student" && currentView === "home" && <StudentHome />}
      {role === "student" && currentView === "report" && <ReportIssuePage />}
      {role === "student" && currentView === "myissues" && <MyIssuesPage />}
      {role === "student" && currentView === "guide" && <StudentGuidePage />}
      {role === "admin" && currentView === "admin" && <AdminDashboard />}
      {role === "admin" && currentView === "guide" && <AdminGuidePage />}
      <BottomNav />
    </div>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <ThemeProvider>
        <AppProvider>
          <AppContent />
        </AppProvider>
      </ThemeProvider>
    </LanguageProvider>
  );
}
