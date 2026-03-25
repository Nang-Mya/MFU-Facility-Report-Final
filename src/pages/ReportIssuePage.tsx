import { useState, useRef, useEffect } from "react";
import { useApp } from "@/context/AppContext";
import { useLanguage } from "@/context/LanguageContext";
import { Issue, Severity, Category, CATEGORIES } from "@/data/mockData";
import { getCategoryLabel, getSeverityLabel, getUIText, formatNumber } from "@/lib/i18n";
import { Camera, ChevronLeft, CheckCircle2, X, Upload, AlertCircle, Check, ArrowRight, ArrowLeft, ImageIcon, MapPin, FileText, AlertTriangle } from "lucide-react";

const SEVERITIES: { value: Severity; label: string; desc: string; className: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { value: "low", label: "Low", desc: "minorInconvenience", className: "severity-low", icon: AlertCircle },
  { value: "medium", label: "Medium", desc: "affectingDailyLife", className: "severity-medium", icon: AlertTriangle },
  { value: "high", label: "High", desc: "urgentSafetyRisk", className: "severity-high", icon: AlertTriangle },
];

type FormStep = "location" | "details" | "evidence" | "review";

interface FormErrors {
  roomNumber?: string;
  description?: string;
  category?: string;
  severity?: string;
}

