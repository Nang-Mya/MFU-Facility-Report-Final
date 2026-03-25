import { Category, Severity, IssueStatus } from "@/data/mockData";

export type Language = "en" | "th";

const CATEGORY_LABELS: Record<Category, { en: string; th: string }> = {
  plumbing: { en: "🚿 Plumbing", th: "🚿 ประปา" },
  electrical: { en: "⚡ Electrical", th: "⚡ ไฟฟ้า" },
  cleaning: { en: "🧹 Cleaning", th: "🧹 การทำความสะอาด" },
  furniture: { en: "🪑 Furniture", th: "🪑 เฟอร์นิเจอร์" },
  internet: { en: "📶 Internet / WiFi", th: "📶 อินเทอร์เน็ต / WiFi" },
  ac: { en: "❄️ Air Conditioning", th: "❄️ แอร์" },
  other: { en: "📝 Other", th: "📝 อื่นๆ" },
};

const SEVERITY_LABELS: Record<Severity, { en: string; th: string }> = {
  low: { en: "Low", th: "ต่ำ" },
  medium: { en: "Medium", th: "ปานกลาง" },
  high: { en: "High", th: "สูง" },
};

const STATUS_LABELS: Record<IssueStatus, { en: string; th: string }> = {
  submitted: { en: "Submitted", th: "ส่งแล้ว" },
  inprogress: { en: "In Progress", th: "กำลังดำเนินการ" },
  resolved: { en: "Resolved", th: "แก้ไขแล้ว" },
};

export function getCategoryLabel(cat: Category, lang: Language) {
  return CATEGORY_LABELS[cat][lang] || CATEGORY_LABELS[cat].en;
}

export function getSeverityLabel(s: Severity, lang: Language) {
  return SEVERITY_LABELS[s][lang] || SEVERITY_LABELS[s].en;
}

export function getStatusLabel(st: IssueStatus, lang: Language) {
  return STATUS_LABELS[st][lang] || STATUS_LABELS[st].en;
}

export function formatNumber(n: number | string, lang: Language) {
  // The UI should keep numbers in Arabic numerals even when the language is Thai.
  // This keeps dates, counters, and room numbers easy to read while still translating text.
  return String(n);
}

export function getTimeAgo(date: Date, lang: Language) {
  const diff = Date.now() - date.getTime();
  const mins = Math.floor(diff / 60000);
  if (mins < 60) {
    return lang === "th" ? `${formatNumber(mins, lang)} นาทีที่แล้ว` : `${mins}m ago`;
  }
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) {
    return lang === "th" ? `${formatNumber(hrs, lang)} ชั่วโมงที่แล้ว` : `${hrs}h ago`;
  }
  const days = Math.floor(hrs / 24);
  return lang === "th" ? `${formatNumber(days, lang)} วันที่แล้ว` : `${days}d ago`;
}

