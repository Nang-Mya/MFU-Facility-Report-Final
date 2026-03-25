import { useState, useRef, useEffect } from "react";
import { useApp } from "@/context/AppContext";
import { useLanguage } from "@/context/LanguageContext";
import { Shield, GraduationCap, Eye, EyeOff, Loader2, AlertCircle, CheckCircle2 } from "lucide-react";
import { ThemeToggle } from "@/components/ThemeToggle";
import { LanguageToggle } from "@/components/LanguageToggle";
import { getUIText } from "@/lib/i18n";

// Mock student credentials for testing
const MOCK_STUDENTS = {
  "6730123456": "student123",
  "6510987654": "student123",
};

interface FormErrors {
  studentId?: string;
  studentPassword?: string;
  username?: string;
  password?: string;
}

export function LoginPage() {
  const { loginAsStudent, loginAsAdmin, setCurrentView } = useApp();
  const { lang } = useLanguage();
  const [tab, setTab] = useState<"student" | "admin">("student");

  // Student form state
  const [studentId, setStudentId] = useState("");
  const [studentPassword, setStudentPassword] = useState("");
  const [showStudentPass, setShowStudentPass] = useState(false);

  // Admin form state
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);

  // UI state
  const [isLoading, setIsLoading] = useState(false);
  const [status, setStatus] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});
  const [touched, setTouched] = useState<{[key: string]: boolean}>({});

  // Refs for focus management
  const studentIdRef = useRef<HTMLInputElement>(null);
  const studentPasswordRef = useRef<HTMLInputElement>(null);
  const usernameRef = useRef<HTMLInputElement>(null);
  const passwordRef = useRef<HTMLInputElement>(null);

  // Validation functions
  const validateStudentId = (value: string): string | undefined => {
    if (!value.trim()) {
      return getUIText("roomNumberRequired", lang).replace("Room number", "Student ID");
    }
    if (!/^\d{10}$/.test(value)) {
      return getUIText("studentId10Digits", lang);
    }
    return undefined;
  };

  const validatePassword = (value: string): string | undefined => {
    if (!value.trim()) {
      return getUIText("password", lang) + " " + getUIText("required", lang).toLowerCase();
    }
    return undefined;
  };

  // Real-time validation
  useEffect(() => {
    if (touched.studentId) {
      const error = validateStudentId(studentId);
      setErrors(prev => ({ ...prev, studentId: error }));
    }
  }, [studentId, touched.studentId, lang]);

  useEffect(() => {
    if (touched.studentPassword) {
      const error = validatePassword(studentPassword);
      setErrors(prev => ({ ...prev, studentPassword: error }));
    }
  }, [studentPassword, touched.studentPassword, lang]);

  useEffect(() => {
    if (touched.username) {
      const error = !username.trim() ? getUIText("username", lang) + " " + getUIText("required", lang).toLowerCase() : undefined;
      setErrors(prev => ({ ...prev, username: error }));
    }
  }, [username, touched.username, lang]);

  useEffect(() => {
    if (touched.password) {
      const error = validatePassword(password);
      setErrors(prev => ({ ...prev, password: error }));
    }
  }, [password, touched.password, lang]);

  const handleStudentLogin = async () => {
    // Mark all fields as touched for validation
    setTouched({ studentId: true, studentPassword: true });

    const studentIdError = validateStudentId(studentId);
    const passwordError = validatePassword(studentPassword);

    if (studentIdError || passwordError) {
      setErrors({ studentId: studentIdError, studentPassword: passwordError });
      // Focus first error field
      if (studentIdError) {
        studentIdRef.current?.focus();
      } else if (passwordError) {
        studentPasswordRef.current?.focus();
      }
      return;
    }

    setErrors({});
    setStatus(getUIText("loading", lang));
    setIsLoading(true);

    try {
      await new Promise((resolve) => setTimeout(resolve, 400));
      loginAsStudent(studentId, studentPassword);
      setStatus("Welcome! Redirecting...");
    } catch (e) {
      setErrors({ general: getUIText("invalidCredentials", lang) });
      setStatus("");
    } finally {
      setIsLoading(false);
    }
  };

  const handleAdminLogin = async () => {
    // Mark all fields as touched for validation
    setTouched({ username: true, password: true });

    const usernameError = !username.trim() ? getUIText("username", lang) + " " + getUIText("required", lang).toLowerCase() : undefined;
    const passwordError = validatePassword(password);

    if (usernameError || passwordError) {
      setErrors({ username: usernameError, password: passwordError });
      // Focus first error field
      if (usernameError) {
        usernameRef.current?.focus();
      } else if (passwordError) {
        passwordRef.current?.focus();
      }
      return;
    }

    setErrors({});
    setStatus(getUIText("loading", lang));
    setIsLoading(true);

    try {
      await new Promise((resolve) => setTimeout(resolve, 300));

      if (username === "admin" && password === "admin123") {
        loginAsAdmin();
        setStatus("Admin access granted");
      } else {
        setErrors({ general: "Invalid username or password." });
        setStatus("");
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleTabChange = (newTab: "student" | "admin") => {
    setTab(newTab);
    setErrors({});
    setStatus("");
    setTouched({});
    // Reset form values when switching tabs
    if (newTab === "student") {
      setUsername("");
      setPassword("");
      setShowPass(false);
    } else {
      setStudentId("");
      setStudentPassword("");
      setShowStudentPass(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent, action: () => void) => {
    if (e.key === "Enter" && !isLoading) {
      action();
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-background">
      {/* Header Banner */}
      <header className="header-gradient px-6 md:px-8 pt-16 md:pt-24 pb-10 md:pb-16 text-primary-foreground text-center relative">
        <div className="absolute top-6 right-6 flex items-center gap-3">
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
      </header>

      {/* Main Content */}
      <main className="flex-1 px-4 md:px-8 -mt-4" role="main">
        <div className="max-w-sm md:max-w-md mx-auto bg-card card-shadow rounded-2xl overflow-hidden animate-slide-up">
          {/* Tab Switch */}
          <div className="flex border-b border-border" role="tablist">
            <button
              onClick={() => handleTabChange("student")}
              className={`flex-1 flex items-center justify-center gap-2 py-4 md:py-5 text-sm md:text-base font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-primary focus:ring-inset ${
                tab === "student"
                  ? "text-primary border-b-2 border-primary bg-secondary/50"
                  : "text-muted-foreground hover:text-foreground"
              }`}
              role="tab"
              aria-selected={tab === "student"}
              aria-controls="student-panel"
              id="student-tab"
            >
              <GraduationCap className="h-4 w-4 md:h-5 md:w-5" aria-hidden="true" />
              Student
            </button>
            <button
              onClick={() => handleTabChange("admin")}
              className={`flex-1 flex items-center justify-center gap-2 py-4 md:py-5 text-sm md:text-base font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-primary focus:ring-inset ${
                tab === "admin"
                  ? "text-primary border-b-2 border-primary bg-secondary/50"
                  : "text-muted-foreground hover:text-foreground"
              }`}
              role="tab"
              aria-selected={tab === "admin"}
              aria-controls="admin-panel"
              id="admin-tab"
            >
              <Shield className="h-4 w-4 md:h-5 md:w-5" aria-hidden="true" />
              Admin
            </button>
          </div>

          <div className="p-6 md:p-8">
            {/* Student Login Form */}
            {tab === "student" && (
              <form
                onSubmit={(e) => { e.preventDefault(); handleStudentLogin(); }}
                className="space-y-5"
                role="form"
                aria-labelledby="student-tab"
                id="student-panel"
              >
                <div className="space-y-2">
                  <label
                    htmlFor="student-id"
                    className="block text-sm md:text-base font-semibold text-foreground"
                  >
                    {getUIText("studentId", lang)}
                    <span className="text-destructive ml-1" aria-label="required">*</span>
                  </label>
                  <div className="relative">
                    <input
                      ref={studentIdRef}
                      id="student-id"
                      type="text"
                      inputMode="numeric"
                      value={studentId}
                      onChange={(e) => setStudentId(e.target.value.replace(/\D/g, "").slice(0, 10))}
                      onBlur={() => setTouched(prev => ({ ...prev, studentId: true }))}
                      placeholder="68xxxxxxxx"
                      className={`w-full rounded-xl border bg-background px-4 md:px-5 py-3 md:py-4 text-sm md:text-base font-mono focus:outline-none focus:ring-2 transition-all ${
                        errors.studentId
                          ? "border-destructive focus:ring-destructive"
                          : "border-input focus:ring-ring"
                      }`}
                      aria-invalid={!!errors.studentId}
                      aria-describedby={errors.studentId ? "student-id-error" : "student-id-help"}
                      maxLength={10}
                      autoComplete="username"
                      required
                    />
                    {studentId && !errors.studentId && (
                      <CheckCircle2 className="absolute right-3 md:right-4 top-1/2 -translate-y-1/2 h-4 w-4 md:h-5 md:w-5 text-green-500" aria-hidden="true" />
                    )}
                  </div>
                  <p id="student-id-help" className="text-xs md:text-sm text-muted-foreground">
                    {getUIText("enterStudentId", lang)}
                  </p>
                  {errors.studentId && (
                    <div
                      id="student-id-error"
                      className="flex items-center gap-2 text-sm text-destructive"
                      role="alert"
                      aria-live="polite"
                    >
                      <AlertCircle className="h-4 w-4 flex-shrink-0" aria-hidden="true" />
                      {errors.studentId}
                    </div>
                  )}
                </div>

                <div className="space-y-2">
                  <label
                    htmlFor="student-password"
                    className="block text-sm md:text-base font-semibold text-foreground"
                  >
                    {getUIText("password", lang)}
                    <span className="text-destructive ml-1" aria-label="required">*</span>
                  </label>
                  <div className="relative">
                    <input
                      ref={studentPasswordRef}
                      id="student-password"
                      type={showStudentPass ? "text" : "password"}
                      value={studentPassword}
                      onChange={(e) => setStudentPassword(e.target.value)}
                      onBlur={() => setTouched(prev => ({ ...prev, studentPassword: true }))}
                      onKeyDown={(e) => handleKeyDown(e, handleStudentLogin)}
                      placeholder="••••••••"
                      className={`w-full rounded-xl border bg-background px-4 md:px-5 py-3 md:py-4 text-sm md:text-base focus:outline-none focus:ring-2 transition-all pr-12 ${
                        errors.studentPassword
                          ? "border-destructive focus:ring-destructive"
                          : "border-input focus:ring-ring"
                      }`}
                      aria-invalid={!!errors.studentPassword}
                      aria-describedby={errors.studentPassword ? "student-password-error" : undefined}
                      autoComplete="current-password"
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowStudentPass(!showStudentPass)}
                      className="absolute right-3 md:right-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 rounded"
                      aria-label={showStudentPass ? "Hide password" : "Show password"}
                    >
                      {showStudentPass ? <EyeOff className="h-4 w-4 md:h-5 md:w-5" /> : <Eye className="h-4 w-4 md:h-5 md:w-5" />}
                    </button>
                  </div>
                  {errors.studentPassword && (
                    <div
                      id="student-password-error"
                      className="flex items-center gap-2 text-sm text-destructive"
                      role="alert"
                      aria-live="polite"
                    >
                      <AlertCircle className="h-4 w-4 flex-shrink-0" aria-hidden="true" />
                      {errors.studentPassword}
                    </div>
                  )}
                </div>

                {status && (
                  <div
                    className="flex items-center gap-2 rounded-lg bg-primary/10 px-4 py-3 text-sm md:text-base text-primary font-medium"
                    role="status"
                    aria-live="polite"
                  >
                    {isLoading && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
                    {status}
                  </div>
                )}

                {errors.general && (
                  <div
                    className="flex items-center gap-2 rounded-lg bg-destructive/10 px-4 py-3 text-sm md:text-base text-destructive font-medium"
                    role="alert"
                    aria-live="assertive"
                  >
                    <AlertCircle className="h-4 w-4 flex-shrink-0" aria-hidden="true" />
                    {errors.general}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full rounded-xl bg-primary text-primary-foreground py-3 md:py-4 text-sm md:text-base font-bold hover:opacity-90 active:scale-[0.98] transition-all disabled:opacity-50 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
                  aria-describedby={isLoading ? "loading-status" : undefined}
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="inline h-4 w-4 animate-spin mr-2" aria-hidden="true" />
                      {getUIText("loading", lang)}
                    </>
                  ) : (
                    getUIText("signInAsStudent", lang)
                  )}
                </button>

                <div className="text-center pt-2">
                  <button
                    type="button"
                    onClick={() => setCurrentView("signup")}
                    className="text-sm text-primary hover:underline focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 rounded px-1 py-0.5"
                  >
                    {getUIText("dontHaveAccount", lang)} {getUIText("signUp", lang).toLowerCase()}
                  </button>
                </div>
              </form>
            )}

            {/* Admin Login Form */}
            {tab === "admin" && (
              <form
                onSubmit={(e) => { e.preventDefault(); handleAdminLogin(); }}
                className="space-y-5"
                role="form"
                aria-labelledby="admin-tab"
                id="admin-panel"
              >
                <div className="space-y-2">
                  <label
                    htmlFor="admin-username"
                    className="block text-sm md:text-base font-semibold text-foreground"
                  >
                    {getUIText("username", lang)}
                    <span className="text-destructive ml-1" aria-label="required">*</span>
                  </label>
                  <input
                    ref={usernameRef}
                    id="admin-username"
                    type="text"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    onBlur={() => setTouched(prev => ({ ...prev, username: true }))}
                    placeholder={lang === "th" ? "admin" : "admin"}
                    className={`w-full rounded-xl border bg-background px-4 md:px-5 py-3 md:py-4 text-sm md:text-base focus:outline-none focus:ring-2 transition-all ${
                      errors.username
                        ? "border-destructive focus:ring-destructive"
                        : "border-input focus:ring-ring"
                    }`}
                    aria-invalid={!!errors.username}
                    aria-describedby={errors.username ? "admin-username-error" : undefined}
                    autoComplete="username"
                    required
                  />
                  {errors.username && (
                    <div
                      id="admin-username-error"
                      className="flex items-center gap-2 text-sm text-destructive"
                      role="alert"
                      aria-live="polite"
                    >
                      <AlertCircle className="h-4 w-4 flex-shrink-0" aria-hidden="true" />
                      {errors.username}
                    </div>
                  )}
                </div>

                <div className="space-y-2">
                  <label
                    htmlFor="admin-password"
                    className="block text-sm md:text-base font-semibold text-foreground"
                  >
                    {getUIText("password", lang)}
                    <span className="text-destructive ml-1" aria-label="required">*</span>
                  </label>
                  <div className="relative">
                    <input
                      ref={passwordRef}
                      id="admin-password"
                      type={showPass ? "text" : "password"}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      onBlur={() => setTouched(prev => ({ ...prev, password: true }))}
                      onKeyDown={(e) => handleKeyDown(e, handleAdminLogin)}
                      placeholder="••••••••"
                      className={`w-full rounded-xl border bg-background px-4 md:px-5 py-3 md:py-4 text-sm md:text-base focus:outline-none focus:ring-2 transition-all pr-12 ${
                        errors.password
                          ? "border-destructive focus:ring-destructive"
                          : "border-input focus:ring-ring"
                      }`}
                      aria-invalid={!!errors.password}
                      aria-describedby={errors.password ? "admin-password-error" : undefined}
                      autoComplete="current-password"
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowPass(!showPass)}
                      className="absolute right-3 md:right-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 rounded"
                      aria-label={showPass ? "Hide password" : "Show password"}
                    >
                      {showPass ? <EyeOff className="h-4 w-4 md:h-5 md:w-5" /> : <Eye className="h-4 w-4 md:h-5 md:w-5" />}
                    </button>
                  </div>
                  {errors.password && (
                    <div
                      id="admin-password-error"
                      className="flex items-center gap-2 text-sm text-destructive"
                      role="alert"
                      aria-live="polite"
                    >
                      <AlertCircle className="h-4 w-4 flex-shrink-0" aria-hidden="true" />
                      {errors.password}
                    </div>
                  )}
                </div>

                {status && (
                  <div
                    className="flex items-center gap-2 rounded-lg bg-primary/10 px-4 py-3 text-sm md:text-base text-primary font-medium"
                    role="status"
                    aria-live="polite"
                  >
                    {isLoading && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
                    {status}
                  </div>
                )}

                {errors.general && (
                  <div
                    className="flex items-center gap-2 rounded-lg bg-destructive/10 px-4 py-3 text-sm md:text-base text-destructive font-medium"
                    role="alert"
                    aria-live="assertive"
                  >
                    <AlertCircle className="h-4 w-4 flex-shrink-0" aria-hidden="true" />
                    {errors.general}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full rounded-xl bg-primary text-primary-foreground py-3 md:py-4 text-sm md:text-base font-bold hover:opacity-90 active:scale-[0.98] transition-all disabled:opacity-50 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
                  aria-describedby={isLoading ? "loading-status" : undefined}
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="inline h-4 w-4 animate-spin mr-2" aria-hidden="true" />
                      {getUIText("loading", lang)}
                    </>
                  ) : (
                    getUIText("signInAsAdmin", lang)
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </main>

      <footer className="text-center text-xs md:text-sm text-muted-foreground py-6 md:py-8">
        MFU Facility Report System — Prototype v1.0
      </footer>
    </div>
  );
}