export function ReportIssuePage() {
  const { user, addIssue, removeIssue, issues, setCurrentView } = useApp();
  const { lang } = useLanguage();

  // Form state
  const [currentStep, setCurrentStep] = useState<FormStep>("location");
  const [roomNumber, setRoomNumber] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState<Category>("plumbing");
  const [severity, setSeverity] = useState<Severity>("medium");
  const [photoUrl, setPhotoUrl] = useState<string | undefined>();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [newIssueId, setNewIssueId] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [successMessage, setSuccessMessage] = useState("");
  const [undoAvailable, setUndoAvailable] = useState(false);
  const [lastSubmittedIssueId, setLastSubmittedIssueId] = useState<string | null>(null);
  const [isDragOver, setIsDragOver] = useState(false);

  const fileRef = useRef<HTMLInputElement>(null);
  const LAST_REPORT_KEY = "lastIssueForm";

  const steps: { key: FormStep; title: string; icon: React.ComponentType<{ className?: string }> }[] = [
    { key: "location", title: lang === "th" ? "ตำแหน่ง" : "Location", icon: MapPin },
    { key: "details", title: lang === "th" ? "รายละเอียด" : "Details", icon: FileText },
    { key: "evidence", title: lang === "th" ? "หลักฐาน" : "Evidence", icon: Camera },
    { key: "review", title: lang === "th" ? "ตรวจสอบ" : "Review", icon: Check },
  ];

  const currentStepIndex = steps.findIndex(step => step.key === currentStep);

  useEffect(() => {
    const saved = localStorage.getItem(LAST_REPORT_KEY);
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (parsed.roomNumber) setRoomNumber(parsed.roomNumber);
        if (parsed.description) setDescription(parsed.description);
        if (parsed.category) setCategory(parsed.category);
        if (parsed.severity) setSeverity(parsed.severity);
      } catch {
        // ignore corrupt saved forms
      }
    }
  }, []);

  // Real-time validation
  const validateField = (field: string, value: string) => {
    const newErrors = { ...errors };

    switch (field) {
      case "roomNumber":
        if (!value.trim()) {
          newErrors.roomNumber = getUIText("roomNumberRequired", lang);
        } else if (!/^\d{1,3}$/.test(value.trim())) {
          newErrors.roomNumber = getUIText("enter13Digits", lang);
        } else {
          delete newErrors.roomNumber;
        }
        break;
      case "description":
        if (!value.trim()) {
          newErrors.description = getUIText("descriptionRequired", lang);
        } else if (value.trim().length < 10) {
          newErrors.description = lang === "th" ? "กรุณาอธิบายเพิ่มเติม (อย่างน้อย 10 ตัวอักษร)" : "Please provide more details (at least 10 characters)";
        } else {
          delete newErrors.description;
        }
        break;
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleFieldChange = (field: string, value: string) => {
    setTouched({ ...touched, [field]: true });

    switch (field) {
      case "roomNumber":
        const numericValue = value.replace(/\D/g, "").slice(0, 3);
        setRoomNumber(numericValue);
        validateField(field, numericValue);
        break;
      case "description":
        setDescription(value);
        if (touched[field]) validateField(field, value);
        break;
      case "category":
        setCategory(value as Category);
        break;
      case "severity":
        setSeverity(value as Severity);
        break;
    }
  };

  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 10 * 1024 * 1024) { // 10MB limit
        setErrors({ ...errors, photo: lang === "th" ? "ไฟล์รูปภาพต้องไม่เกิน 10MB" : "Image file must be less than 10MB" });
        return;
      }
      const url = URL.createObjectURL(file);
      setPhotoUrl(url);
      setErrors({ ...errors, photo: undefined });
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);

    const file = e.dataTransfer.files[0];
    if (file && file.type.startsWith('image/')) {
      if (file.size > 10 * 1024 * 1024) {
        setErrors({ ...errors, photo: lang === "th" ? "ไฟล์รูปภาพต้องไม่เกิน 10MB" : "Image file must be less than 10MB" });
        return;
      }
      const url = URL.createObjectURL(file);
      setPhotoUrl(url);
      setErrors({ ...errors, photo: undefined });
    }
  };

  const canProceedToNext = () => {
    switch (currentStep) {
      case "location":
        return roomNumber.trim() && !errors.roomNumber;
      case "details":
        return description.trim() && !errors.description;
      case "evidence":
        return true; // Optional
      case "review":
        return true;
      default:
        return false;
    }
  };

  const handleNext = () => {
    if (!canProceedToNext()) return;

    const nextIndex = currentStepIndex + 1;
    if (nextIndex < steps.length) {
      setCurrentStep(steps[nextIndex].key);
    }
  };

  const handlePrevious = () => {
    const prevIndex = currentStepIndex - 1;
    if (prevIndex >= 0) {
      setCurrentStep(steps[prevIndex].key);
    }
  };

  const handleStepClick = (stepKey: FormStep) => {
    // Allow going back to previous steps
    const stepIndex = steps.findIndex(step => step.key === stepKey);
    if (stepIndex <= currentStepIndex) {
      setCurrentStep(stepKey);
    }
  };

  const handleSubmit = async () => {
    const finalErrors: FormErrors = {};

    if (!roomNumber.trim()) finalErrors.roomNumber = getUIText("roomNumberRequired", lang);
    if (!description.trim()) finalErrors.description = getUIText("descriptionRequired", lang);

    if (Object.keys(finalErrors).length > 0) {
      setErrors(finalErrors);
      setCurrentStep("location");
      return;
    }

    setIsSubmitting(true);
    setSuccessMessage("");

    try {
      await new Promise((resolve) => setTimeout(resolve, 1000)); // simulate API delay

      const id = `MFU-${String(issues.length + 1).padStart(3, "0")}`;
      const newIssue: Issue = {
        id,
        studentId: user!.studentId,
        building: user!.building,
        roomNumber: roomNumber.trim(),
        category,
        description: {
          en: description.trim(),
          th: description.trim(),
        },
        severity,
        status: "submitted",
        photoUrl,
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      addIssue(newIssue);
      localStorage.setItem(
        LAST_REPORT_KEY,
        JSON.stringify({ roomNumber, description, category, severity })
      );

      setNewIssueId(id);
      setSubmitted(true);
      setSuccessMessage(getUIText("issueReported", lang));
      setUndoAvailable(true);
      setLastSubmittedIssueId(id);
    } catch {
      setErrors({ submit: getUIText("error", lang) + ": " + getUIText("invalidCredentials", lang) });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleUndo = () => {
    if (!lastSubmittedIssueId) return;
    removeIssue(lastSubmittedIssueId);
    setSubmitted(false);
    setUndoAvailable(false);
    setSuccessMessage("");
    setErrors({ submit: getUIText("success", lang) + ": Report canceled. You can edit and resubmit." });
  };

  const handleCancel = () => {
    setCurrentView("home");
  };

  // Progress calculation
  const getProgressPercentage = () => {
    const baseProgress = (currentStepIndex / (steps.length - 1)) * 100;
    const completionBonus = canProceedToNext() ? 10 : 0;
    return Math.min(baseProgress + completionBonus, 100);
  };

  if (submitted) {
    return (
      <div className="min-h-screen bg-background flex flex-col items-center justify-center px-6 pb-8">
        <div className="max-w-md md:max-w-2xl w-full text-center animate-scale-in">
          <div className="w-20 h-20 md:w-24 md:h-24 rounded-full bg-secondary flex items-center justify-center mx-auto mb-5 md:mb-8">
            <CheckCircle2 className="h-10 w-10 md:h-12 md:w-12 text-primary" />
          </div>
          {successMessage && (
            <div className="rounded-lg bg-primary/10 px-3 md:px-4 py-2 md:py-3 text-sm md:text-base text-primary font-semibold mb-4">
              {successMessage}
            </div>
          )}
          <h2 className="text-xl md:text-3xl font-bold text-foreground mb-2 md:mb-4">{getUIText("issueReported", lang)}</h2>
          <p className="text-muted-foreground text-sm md:text-base mb-4 md:mb-6">
            {getUIText("reportSubmitted", lang)} {getUIText("trackStatus", lang)}
          </p>
          <div className="bg-secondary rounded-xl px-4 md:px-6 py-3 md:py-4 mb-6 md:mb-8">
            <p className="text-xs md:text-sm text-muted-foreground mb-1">{getUIText("issueId", lang)}</p>
            <p className="text-lg md:text-2xl font-bold font-mono text-primary">{newIssueId}</p>
          </div>
          <div className="space-y-2 md:space-y-3">
            {undoAvailable && (
              <button
                onClick={handleUndo}
                className="w-full rounded-xl border border-destructive text-destructive py-3 md:py-4 text-sm md:text-base font-semibold hover:bg-destructive/10 transition"
              >
                Undo Submission
              </button>
            )}
            <button
              onClick={() => setCurrentView("myissues")}
              className="w-full rounded-xl bg-primary text-primary-foreground py-3 md:py-4 text-sm md:text-base font-bold hover:opacity-90 transition"
            >
              {getUIText("viewMyIssues", lang)}
            </button>
            <button
              onClick={() => setCurrentView("home")}
              className="w-full rounded-xl border border-border text-foreground py-3 md:py-4 text-sm md:text-base font-medium hover:bg-muted transition"
            >
              {getUIText("backToHome", lang)}
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background pb-8">
      <div className="max-w-2xl md:max-w-4xl mx-auto px-4 md:px-8 py-4 md:py-8">
        {/* Header with Progress */}
        <div className="mb-6 md:mb-8">
          <button
            onClick={() => setCurrentView("home")}
            className="flex items-center gap-1 text-sm md:text-base text-muted-foreground mb-4 hover:text-foreground transition"
          >
            <ChevronLeft className="h-4 w-4 md:h-5 md:w-5" />
            {getUIText("back", lang)}
          </button>

          {/* Progress Bar */}
          <div className="mb-6">
            <div className="flex items-center justify-between mb-2">
              <h1 className="text-lg md:text-xl font-bold text-foreground">
                {lang === "th" ? "รายงานปัญหา" : "Report Issue"}
              </h1>
              <span className="text-sm text-muted-foreground">
                {currentStepIndex + 1} / {steps.length}
              </span>
            </div>
            <div className="w-full bg-muted rounded-full h-2">
              <div
                className="bg-primary h-2 rounded-full transition-all duration-300"
                style={{ width: `${getProgressPercentage()}%` }}
              />
            </div>
          </div>

          {/* Step Indicators */}
          <div className="flex items-center justify-between mb-6">
            {steps.map((step, index) => {
              const Icon = step.icon;
              const isCompleted = index < currentStepIndex;
              const isCurrent = index === currentStepIndex;
              const isClickable = index <= currentStepIndex;

              return (
                <div key={step.key} className="flex items-center flex-1">
                  <button
                    onClick={() => isClickable && handleStepClick(step.key)}
                    disabled={!isClickable}
                    className={`flex flex-col items-center gap-2 p-2 rounded-lg transition-all ${
                      isClickable ? "cursor-pointer hover:bg-muted" : "cursor-not-allowed opacity-50"
                    } ${isCurrent ? "text-primary" : isCompleted ? "text-primary" : "text-muted-foreground"}`}
                  >
                    <div className={`w-8 h-8 md:w-10 md:h-10 rounded-full flex items-center justify-center border-2 ${
                      isCompleted ? "bg-primary border-primary text-primary-foreground" :
                      isCurrent ? "border-primary text-primary" :
                      "border-muted-foreground text-muted-foreground"
                    }`}>
                      {isCompleted ? <Check className="h-4 w-4 md:h-5 md:w-5" /> : <Icon className="h-4 w-4 md:h-5 md:w-5" />}
                    </div>
                    <span className="text-xs md:text-sm font-medium text-center">{step.title}</span>
                  </button>
                  {index < steps.length - 1 && (
                    <div className={`flex-1 h-0.5 mx-2 ${isCompleted ? "bg-primary" : "bg-muted"}`} />
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Form Steps */}
        <div className="space-y-6 md:space-y-8">
          {/* Step 1: Location */}
          {currentStep === "location" && (
            <div className="space-y-6 animate-fade-in">
              <div>
                <h2 className="text-xl md:text-2xl font-bold text-foreground mb-2">
                  {lang === "th" ? "ระบุตำแหน่ง" : "Specify Location"}
                </h2>
                <p className="text-muted-foreground text-sm md:text-base">
                  {lang === "th" ? "ช่วยให้ทีมซ่อมบำรุงหาตำแหน่งได้ง่ายขึ้น" : "Help maintenance team locate the issue quickly"}
                </p>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm md:text-base font-semibold mb-2 md:mb-3">
                    {getUIText("roomNumber", lang)} <span className="text-destructive">*</span>
                  </label>
                  <input
                    type="text"
                    inputMode="numeric"
                    value={roomNumber}
                    onChange={(e) => handleFieldChange("roomNumber", e.target.value)}
                    placeholder={lang === "th" ? "เช่น 301, 215" : "e.g., 301, 215"}
                    className={`w-full rounded-xl border bg-background px-4 md:px-5 py-3 md:py-4 text-sm md:text-base focus:outline-none focus:ring-2 transition-all ${
                      errors.roomNumber ? "border-destructive focus:ring-destructive" : "border-input focus:ring-ring"
                    }`}
                  />
                  {errors.roomNumber ? (
                    <p className="text-xs md:text-sm text-destructive mt-1 flex items-center gap-1">
                      <AlertCircle className="h-3 w-3" />
                      {errors.roomNumber}
                    </p>
                  ) : (
                    <p className="text-xs text-muted-foreground mt-1">
                      {lang === "th" ? "ใส่เลขห้อง 1-3 หลัก" : "Enter 1-3 digit room number"}
                    </p>
                  )}
                </div>

                <div className="bg-secondary rounded-xl px-4 md:px-6 py-3 md:py-4">
                  <p className="text-xs md:text-sm text-muted-foreground mb-1">
                    {lang === "th" ? "อาคาร" : "Building"}
                  </p>
                  <p className="text-sm md:text-lg font-bold text-secondary-foreground">
                    {user?.building}
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Step 2: Details */}
          {currentStep === "details" && (
            <div className="space-y-6 animate-fade-in">
              <div>
                <h2 className="text-xl md:text-2xl font-bold text-foreground mb-2">
                  {lang === "th" ? "อธิบายปัญหา" : "Describe the Issue"}
                </h2>
                <p className="text-muted-foreground text-sm md:text-base">
                  {lang === "th" ? "รายละเอียดที่ชัดเจนช่วยให้แก้ไขได้เร็วขึ้น" : "Clear details help resolve issues faster"}
                </p>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm md:text-base font-semibold mb-2 md:mb-3">
                    {getUIText("category", lang)}
                  </label>
                  <select
                    value={category}
                    onChange={(e) => handleFieldChange("category", e.target.value)}
                    className="w-full rounded-xl border border-input bg-background px-4 md:px-5 py-3 md:py-4 text-sm md:text-base focus:outline-none focus:ring-2 focus:ring-ring appearance-none"
                  >
                    {Object.entries(CATEGORIES).map(([val, label]) => (
                      <option key={val} value={val}>{getCategoryLabel(val as Category, lang)}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm md:text-base font-semibold mb-2 md:mb-3">
                    {getUIText("description", lang)} <span className="text-destructive">*</span>
                  </label>
                  <textarea
                    value={description}
                    onChange={(e) => handleFieldChange("description", e.target.value)}
                    placeholder={lang === "th" ? "อธิบายปัญหาโดยละเอียด... (เช่น อ่างล้างหน้าหรือฝักบัวรั่ว)" : "Describe the problem in detail... (e.g., sink faucet is leaking)"}
                    rows={4}
                    className={`w-full rounded-xl border bg-background px-4 md:px-5 py-3 md:py-4 text-sm md:text-base focus:outline-none focus:ring-2 transition-all resize-none ${
                      errors.description ? "border-destructive focus:ring-destructive" : "border-input focus:ring-ring"
                    }`}
                  />
                  {errors.description ? (
                    <p className="text-xs md:text-sm text-destructive mt-1 flex items-center gap-1">
                      <AlertCircle className="h-3 w-3" />
                      {errors.description}
                    </p>
                  ) : (
                    <p className="text-xs text-muted-foreground mt-1">
                      {description.length}/500 {lang === "th" ? "ตัวอักษร" : "characters"}
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-sm md:text-base font-semibold mb-2 md:mb-3">
                    {getUIText("severity", lang)}
                  </label>
                  <div className="grid grid-cols-1 gap-3">
                    {SEVERITIES.map(({ value, label, desc, className, icon: Icon }) => (
                      <button
                        key={value}
                        onClick={() => handleFieldChange("severity", value)}
                        className={`rounded-xl p-4 text-left border-2 transition-all ${
                          severity === value
                            ? "border-primary scale-[1.02] bg-primary/5"
                            : "border-transparent hover:border-border"
                        } ${className}`}
                      >
                        <div className="flex items-start gap-3">
                          <Icon className="h-5 w-5 md:h-6 md:w-6 mt-0.5 flex-shrink-0" />
                          <div>
                            <p className="text-sm md:text-base font-bold">{getSeverityLabel(value, lang)}</p>
                            <p className="text-xs md:text-sm mt-1 opacity-80">{getUIText(desc as keyof typeof UI_TEXTS, lang)}</p>
                          </div>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Step 3: Evidence */}
          {currentStep === "evidence" && (
            <div className="space-y-6 animate-fade-in">
              <div>
                <h2 className="text-xl md:text-2xl font-bold text-foreground mb-2">
                  {lang === "th" ? "เพิ่มหลักฐาน" : "Add Evidence"}
                </h2>
                <p className="text-muted-foreground text-sm md:text-base">
                  {lang === "th" ? "รูปภาพช่วยให้ทีมซ่อมบำรุงเข้าใจและแก้ไขได้เร็วขึ้น" : "Photos help maintenance team understand and fix issues faster"}
                </p>
              </div>

              <div>
                <div
                  onClick={() => fileRef.current?.click()}
                  onDragOver={handleDragOver}
                  onDragLeave={handleDragLeave}
                  onDrop={handleDrop}
                  className={`relative rounded-xl border-2 border-dashed transition-all cursor-pointer overflow-hidden ${
                    isDragOver
                      ? "border-primary bg-primary/5 scale-[1.02]"
                      : photoUrl
                      ? "border-primary bg-primary/5"
                      : "border-border bg-muted hover:border-primary hover:bg-primary/5"
                  }`}
                >
                  {photoUrl ? (
                    <div className="relative">
                      <img src={photoUrl} alt="Preview" className="w-full h-48 md:h-72 object-cover" />
                      <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity">
                        <div className="text-center text-white">
                          <Upload className="h-8 w-8 mx-auto mb-2" />
                          <p className="text-sm font-medium">
                            {lang === "th" ? "เปลี่ยนรูปภาพ" : "Change image"}
                          </p>
                        </div>
                      </div>
                      <button
                        onClick={(e) => { e.stopPropagation(); setPhotoUrl(undefined); }}
                        className="absolute top-2 right-2 bg-foreground/80 text-background rounded-full p-1.5 hover:bg-foreground transition-colors"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </div>
                  ) : (
                    <div className="flex flex-col items-center justify-center py-12 md:py-16 gap-3">
                      <div className={`p-4 rounded-full ${isDragOver ? "bg-primary/20" : "bg-muted"}`}>
                        <ImageIcon className="h-8 w-8 md:h-10 md:w-10 text-muted-foreground" />
                      </div>
                      <div className="text-center">
                        <p className="text-sm md:text-base text-muted-foreground font-medium mb-1">
                          {isDragOver
                            ? (lang === "th" ? "วางรูปภาพที่นี่" : "Drop image here")
                            : (lang === "th" ? "ลากและวางรูปภาพ หรือคลิกเพื่อเลือก" : "Drag & drop an image, or click to select")
                          }
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {lang === "th" ? "รองรับ JPG, PNG สูงสุด 10MB" : "Supports JPG, PNG up to 10MB"}
                        </p>
                      </div>
                    </div>
                  )}
                </div>
                <input
                  ref={fileRef}
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={handlePhotoChange}
                />
                {errors.photo && (
                  <p className="text-xs md:text-sm text-destructive mt-2 flex items-center gap-1">
                    <AlertCircle className="h-3 w-3" />
                    {errors.photo}
                  </p>
                )}
              </div>
            </div>
          )}

          {/* Step 4: Review */}
          {currentStep === "review" && (
            <div className="space-y-6 animate-fade-in">
              <div>
                <h2 className="text-xl md:text-2xl font-bold text-foreground mb-2">
                  {lang === "th" ? "ตรวจสอบและส่ง" : "Review & Submit"}
                </h2>
                <p className="text-muted-foreground text-sm md:text-base">
                  {lang === "th" ? "ตรวจสอบข้อมูลก่อนส่งรายงาน" : "Please review your information before submitting"}
                </p>
              </div>

              <div className="space-y-4">
                {/* Summary Cards */}
                <div className="grid gap-4">
                  <div className="bg-card border border-border rounded-xl p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <MapPin className="h-4 w-4 text-muted-foreground" />
                      <span className="text-sm font-medium text-muted-foreground">
                        {lang === "th" ? "ตำแหน่ง" : "Location"}
                      </span>
                    </div>
                    <p className="text-foreground font-semibold">
                      {lang === "th" ? `ห้อง ${roomNumber}` : `Room ${roomNumber}`} • {user?.building}
                    </p>
                  </div>

                  <div className="bg-card border border-border rounded-xl p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <FileText className="h-4 w-4 text-muted-foreground" />
                      <span className="text-sm font-medium text-muted-foreground">
                        {lang === "th" ? "รายละเอียด" : "Details"}
                      </span>
                    </div>
                    <p className="text-foreground font-semibold mb-1">{getCategoryLabel(category, lang)}</p>
                    <p className="text-sm text-muted-foreground line-clamp-2">{description}</p>
                    <div className="flex items-center gap-2 mt-2">
                      <span className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-semibold severity-${severity}`}>
                        <span className="h-1.5 w-1.5 rounded-full bg-current" />
                        {getSeverityLabel(severity, lang)}
                      </span>
                    </div>
                  </div>

                  {photoUrl && (
                    <div className="bg-card border border-border rounded-xl p-4">
                      <div className="flex items-center gap-2 mb-2">
                        <Camera className="h-4 w-4 text-muted-foreground" />
                        <span className="text-sm font-medium text-muted-foreground">
                          {lang === "th" ? "หลักฐาน" : "Evidence"}
                        </span>
                      </div>
                      <img src={photoUrl} alt="Evidence" className="w-full h-24 object-cover rounded-lg" />
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* Error Messages */}
          {errors.submit && (
            <div className="rounded-lg bg-destructive/10 px-4 py-3 text-sm text-destructive font-medium flex items-center gap-2">
              <AlertCircle className="h-4 w-4 flex-shrink-0" />
              {errors.submit}
            </div>
          )}

          {/* Navigation Buttons */}
          <div className="flex gap-3 pt-4">
            {currentStepIndex > 0 && (
              <button
                onClick={handlePrevious}
                className="flex-1 rounded-xl border border-border text-foreground py-3.5 md:py-4 text-sm md:text-base font-medium hover:bg-muted transition flex items-center justify-center gap-2"
              >
                <ArrowLeft className="h-4 w-4" />
                {lang === "th" ? "ก่อนหน้า" : "Previous"}
              </button>
            )}

            {currentStepIndex < steps.length - 1 ? (
              <button
                onClick={handleNext}
                disabled={!canProceedToNext()}
                className="flex-1 rounded-xl bg-primary text-primary-foreground py-3.5 md:py-4 text-sm md:text-base font-bold hover:opacity-90 transition flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {lang === "th" ? "ถัดไป" : "Next"}
                <ArrowRight className="h-4 w-4" />
              </button>
            ) : (
              <button
                onClick={handleSubmit}
                disabled={isSubmitting}
                className="flex-1 rounded-xl bg-primary text-primary-foreground py-3.5 md:py-4 text-sm md:text-base font-bold hover:opacity-90 active:scale-[0.98] transition-all flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? (
                  <>
                    <div className="w-4 h-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
                    {getUIText("loading", lang)}
                  </>
                ) : (
                  <>
                    <CheckCircle2 className="h-4 w-4" />
                    {lang === "th" ? "ส่งรายงาน" : "Submit Report"}
                  </>
                )}
              </button>
            )}
          </div>

          {/* Cancel Button */}
          <button
            onClick={handleCancel}
            className="w-full rounded-xl border border-border text-muted-foreground py-2 text-sm hover:bg-muted transition"
          >
            {getUIText("cancel", lang)}
          </button>
        </div>
      </div>
    </div>
  );
}