// UI Text Translations
const UI_TEXTS = {
  // Common
  back: { en: "Back", th: "กลับ" },
  submit: { en: "Submit", th: "ส่ง" },
  cancel: { en: "Cancel", th: "ยกเลิก" },
  save: { en: "Save", th: "บันทึก" },
  delete: { en: "Delete", th: "ลบ" },
  edit: { en: "Edit", th: "แก้ไข" },
  close: { en: "Close", th: "ปิด" },
  loading: { en: "Loading...", th: "กำลังโหลด..." },
  error: { en: "Error", th: "ข้อผิดพลาด" },
  success: { en: "Success", th: "สำเร็จ" },
  required: { en: "Required", th: "จำเป็น" },
  complete: { en: "Complete", th: "เสร็จสิ้น" },
  goTo: { en: "Go to", th: "ไปที่" },

  // Login/Signup
  login: { en: "Login", th: "เข้าสู่ระบบ" },
  signup: { en: "Sign Up", th: "สมัครสมาชิก" },
  logout: { en: "Logout", th: "ออกจากระบบ" },
  studentId: { en: "Student ID", th: "รหัสนักศึกษา" },
  enterStudentId: { en: "Enter your 10-digit student ID", th: "ใส่รหัสนักศึกษา 10 หลักของคุณ" },
  username: { en: "Username", th: "ชื่อผู้ใช้" },
  password: { en: "Password", th: "รหัสผ่าน" },
  confirmPassword: { en: "Confirm Password", th: "ยืนยันรหัสผ่าน" },
  signIn: { en: "Sign In", th: "เข้าสู่ระบบ" },
  signUp: { en: "Sign Up", th: "สมัครสมาชิก" },
  dontHaveAccount: { en: "Don't have an account?", th: "ไม่มีบัญชี?" },
  alreadyHaveAccount: { en: "Already have an account?", th: "มีบัญชีแล้ว?" },
  signInAsStudent: { en: "Sign In as Student", th: "เข้าสู่ระบบนักศึกษา" },
  signInAsAdmin: { en: "Sign In as Admin", th: "เข้าสู่ระบบผู้ดูแลระบบ" },

  // Report Issue
  reportIssue: { en: "Report Issue", th: "รายงานปัญหา" },
  roomNumber: { en: "Room Number", th: "หมายเลขห้อง" },
  description: { en: "Description", th: "คำอธิบาย" },
  category: { en: "Category", th: "หมวดหมู่" },
  severity: { en: "Severity", th: "ความรุนแรง" },
  photo: { en: "Photo", th: "รูปภาพ" },
  takePhoto: { en: "Take Photo", th: "ถ่ายรูป" },
  uploadPhoto: { en: "Upload Photo", th: "อัปโหลดรูป" },
  issueReported: { en: "Issue Reported!", th: "รายงานปัญหาแล้ว!" },
  reportSubmitted: { en: "Your report has been submitted successfully.", th: "รายงานของคุณถูกส่งเรียบร้อยแล้ว" },
  trackStatus: { en: "You can track the status in My Issues.", th: "คุณสามารถติดตามสถานะได้ในปัญหาของฉัน" },
  issueId: { en: "Issue ID", th: "รหัสปัญหา" },
  viewMyIssues: { en: "View My Issues", th: "ดูปัญหาของฉัน" },
  backToHome: { en: "Back to Home", th: "กลับหน้าหลัก" },

  // Severity descriptions
  minorInconvenience: { en: "Minor inconvenience", th: "ความไม่สะดวกเล็กน้อย" },
  affectingDailyLife: { en: "Affecting daily life", th: "ส่งผลต่อชีวิตประจำวัน" },
  urgentSafetyRisk: { en: "Urgent / Safety risk", th: "เร่งด่วน / เสี่ยงต่อความปลอดภัย" },

  // Validation messages
  roomNumberRequired: { en: "Room number is required.", th: "ต้องระบุหมายเลขห้อง" },
  descriptionRequired: { en: "Please describe the issue.", th: "กรุณาอธิบายปัญหา" },
  enter13Digits: { en: "Enter 1-3 digits only", th: "ใส่ตัวเลข 1-3 หลักเท่านั้น" },
  invalidCredentials: { en: "Invalid Student ID or password.", th: "รหัสนักศึกษาหรือรหัสผ่านไม่ถูกต้อง" },
  passwordsDontMatch: { en: "Passwords do not match.", th: "รหัสผ่านไม่ตรงกัน" },
  passwordMin6Chars: { en: "Password must be at least 6 characters.", th: "รหัสผ่านต้องมีอย่างน้อย 6 ตัวอักษร" },
  studentId10Digits: { en: "Student ID must be exactly 10 digits.", th: "รหัสนักศึกษาต้องมี 10 หลัก" },
  selectDormitory: { en: "Please select your dormitory.", th: "กรุณาเลือกหอพัก" },

  // Navigation
  home: { en: "Home", th: "หน้าหลัก" },
  myIssues: { en: "My Issues", th: "ปัญหาของฉัน" },
  guide: { en: "Guide", th: "คู่มือ" },
  admin: { en: "Admin", th: "ผู้ดูแลระบบ" },

  // Status
  submitted: { en: "Submitted", th: "ส่งแล้ว" },
  inProgress: { en: "In Progress", th: "กำลังดำเนินการ" },
  resolved: { en: "Resolved", th: "แก้ไขแล้ว" },

  // Time
  minutesAgo: { en: "m ago", th: "นาทีที่แล้ว" },
  hoursAgo: { en: "h ago", th: "ชั่วโมงที่แล้ว" },
  daysAgo: { en: "d ago", th: "วันที่แล้ว" },

  // Student Guide
  studentGuide: { en: "Student Guide", th: "คู่มือสำหรับนักศึกษา" },
  learnReportTrack: { en: "Learn how to report facility issues and track their status through the MFU Facility Report system.", th: "เรียนรู้วิธีการรายงานปัญหาสิ่งอำนวยความสะดวกและติดตามสถานะผ่านระบบ MFU Facility Report" },
  whatIsThisSystem: { en: "What is This System?", th: "ระบบนี้คืออะไร?" },
  systemDescription: { en: "The MFU Facility Report system is designed to help you quickly report any problems in your room or common areas around campus. Whether it's a leaky faucet, broken light, or dirty bathroom, you can submit a report and track its progress until it's fixed.", th: "ระบบ MFU Facility Report ออกแบบมาเพื่อช่วยให้คุณรายงานปัญหาในห้องหรือพื้นที่ส่วนกลางรอบมหาวิทยาลัยได้อย่างรวดเร็ว ไม่ว่าจะเป็นก๊อกน้ำรั่ว โคมไฟเสีย หรือห้องน้ำสกปรก คุณสามารถส่งรายงานและติดตามความคืบหน้าได้จนกว่าปัญหาจะได้รับการแก้ไข" },
  helpsMaintenance: { en: "This helps our maintenance team prioritize repairs and ensures your concerns are addressed promptly.", th: "สิ่งนี้ช่วยให้ทีมซ่อมบำรุงของเราจัดลำดับความสำคัญในการซ่อมแซมและรับรองว่าความกังวลของคุณจะได้รับการแก้ไขอย่างทันท่วงที" },
  howToReportIssue: { en: "How to Report an Issue", th: "วิธีการรายงานปัญหา" },
  goToReportIssue: { en: "Go to \"Report Issue\"", th: "ไปที่ \"รายงานปัญหา\"" },
  fromHomePage: { en: "From the home page, tap the \"Report Issue\" button at the bottom of your screen.", th: "จากหน้าแรก ให้แตะปุ่ม \"รายงานปัญหา\" ที่ด้านล่างของหน้าจอของคุณ" },
  enterRoomNumber: { en: "Enter Your Room Number", th: "ใส่หมายเลขห้องของคุณ" },
  typeRoomNumber: { en: "Type your room number (e.g., 301, 215). This is required so maintenance can find the exact location.", th: "พิมพ์หมายเลขห้องของคุณ (เช่น 301, 215) จำเป็นต้องระบุเพื่อให้ทีมซ่อมบำรุงหาตำแหน่งที่แน่นอนได้" },

  tapPhotoUpload: { en: "Tap the photo upload box and take a picture of the problem. A photo helps the maintenance team understand the issue better and work faster.", th: "แตะกล่องอัปโหลดรูปภาพและถ่ายรูปปัญหา รูปภาพช่วยให้ทีมซ่อมบำรุงเข้าใจปัญหาได้ดีขึ้นและทำงานได้เร็วขึ้น" },
  chooseCategory: { en: "Choose a Category", th: "เลือกหมวดหมู่" },
  selectIssueType: { en: "Select which type of issue it is:", th: "เลือกประเภทของปัญหา:" },
  plumbing: { en: "🚿 Plumbing: Water, toilet, shower", th: "🚿 ประปา: น้ำ, โถส้วม, ฝักบัว" },
  electrical: { en: "⚡ Electrical: Power outlets, lights", th: "⚡ ไฟฟ้า: ปลั๊กไฟ, โคมไฟ" },
  cleaning: { en: "🧹 Cleaning: Common areas", th: "🧹 การทำความสะอาด: พื้นที่ส่วนกลาง" },
  furniture: { en: "🪑 Furniture: Broken bed, desk, chair", th: "🪑 เฟอร์นิเจอร์: เตียงเสีย, โต๊ะ, เก้าอี้" },
  internet: { en: "📶 Internet/WiFi: Connection issues", th: "📶 อินเทอร์เน็ต/WiFi: ปัญหาการเชื่อมต่อ" },
  ac: { en: "❄️ AC: Temperature control", th: "❄️ แอร์: การควบคุมอุณหภูมิ" },
  other: { en: "📝 Other: Anything else", th: "📝 อื่นๆ: อะไรก็ได้" },
  writeDescription: { en: "Write a Description", th: "เขียนคำอธิบาย" },
  describeInDetail: { en: "Explain the problem in detail. Be specific! Instead of \"shower broken,\" say \"shower head is leaking every minute\" or \"water temperature cannot turn hot.\"", th: "อธิบายปัญหาโดยละเอียด ให้เฉพาะเจาะจง! แทนที่จะพูดว่า \"ฝักบัวเสีย\" ให้พูดว่า \"หัวฝักบัวรั่วทุกนาที\" หรือ \"อุณหภูมิน้ำไม่ร้อนได้\"" },
  selectSeverityLevel: { en: "Select Severity Level", th: "เลือกระดับความรุนแรง" },
  chooseUrgency: { en: "Choose how urgent the issue is:", th: "เลือกว่าปัญหานี้เร่งด่วนแค่ไหน:" },
  low: { en: "🟢 Low: Minor inconvenience (e.g., loose light fixture)", th: "🟢 ต่ำ: ความไม่สะดวกเล็กน้อย (เช่น ตัวยึดโคมไฟหลวม)" },
  medium: { en: "🟡 Medium: Affecting your daily life (e.g., outlet not working)", th: "🟡 ปานกลาง: ส่งผลต่อชีวิตประจำวัน (เช่น ปลั๊กไฟไม่ทำงาน)" },
  high: { en: "🔴 High: Urgent or safety risk (e.g., broken stair, leaking that could cause mold)", th: "🔴 สูง: เร่งด่วนหรือเสี่ยงต่อความปลอดภัย (เช่น บันไดเสีย, รั่วที่อาจก่อให้เกิดเชื้อรา)" },
  submitReport: { en: "Submit Your Report", th: "ส่งรายงานของคุณ" },
  receiveIssueId: { en: "Tap \"Submit Report\" and you'll receive an Issue ID (like MFU-001). Save this ID to track your report!", th: "แตะ \"ส่งรายงาน\" และคุณจะได้รับรหัสปัญหา (เช่น MFU-001) จดรหัสนี้ไว้เพื่อติดตามรายงานของคุณ!" },
  trackingIssues: { en: "Tracking Your Issues", th: "การติดตามปัญหาของคุณ" },
  afterSubmitting: { en: "After submitting a report, go to \"My Issues\" to track the status:", th: "หลังจากส่งรายงานแล้ว ให้ไปที่ \"ปัญหาของฉัน\" เพื่อติดตามสถานะ:" },
  tipsBetterReports: { en: "Tips for Better Reports", th: "เคล็ดลับสำหรับรายงานที่ดีขึ้น" },
  alwaysAddPhoto: { en: "Always Add a Photo", th: "เพิ่มรูปภาพเสมอ" },
  pictureWorth: { en: "A picture is worth a thousand words. Visual evidence helps the team diagnose and fix the problem faster.", th: "รูปภาพมีค่าเท่ากับคำพูดพันคำ หลักฐานภาพช่วยให้ทีมวินิจฉัยและแก้ไขปัญหาได้เร็วขึ้น" },
  beSpecificDescription: { en: "Be Specific in Description", th: "ให้เฉพาะเจาะจงในการอธิบาย" },
  provideDetails: { en: "Instead of vague descriptions, provide details:", th: "แทนที่จะใช้คำอธิบายที่คลุมเครือ ให้ระบุรายละเอียด:" },
  dontSay: { en: "❌ Don't: \"Water problem in bathroom\"", th: "❌ อย่าพูด: \"ปัญหาน้ำในห้องน้ำ\"" },
  doSay: { en: "✓ Do: \"Sink faucet is leaking from the base, dropping ~5 drops per minute\"", th: "✓ พูด: \"ก๊อกอ่างล้างหน้ารั่วจากฐาน ประมาณ 5 หยดต่อนาที\"" },
  setCorrectSeverity: { en: "Set Correct Severity", th: "ตั้งระดับความรุนแรงที่ถูกต้อง" },
  helpsPrioritize: { en: "Setting the right severity helps the team prioritize. Only mark as \"High\" if it's truly urgent or a safety issue.", th: "การตั้งระดับความรุนแรงที่ถูกต้องช่วยให้ทีมจัดลำดับความสำคัญได้ดีขึ้น ให้ทำเครื่องหมาย \"สูง\" เฉพาะเมื่อเร่งด่วนจริงๆ หรือเป็นปัญหาด้านความปลอดภัย" },
  saveIssueId: { en: "Save Your Issue ID", th: "บันทึกรหัสปัญหาของคุณ" },
  writeDownId: { en: "Write down your Issue ID (like MFU-001) somewhere safe. You'll need it to refer to your report.", th: "จดรหัสปัญหาของคุณ (เช่น MFU-001) ไว้ในที่ปลอดภัย คุณจะต้องใช้เพื่ออ้างอิงรายงานของคุณ" },
  whatNotToDo: { en: "What NOT to Do", th: "สิ่งที่ไม่ควรทำ" },
  dontDuplicate: { en: "Don't submit duplicate reports. Check \"My Issues\" first to see if you've already reported it.", th: "อย่าส่งรายงานซ้ำ ตรวจสอบ \"ปัญหาของฉัน\" ก่อนเพื่อดูว่าคุณได้รายงานแล้วหรือไม่" },
  dontReportOtherBuildings: { en: "Don't report issues not in your building. Only report problems in your residence hall or common areas you use.", th: "อย่ารายงานปัญหาที่ไม่ได้อยู่ในอาคารของคุณ รายงานเฉพาะปัญหาในหอพักหรือพื้นที่ส่วนกลางที่คุณใช้เท่านั้น" },
  dontMarkHigh: { en: "Don't mark something as \"High\" urgency if it's not truly urgent. This helps ensure actual emergencies get quick attention.", th: "อย่าทำเครื่องหมายเป็นความเร่งด่วน \"สูง\" ถ้าไม่เร่งด่วนจริงๆ สิ่งนี้ช่วยให้มั่นใจว่าสถานการณ์ฉุกเฉินจริงๆ จะได้รับการดูแลอย่างรวดเร็ว" },
  dontFixYourself: { en: "Don't try to fix problems yourself. Report them through the system. Unauthorized repairs can be dangerous.", th: "อย่าพยายามแก้ไขปัญหาด้วยตัวเอง รายงานผ่านระบบ การซ่อมที่ไม่ได้รับอนุญาตอาจเป็นอันตราย" },
  needHelp: { en: "Need Help?", th: "ต้องการความช่วยเหลือ?" },
  ifQuestions: { en: "If you have questions or encounter issues with the system:", th: "หากคุณมีคำถามหรือพบปัญหากับระบบ:" },
  contactRA: { en: "Contact your Residential Assistant (RA)", th: "ติดต่อผู้ช่วยหอพัก (RA) ของคุณ" },
  visitMainOffice: { en: "Visit the main office in your building", th: "เยี่ยมสำนักงานใหญ่ในอาคารของคุณ" },
  emailFacilities: { en: "Email your concern to facilities@mfu.ac.th", th: "ส่งอีเมลข้อกังวลของคุณไปที่ facilities@mfu.ac.th" },

  // Student Home
  issuesOverview: { en: "Issues Overview", th: "ภาพรวมปัญหา" },
  noIssuesReported: { en: "No issues reported yet", th: "ยังไม่มีปัญหาที่รายงาน" },
  beFirstToReport: { en: "Be the first to report an issue in your building!", th: "เป็นคนแรกที่รายงานปัญหาในอาคารของคุณ!" },
  tapPlusButton: { en: "Tap the + button to report a problem", th: "แตะปุ่ม + เพื่อรายงานปัญหา" },
  unknownRoom: { en: "Unknown room", th: "ไม่ระบุห้อง" },
  recentReportsIn: { en: "Recent Reports in", th: "รายงานล่าสุดใน" },

  // My Issues Page
  noIssuesSubmittedYet: { en: "No issues submitted yet", th: "ยังไม่มีปัญหาที่ส่ง" },
  reportProblemUsingPlus: { en: "Report a problem using the + button", th: "รายงานปัญหาโดยใช้ปุ่ม +" },
  active: { en: "Active", th: "กำลังดำเนินการ" },

  // Admin Guide Page
  backToDashboard: { en: "Back to Dashboard", th: "กลับไปยังแดชบอร์ด" },
  adminGuide: { en: "Admin Guide", th: "คู่มือผู้ดูแลระบบ" },
  adminGuideSubtitle: { en: "Learn how to use the MFU Facility Report system to manage campus facility issues.", th: "เรียนรู้วิธีใช้ระบบรายงานสิ่งอำนวยความสะดวก MFU เพื่อจัดการปัญหาสิ่งอำนวยความสะดวกในมหาวิทยาลัย" },
  overview: { en: "Overview", th: "ภาพรวม" },
  overviewDescription: { en: "The MFU Facility Report system helps administrators manage and track facility issues reported by students across campus buildings. As an admin, you can view all submitted issues, prioritize them by severity, update their status, and communicate resolution progress to students.", th: "ระบบรายงานสิ่งอำนวยความสะดวก MFU ช่วยให้ผู้ดูแลระบบจัดการและติดตามปัญหาสิ่งอำนวยความสะดวกที่นักศึกษารายงานในอาคารต่างๆ ของมหาวิทยาลัย ในฐานะผู้ดูแลระบบ คุณสามารถดูปัญหาที่ส่งทั้งหมด จัดลำดับความสำคัญตามความรุนแรง อัปเดตสถานะ และสื่อสารความคืบหน้าของการแก้ไขกับนักศึกษา" },
  dashboardNavigation: { en: "Dashboard Navigation", th: "การนำทางแดชบอร์ด" },
  filterIssues: { en: "Filter Issues", th: "กรองปัญหา" },
  filterIssuesDescription: { en: "Use the filter dropdown to view issues by:", th: "ใช้เมนูแบบเลื่อนลงเพื่อดูปัญหาตาม:" },
  buildingFilter: { en: "Building (F1, F2, Lamduan 3, etc.)", th: "อาคาร (F1, F2, Lamduan 3, ฯลฯ)" },
  categoryFilter: { en: "Category (Plumbing, Electrical, Cleaning, etc.)", th: "หมวดหมู่ (ประปา, ไฟฟ้า, การทำความสะอาด, ฯลฯ)" },
  statusFilter: { en: "Status (Submitted, In Progress, Resolved)", th: "สถานะ (ส่งแล้ว, กำลังดำเนินการ, แก้ไขแล้ว)" },
  sortOptions: { en: "Sort Options", th: "ตัวเลือกการเรียงลำดับ" },
  sortOptionsDescription: { en: "View issues sorted by severity (High → Medium → Low) or by date (newest first). Use the dropdown in the top right to change sorting.", th: "ดูปัญหาที่เรียงตามความรุนแรง (สูง → ปานกลาง → ต่ำ) หรือตามวันที่ (ล่าสุดก่อน) ใช้เมนูแบบเลื่อนลงด้านขวาบนเพื่อเปลี่ยนการเรียงลำดับ" },
  issueStatusWorkflow: { en: "Issue Status Workflow", th: "ขั้นตอนการทำงานสถานะปัญหา" },
  submittedDescription: { en: "Issue has been reported by a student. Review details and assign status.", th: "ปัญหาได้รับการรายงานโดยนักศึกษา ตรวจสอบรายละเอียดและกำหนดสถานะ" },
  inProgressDescription: { en: "Maintenance team is actively working on the issue. Click \"Mark In Progress\" to update status.", th: "ทีมซ่อมบำรุงกำลังทำงานแก้ไขปัญหาอยู่ คลิก \"ทำเครื่องหมายว่ากำลังดำเนินการ\" เพื่ออัปเดตสถานะ" },
  resolvedDescription: { en: "Issue has been fixed. Click \"Mark Resolved ✔️\" to finalize. Student will be notified.", th: "ปัญหาได้รับการแก้ไขแล้ว คลิก \"ทำเครื่องหมายว่าแก้ไขแล้ว ✔️\" เพื่อสิ้นสุด นักศึกษาจะได้รับแจ้ง" },
  viewingIssueDetails: { en: "Viewing Issue Details", th: "การดูรายละเอียดปัญหา" },
  viewingIssueDetailsDescription: { en: "Click on any issue card to open the detailed view. You'll see:", th: "คลิกที่การ์ดปัญหาใดก็ได้เพื่อเปิดมุมมองรายละเอียด คุณจะเห็น:" },
  issueIdDescription: { en: "Unique identifier for tracking", th: "ตัวระบุเฉพาะสำหรับการติดตาม" },
  buildingAndRoom: { en: "Building & Room:", th: "อาคารและห้อง:" },
  buildingAndRoomDescription: { en: "Exact location of the problem", th: "ตำแหน่งที่แน่นอนของปัญหา" },
  severityBadge: { en: "Severity Badge:", th: "ป้ายความรุนแรง:" },
  severityBadgeDescription: { en: "Low, Medium, or High priority", th: "ลำดับความสำคัญต่ำ ปานกลาง หรือสูง" },
  categoryDescription: { en: "Type of issue (Plumbing, Electrical, etc.)", th: "ประเภทของปัญหา (ประปา, ไฟฟ้า, ฯลฯ)" },
  descriptionDetail: { en: "Detailed explanation from student", th: "คำอธิบายโดยละเอียดจากนักศึกษา" },
  photoEvidence: { en: "Photo/Evidence:", th: "รูปภาพ/หลักฐาน:" },
  photoEvidenceDescription: { en: "Visual proof of the issue (if provided)", th: "หลักฐานภาพของปัญหา (หากมี)" },
  studentIdDescription: { en: "Contact information for follow-up", th: "ข้อมูลติดต่อสำหรับติดตาม" },
  bestPractices: { en: "Best Practices", th: "แนวปฏิบัติที่ดีที่สุด" },
  prioritizeBySeverity: { en: "Prioritize by Severity", th: "จัดลำดับความสำคัญตามความรุนแรง" },
  prioritizeBySeverityDescription: { en: "Always address high-severity issues first, especially safety-related ones. Use the \"Sort by Severity\" option to stay on top of urgent issues.", th: "แก้ไขปัญหาความรุนแรงสูงก่อนเสมอ โดยเฉพาะปัญหาที่เกี่ยวข้องกับความปลอดภัย ใช้ตัวเลือก \"เรียงตามความรุนแรง\" เพื่อติดตามปัญหาที่เร่งด่วน" },
  updateStatusPromptly: { en: "Update Status Promptly", th: "อัปเดตสถานะอย่างรวดเร็ว" },
  updateStatusPromptlyDescription: { en: "Keep status updated as work progresses. Mark issues \"In Progress\" when work begins and \"Resolved\" when completed. This helps students track their requests.", th: "อัปเดตสถานะตามความคืบหน้าของงาน ทำเครื่องหมายปัญหาว่า \"กำลังดำเนินการ\" เมื่อเริ่มงาน และ \"แก้ไขแล้ว\" เมื่อเสร็จ สิ่งนี้ช่วยให้นักศึกษาติดตามคำขอได้" },
  reviewLocationDetails: { en: "Review Location Details", th: "ตรวจสอบรายละเอียดตำแหน่ง" },
  reviewLocationDetailsDescription: { en: "Always note the building and room number when dispatching maintenance. Photo evidence is helpful for initial assessment.", th: "จดหมายเลขอาคารและห้องเสมอเมื่อส่งทีมซ่อมบำรุง หลักฐานรูปภาพมีประโยชน์สำหรับการประเมินเบื้องต้น" },
  filterByBuilding: { en: "Filter by Building", th: "กรองตามอาคาร" },
  filterByBuildingDescription: { en: "Use building filters to view issues by residence hall or facility. This helps coordinate maintenance efforts across campus.", th: "ใช้ตัวกรองอาคารเพื่อดูปัญหาตามหอพักหรือสิ่งอำนวยความสะดวก สิ่งนี้ช่วยประสานงานซ่อมบำรุงทั่วมหาวิทยาลัย" },
  troubleshooting: { en: "Troubleshooting", th: "การแก้ไขปัญหา" },
  issuesNotUpdating: { en: "Issues not updating?", th: "ปัญหาไม่อัปเดต?" },
  issuesNotUpdatingDescription: { en: "Try refreshing the page. If issues still don't load, check your internet connection.", th: "ลองรีเฟรชหน้าเว็บ หากปัญหายังไม่โหลด ตรวจสอบการเชื่อมต่ออินเทอร์เน็ต" },
  cantSeeCertainIssues: { en: "Can't see certain issues?", th: "ไม่เห็นปัญหาบางอย่าง?" },
  cantSeeCertainIssuesDescription: { en: "Check your filter settings. Make sure no filters are preventing you from viewing issues in specific buildings or categories.", th: "ตรวจสอบการตั้งค่าตัวกรอง ตรวจสอบให้แน่ใจว่าไม่มีตัวกรองใดป้องกันไม่ให้คุณดูปัญหาในอาคารหรือหมวดหมู่เฉพาะ" },
};

export function getUIText(key: keyof typeof UI_TEXTS, lang: Language) {
  return UI_TEXTS[key][lang] || UI_TEXTS[key].en;
}
