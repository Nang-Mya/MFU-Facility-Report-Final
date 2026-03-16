import { ChevronLeft, CheckCircle2, FileText, Camera, AlertCircle, Lightbulb } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { useLanguage } from "@/context/LanguageContext";
import { LanguageToggle } from "@/components/LanguageToggle";
import { getUIText, formatNumber } from "@/lib/i18n";

export function StudentGuidePage() {
  const { setCurrentView } = useApp();
  const { lang } = useLanguage();

  return (
    <div className="min-h-screen bg-background pb-8">
      <div className="max-w-3xl mx-auto px-4 md:px-8 py-4 md:py-8 relative">
        <div className="absolute top-4 right-4">
          <LanguageToggle />
        </div>
        {/* Back button */}
        <button
          onClick={() => setCurrentView("home")}
          className="flex items-center gap-1 text-sm md:text-base text-muted-foreground mb-6 md:mb-8 hover:text-foreground transition"
        >
          <ChevronLeft className="h-4 w-4 md:h-5 md:w-5" />
          {getUIText("back", lang)} {getUIText("home", lang).toLowerCase()}
        </button>

        <div className="space-y-8 md:space-y-12">
          {/* Header */}
          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2">{getUIText("studentGuide", lang)}</h1>
            <p className="text-muted-foreground text-base md:text-lg">{getUIText("learnReportTrack", lang)}</p>
          </div>

          {/* Overview */}
          <section>
            <h2 className="text-2xl font-bold text-foreground mb-4">{getUIText("whatIsThisSystem", lang)}</h2>
            <div className="bg-card rounded-xl p-5 md:p-6 card-shadow">
              <p className="text-foreground leading-relaxed mb-4">
                {getUIText("systemDescription", lang)}
              </p>
              <p className="text-muted-foreground">
                {getUIText("helpsMaintenance", lang)}
              </p>
            </div>
          </section>

          {/* How to Report an Issue */}
          <section>
            <h2 className="text-2xl font-bold text-foreground mb-4">{getUIText("howToReportIssue", lang)}</h2>
            <div className="space-y-4">
              <div className="bg-secondary/30 rounded-xl p-4 md:p-5 border border-border">
                <div className="flex items-start gap-3 md:gap-4 mb-3">
                  <div className="bg-primary text-primary-foreground rounded-full w-8 h-8 md:w-10 md:h-10 flex items-center justify-center shrink-0 font-bold text-sm md:text-base">{formatNumber(1, lang)}</div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-foreground mb-2">{getUIText("goToReportIssue", lang)}</h3>
                    <p className="text-muted-foreground text-sm">{getUIText("fromHomePage", lang)}</p>
                  </div>
                </div>
              </div>

              <div className="bg-secondary/30 rounded-xl p-4 md:p-5 border border-border">
                <div className="flex items-start gap-3 md:gap-4 mb-3">
                  <div className="bg-primary text-primary-foreground rounded-full w-8 h-8 md:w-10 md:h-10 flex items-center justify-center shrink-0 font-bold text-sm md:text-base">{formatNumber(2, lang)}</div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-foreground mb-2">{getUIText("enterRoomNumber", lang)}</h3>
                    <p className="text-muted-foreground text-sm">{getUIText("typeRoomNumber", lang)}</p>
                  </div>
                </div>
              </div>

              <div className="bg-secondary/30 rounded-xl p-4 md:p-5 border border-border">
                <div className="flex items-start gap-3 md:gap-4 mb-3">
                  <div className="bg-primary text-primary-foreground rounded-full w-8 h-8 md:w-10 md:h-10 flex items-center justify-center shrink-0 font-bold text-sm md:text-base">{formatNumber(3, lang)}</div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-foreground mb-2">{getUIText("takePhoto", lang)}</h3>
                    <p className="text-muted-foreground text-sm">{getUIText("tapPhotoUpload", lang)}</p>
                  </div>
                </div>
              </div>

              <div className="bg-secondary/30 rounded-xl p-4 md:p-5 border border-border">
                <div className="flex items-start gap-3 md:gap-4 mb-3">
                  <div className="bg-primary text-primary-foreground rounded-full w-8 h-8 md:w-10 md:h-10 flex items-center justify-center shrink-0 font-bold text-sm md:text-base">{formatNumber(4, lang)}</div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-foreground mb-2">{getUIText("chooseCategory", lang)}</h3>
                    <p className="text-muted-foreground text-sm">{getUIText("selectIssueType", lang)}</p>
                    <ul className="text-muted-foreground text-sm mt-2 space-y-1">
                      <li>{getUIText("plumbing", lang)}</li>
                      <li>{getUIText("electrical", lang)}</li>
                      <li>{getUIText("cleaning", lang)}</li>
                      <li>{getUIText("furniture", lang)}</li>
                      <li>{getUIText("internet", lang)}</li>
                      <li>{getUIText("ac", lang)}</li>
                      <li>{getUIText("other", lang)}</li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className="bg-secondary/30 rounded-xl p-4 md:p-5 border border-border">
                <div className="flex items-start gap-3 md:gap-4 mb-3">
                  <div className="bg-primary text-primary-foreground rounded-full w-8 h-8 md:w-10 md:h-10 flex items-center justify-center shrink-0 font-bold text-sm md:text-base">{formatNumber(5, lang)}</div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-foreground mb-2">{getUIText("writeDescription", lang)}</h3>
                    <p className="text-muted-foreground text-sm">{getUIText("describeInDetail", lang)}</p>
                  </div>
                </div>
              </div>

              <div className="bg-secondary/30 rounded-xl p-4 md:p-5 border border-border">
                <div className="flex items-start gap-3 md:gap-4 mb-3">
                  <div className="bg-primary text-primary-foreground rounded-full w-8 h-8 md:w-10 md:h-10 flex items-center justify-center shrink-0 font-bold text-sm md:text-base">{formatNumber(6, lang)}</div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-foreground mb-2">{getUIText("selectSeverityLevel", lang)}</h3>
                    <p className="text-muted-foreground text-sm">{getUIText("chooseUrgency", lang)}</p>
                    <ul className="text-muted-foreground text-sm mt-2 space-y-1">
                      <li>{getUIText("low", lang)}</li>
                      <li>{getUIText("medium", lang)}</li>
                      <li>{getUIText("high", lang)}</li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className="bg-secondary/30 rounded-xl p-4 md:p-5 border border-border">
                <div className="flex items-start gap-3 md:gap-4 mb-3">
                  <div className="bg-primary text-primary-foreground rounded-full w-8 h-8 md:w-10 md:h-10 flex items-center justify-center shrink-0 font-bold text-sm md:text-base">{formatNumber(7, lang)}</div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-foreground mb-2">{getUIText("submitReport", lang)}</h3>
                    <p className="text-muted-foreground text-sm">{getUIText("receiveIssueId", lang)}</p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Tracking Your Issues */}
          <section>
            <h2 className="text-2xl font-bold text-foreground mb-4">{getUIText("trackingIssues", lang)}</h2>
            <div className="bg-card rounded-xl p-5 md:p-6 card-shadow mb-4">
              <p className="text-foreground mb-4">{getUIText("afterSubmitting", lang)}</p>
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-yellow-500/20 text-yellow-600 rounded-full flex items-center justify-center shrink-0 text-xs font-bold">S</div>
                  <div>
                    <p className="text-foreground font-semibold text-sm">{getUIText("submitted", lang)}</p>
                    <p className="text-muted-foreground text-sm">Your report has been received. Admin will review it soon.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-blue-500/20 text-blue-600 rounded-full flex items-center justify-center shrink-0 text-xs font-bold">P</div>
                  <div>
                    <p className="text-foreground font-semibold text-sm">{getUIText("inProgress", lang)}</p>
                    <p className="text-muted-foreground text-sm">Maintenance is working on fixing your issue.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-green-500/20 text-green-600 rounded-full flex items-center justify-center shrink-0 text-xs font-bold">✓</div>
                  <div>
                    <p className="text-foreground font-semibold text-sm">{getUIText("resolved", lang)}</p>
                    <p className="text-muted-foreground text-sm">Your issue has been fixed!</p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Tips for Better Reports */}
          <section>
            <h2 className="text-2xl font-bold text-foreground mb-4">{getUIText("tipsBetterReports", lang)}</h2>
            <div className="space-y-3 md:space-y-4">
              <div className="bg-card rounded-xl p-5 md:p-6 card-shadow">
                <h3 className="font-semibold text-foreground mb-3 flex items-center gap-2">
                  <Camera className="h-5 w-5 text-primary" />
                  {getUIText("alwaysAddPhoto", lang)}
                </h3>
                <p className="text-muted-foreground">{getUIText("pictureWorth", lang)}</p>
              </div>

              <div className="bg-card rounded-xl p-5 md:p-6 card-shadow">
                <h3 className="font-semibold text-foreground mb-3 flex items-center gap-2">
                  <FileText className="h-5 w-5 text-primary" />
                  {getUIText("beSpecificDescription", lang)}
                </h3>
                <p className="text-muted-foreground mb-3">{getUIText("provideDetails", lang)}</p>
                <div className="space-y-2">
                  <p className="text-sm"><span className="text-red-600">{getUIText("dontSay", lang)}</span></p>
                  <p className="text-sm"><span className="text-green-600">{getUIText("doSay", lang)}</span></p>
                </div>
              </div>

              <div className="bg-card rounded-xl p-5 md:p-6 card-shadow">
                <h3 className="font-semibold text-foreground mb-3 flex items-center gap-2">
                  <AlertCircle className="h-5 w-5 text-primary" />
                  {getUIText("setCorrectSeverity", lang)}
                </h3>
                <p className="text-muted-foreground">{getUIText("helpsPrioritize", lang)}</p>
              </div>

              <div className="bg-card rounded-xl p-5 md:p-6 card-shadow">
                <h3 className="font-semibold text-foreground mb-3 flex items-center gap-2">
                  <Lightbulb className="h-5 w-5 text-primary" />
                  {getUIText("saveIssueId", lang)}
                </h3>
                <p className="text-muted-foreground">{getUIText("writeDownId", lang)}</p>
              </div>
            </div>
          </section>

          {/* What NOT to Do */}
          <section>
            <h2 className="text-2xl font-bold text-foreground mb-4">{getUIText("whatNotToDo", lang)}</h2>
            <div className="bg-destructive/10 rounded-xl p-5 md:p-6 border border-destructive/30 space-y-3">
              <div className="flex items-start gap-3">
                <span className="text-destructive font-bold text-lg">✕</span>
                <p className="text-muted-foreground">{getUIText("dontDuplicate", lang)}</p>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-destructive font-bold text-lg">✕</span>
                <p className="text-muted-foreground">{getUIText("dontReportOtherBuildings", lang)}</p>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-destructive font-bold text-lg">✕</span>
                <p className="text-muted-foreground">{getUIText("dontMarkHigh", lang)}</p>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-destructive font-bold text-lg">✕</span>
                <p className="text-muted-foreground">{getUIText("dontFixYourself", lang)}</p>
              </div>
            </div>
          </section>

          {/* Need Help? */}
          <section>
            <h2 className="text-2xl font-bold text-foreground mb-4">{getUIText("needHelp", lang)}</h2>
            <div className="bg-card rounded-xl p-5 md:p-6 card-shadow">
              <p className="text-foreground mb-4">{getUIText("ifQuestions", lang)}</p>
              <ul className="text-muted-foreground space-y-2">
                <li className="flex items-start gap-2">
                  <span className="text-primary font-bold">•</span>
                  <span>{getUIText("contactRA", lang)}</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary font-bold">•</span>
                  <span>{getUIText("visitMainOffice", lang)}</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary font-bold">•</span>
                  <span>{getUIText("emailFacilities", lang)}</span>
                </li>
              </ul>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
