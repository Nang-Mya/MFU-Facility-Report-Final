import { useState } from "react";
import { useApp } from "@/context/AppContext";
import { useLanguage } from "@/context/LanguageContext";
import { Shield, GraduationCap, Eye, EyeOff } from "lucide-react";
import { ThemeToggle } from "@/components/ThemeToggle";
import { LanguageToggle } from "@/components/LanguageToggle";
import { getUIText } from "@/lib/i18n";

// Mock student credentials for testing
const MOCK_STUDENTS = {
  "6730123456": "student123",
  "6510987654": "student123",
};

export function LoginPage() {
  const { loginAsStudent, loginAsAdmin, setCurrentView } = useApp();
  const { lang } = useLanguage();
  const [tab, setTab] = useState<"student" | "admin">("student");
  const [studentId, setStudentId] = useState("");
  const [studentPassword, setStudentPassword] = useState("");
  const [showStudentPass, setShowStudentPass] = useState(false);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [status, setStatus] = useState("");
  const [error, setError] = useState("");

  const handleStudentLogin = async () => {
    setError("");
    setStatus(getUIText("loading", lang));
    setIsLoading(true);

    // Validate Student ID format
    if (!studentId.trim()) {
      setError(getUIText("roomNumberRequired", lang).replace("Room number", "Student ID"));
      setStatus("");
      setIsLoading(false);
      return;
    }
    if (!/^\d{10}$/.test(studentId)) {
      setError(getUIText("studentId10Digits", lang));
      setStatus("");
      setIsLoading(false);
      return;
    }

    // Validate password
    if (!studentPassword.trim()) {
      setError(getUIText("password", lang) + " " + getUIText("required", lang).toLowerCase());
      setStatus("");
      setIsLoading(false);
      return;
    }

    try {
      await new Promise((resolve) => setTimeout(resolve, 400));
      loginAsStudent(studentId, studentPassword);
      setStatus("Welcome! Redirecting...");
    } catch (e) {
      setError(getUIText("invalidCredentials", lang));
      setStatus("");
    } finally {
      setIsLoading(false);
    }
  };

  const handleAdminLogin = async () => {
    setError("");
    setStatus(getUIText("loading", lang));
    setIsLoading(true);

    await new Promise((resolve) => setTimeout(resolve, 300));

    if (username === "admin" && password === "admin123") {
      loginAsAdmin();
      setStatus("Admin access granted");
    } else {
      setError("Invalid username or password.");
      setStatus("");
    }

    setIsLoading(false);
  };

  return (
    <div className="min-h-screen flex flex-col bg-background">
      {/* Header Banner */}
      <div className="header-gradient px-6 md:px-8 pt-16 md:pt-24 pb-10 md:pb-16 text-primary-foreground text-center relative">
        <div className="absolute top-6 right-6 flex items-center gap-2">
          <LanguageToggle />
          <ThemeToggle />
        </div>
        <img 
          src="https://mfu.ac.th/fileadmin/_processed_/6/7/csm_logo_mfu_3d_colour_15e5a7a50f.png"
          alt="MFU Logo"
          className="w-20 h-20 md:w-24 md:h-24 mx-auto mb-4 md:mb-6 object-contain"
        />
        <h1 className="text-2xl md:text-4xl font-bold">Facility Report</h1>
        <p className="text-sm md:text-base opacity-75 mt-1 md:mt-2">Mae Fah Luang University</p>
      </div>

      {/* Card */}
      <div className="flex-1 px-4 md:px-8 -mt-4">
        <div className="max-w-sm md:max-w-md mx-auto bg-card card-shadow rounded-2xl overflow-hidden animate-slide-up">
          {/* Tab Switch */}
          <div className="flex border-b border-border">
            <button
              onClick={() => { setTab("student"); setError(""); }}
              className={`flex-1 flex items-center justify-center gap-2 py-4 md:py-5 text-sm md:text-base font-semibold transition-colors ${
                tab === "student"
                  ? "text-primary border-b-2 border-primary bg-secondary/50"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <GraduationCap className="h-4 w-4 md:h-5 md:w-5" />
              Student
            </button>
            <button
              onClick={() => { setTab("admin"); setError(""); }}
              className={`flex-1 flex items-center justify-center gap-2 py-4 md:py-5 text-sm md:text-base font-semibold transition-colors ${
                tab === "admin"
                  ? "text-primary border-b-2 border-primary bg-secondary/50"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <Shield className="h-4 w-4 md:h-5 md:w-5" />
              Admin
            </button>
          </div>

          <div className="p-6 md:p-8">
            {tab === "student" ? (
              <div className="space-y-4 md:space-y-5">
                <div>
                  <label className="block text-sm md:text-base font-semibold text-foreground mb-1.5 md:mb-2">
                    {getUIText("studentId", lang)}
                  </label>
                  <input
                    type="text"
                    inputMode="numeric"
                    value={studentId}
                    onChange={(e) => setStudentId(e.target.value.replace(/\D/g, "").slice(0, 10))}
                    placeholder="68xxxxxxxx"
                    className="w-full rounded-xl border border-input bg-background px-4 md:px-5 py-3 md:py-4 text-sm md:text-base font-mono focus:outline-none focus:ring-2 focus:ring-ring transition"
                  />
                  <p className="text-xs md:text-sm text-muted-foreground mt-1.5 md:mt-2">{getUIText("enterStudentId", lang)}</p>
                </div>

                <div>
                  <label className="block text-sm md:text-base font-semibold text-foreground mb-1.5 md:mb-2">
                    {getUIText("password", lang)}
                  </label>
                  <div className="relative">
                    <input
                      type={showStudentPass ? "text" : "password"}
                      value={studentPassword}
                      onChange={(e) => setStudentPassword(e.target.value)}
                      placeholder="••••••••"
                      onKeyDown={(e) => e.key === "Enter" && handleStudentLogin()}
                      className="w-full rounded-xl border border-input bg-background px-4 md:px-5 py-3 md:py-4 text-sm md:text-base focus:outline-none focus:ring-2 focus:ring-ring transition pr-11"
                    />
                    <button
                      onClick={() => setShowStudentPass(!showStudentPass)}
                      className="absolute right-3 md:right-4 top-1/2 -translate-y-1/2 text-muted-foreground"
                    >
                      {showStudentPass ? <EyeOff className="h-4 w-4 md:h-5 md:w-5" /> : <Eye className="h-4 w-4 md:h-5 md:w-5" />}
                    </button>
                  </div>
                </div>

                {status && (
                  <div className="rounded-lg bg-primary/10 px-3 md:px-4 py-2 md:py-3 text-sm md:text-base text-primary font-medium">
                    {status}
                  </div>
                )}

                {error && (
                  <div className="rounded-lg bg-destructive/10 px-3 md:px-4 py-2 md:py-3 text-sm md:text-base text-destructive font-medium">
                    {error}
                  </div>
                )}

                <button
                  onClick={handleStudentLogin}
                  disabled={isLoading}
                  className="w-full rounded-xl bg-primary text-primary-foreground py-3 md:py-4 text-sm md:text-base font-bold hover:opacity-90 active:scale-[0.98] transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isLoading ? getUIText("loading", lang) : getUIText("signInAsStudent", lang)}
                </button>

                <div className="text-center pt-2">
                  <button
                    onClick={() => setCurrentView("signup")}
                    className="text-sm text-primary hover:underline"
                  >
                    {getUIText("dontHaveAccount", lang)} {getUIText("signUp", lang).toLowerCase()}
                  </button>
                </div>
              </div>
            ) : (
              <div className="space-y-4 md:space-y-5">
                <div>
                  <label className="block text-sm md:text-base font-semibold text-foreground mb-1.5 md:mb-2">
                    {getUIText("username", lang)}
                  </label>
                  <input
                    type="text"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    placeholder={lang === "th" ? "admin" : "admin"}
                    className="w-full rounded-xl border border-input bg-background px-4 md:px-5 py-3 md:py-4 text-sm md:text-base focus:outline-none focus:ring-2 focus:ring-ring transition"
                  />
                </div>
                <div>
                  <label className="block text-sm md:text-base font-semibold text-foreground mb-1.5 md:mb-2">
                    {getUIText("password", lang)}
                  </label>
                  <div className="relative">
                    <input
                      type={showPass ? "text" : "password"}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="••••••••"
                      onKeyDown={(e) => e.key === "Enter" && handleAdminLogin()}
                      className="w-full rounded-xl border border-input bg-background px-4 md:px-5 py-3 md:py-4 text-sm md:text-base focus:outline-none focus:ring-2 focus:ring-ring transition pr-11"
                    />
                    <button
                      onClick={() => setShowPass(!showPass)}
                      className="absolute right-3 md:right-4 top-1/2 -translate-y-1/2 text-muted-foreground"
                    >
                      {showPass ? <EyeOff className="h-4 w-4 md:h-5 md:w-5" /> : <Eye className="h-4 w-4 md:h-5 md:w-5" />}
                    </button>
                  </div>
                </div>

                {status && (
                  <div className="rounded-lg bg-primary/10 px-3 md:px-4 py-2 md:py-3 text-sm md:text-base text-primary font-medium">
                    {status}
                  </div>
                )}

                {error && (
                  <div className="rounded-lg bg-destructive/10 px-3 md:px-4 py-2 md:py-3 text-sm md:text-base text-destructive font-medium">
                    {error}
                  </div>
                )}

                <button
                  onClick={handleAdminLogin}
                  disabled={isLoading}
                  className="w-full rounded-xl bg-primary text-primary-foreground py-3 md:py-4 text-sm md:text-base font-bold hover:opacity-90 active:scale-[0.98] transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isLoading ? getUIText("loading", lang) : getUIText("signInAsAdmin", lang)}
                </button>
              </div>
            )}
          </div>
        </div>
      </div>


      <p className="text-center text-xs md:text-sm text-muted-foreground py-6 md:py-8">
        MFU Facility Report System — Prototype v1.0
      </p>
    </div>
  );
}
