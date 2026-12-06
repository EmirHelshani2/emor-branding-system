import { Link, useSearchParams } from "react-router-dom";
import { ArrowRight, Check, Globe, Share2, Star } from "lucide-react";
import PremiumCard from "@/components/PremiumCard";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useLanguage } from "@/contexts/LanguageContext";
import { fadeUp } from "@/lib/motion";

const VALID_TABS = ["social", "website"] as const;

const Pricing = () => {
  const { lang, t } = useLanguage();
  const [searchParams] = useSearchParams();
  const tabParam = searchParams.get("tab") ?? "";
  const defaultTab = (VALID_TABS as readonly string[]).includes(tabParam) ? tabParam : "social";

  const socialPlans = [
    {
      nameEn: "Basic",
      nameAl: "Basic",
      monthly: "€79.99",
      platformsEn: "Instagram & Facebook",
      platformsAl: "Instagram & Facebook",
      toneEn: "Start with a consistent, professional presence.",
      toneAl: "Fillo me prani konsistente dhe profesionale.",
      highlight: false,
      featuresEn: [
        "3 posts per week",
        "3 stories per week",
        "Trending hashtags",
        "Basic guidance",
        "Guidance for ads included",
        "End of month report",
      ],
      featuresAl: [
        "3 postime në javë",
        "3 stories në javë",
        "Hashtags trending",
        "Guidancë bazike",
        "Guidancë për reklama",
        "Raport fund muaji",
      ],
    },
    {
      nameEn: "Standard",
      nameAl: "Standard",
      monthly: "€129.99",
      platformsEn: "Instagram & Facebook",
      platformsAl: "Instagram & Facebook",
      toneEn: "More content, better visuals, and animation videos.",
      toneAl: "Më shumë përmbajtje, vizuale dhe video animacioni.",
      highlight: true,
      featuresEn: [
        "Profile cleanup (bio, highlights, grid)",
        "4 posts per week",
        "4 stories per week",
        "Trending hashtags",
        "2 animation videos",
        "Basic guidance",
        "Guidance for ads included",
        "End of month report",
      ],
      featuresAl: [
        "Rregullim profili (bio, highlights, grid)",
        "4 postime në javë",
        "4 stories në javë",
        "Hashtags trending",
        "2 video animacioni",
        "Guidancë bazike",
        "Guidancë për reklama",
        "Raport fund muaji",
      ],
    },
    {
      nameEn: "Premium (Ads)",
      nameAl: "Premium (Ads)",
      monthly: "€299.99",
      platformsEn: "Instagram, Facebook & TikTok",
      platformsAl: "Instagram, Facebook & TikTok",
      toneEn: "Full management — ads, daily stories, TikTok, and DM replies.",
      toneAl: "Menaxhim i plotë — reklama, stories çdo ditë, TikTok dhe DM.",
      highlight: false,
      featuresEn: [
        "Instagram & Facebook Ads",
        "Profile cleanup (bio, highlights, grid)",
        "5 posts per week",
        "Daily stories",
        "Trending hashtags",
        "5 animation videos",
        "DM replies",
        "Custom highlights",
        "Full content plan",
        "End of month report",
      ],
      featuresAl: [
        "Reklama Instagram & Facebook",
        "Rregullim profili (bio, highlights, grid)",
        "5 postime në javë",
        "Stories çdo ditë",
        "Hashtags trending",
        "5 video animacioni",
        "Përgjigje DM",
        "Highlights të personalizuara",
        "Plan i plotë content",
        "Raport fund muaji",
      ],
    },
  ];

  const websitePlans = [
    {
      nameEn: "Full Custom Website",
      nameAl: "Website i Plotë Custom",
      oneTime: "€249.99",
      monthly: "€24.99",
      toneEn: "A fully custom multi-page website with admin panel and database.",
      toneAl: "Website shumë faqesh, plotësisht custom, me panel admin dhe bazë të dhënash.",
      highlight: true,
      featuresEn: [
        "Fully custom design",
        "Multiple pages based on your needs",
        "Business and product pricing presentation",
        "Admin page for updating prices",
        "Database support",
        "€24.99/month maintenance",
      ],
      featuresAl: [
        "Dizajn plotësisht custom",
        "Faqe të shumta sipas nevojave",
        "Prezantim i biznesit dhe çmimeve",
        "Panel admin për ndryshim çmimesh",
        "Mbështetje bazë të dhënash",
        "€24.99/muaj mirëmbajtje",
      ],
    },
  ];

  const PlanCard = ({
    name,
    tone,
    oneTime,
    monthly,
    platforms,
    features,
    highlight,
    badge,
  }: {
    name: string;
    tone: string;
    oneTime?: string | null;
    monthly: string;
    platforms?: string;
    features: string[];
    highlight: boolean;
    badge?: string | null | undefined;
  }) => (
    <PremiumCard
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      variants={fadeUp}
      className={`flex flex-col px-5 py-5 [&>div:last-child]:flex [&>div:last-child]:h-full [&>div:last-child]:flex-col ${
        highlight
          ? "border-primary/30 shadow-[0_20px_60px_-36px_rgba(212,177,61,0.5)]"
          : ""
      }`}
    >
      {badge && (
        <div className="relative mb-4 self-center inline-flex items-center gap-1 rounded-full border border-primary/20 bg-[hsl(230,25%,10%)] px-3 py-1 text-[0.62rem] font-semibold uppercase tracking-[0.16em] text-primary">
          <Star size={10} />
          {badge}
        </div>
      )}

      <h3 className="text-[1rem] font-bold text-white">{name}</h3>
      <p className="mt-1 text-[0.8rem] text-muted-foreground">{tone}</p>
      {name === "Basic" && <p className="mt-3 rounded-lg border border-primary/15 bg-primary/5 px-3 py-2 text-[0.8rem] text-primary">{t("Kjo ofertë është për bizneset e vogla.", "This offer is for small businesses.")}</p>}

      {platforms && (
        <p className="mt-2 text-[0.75rem] font-medium text-primary/80">{platforms}</p>
      )}

      <div className="mt-4 flex flex-wrap items-baseline gap-x-3 gap-y-1">
        <div>
          <span className="text-[1.75rem] font-extrabold tracking-[-0.05em] gold-gradient-text">
            {monthly}
          </span>
          <span className="ml-1 text-[0.78rem] text-muted-foreground">{oneTime ? t("/muaj mirëmbajtje", "/month maintenance") : t("/muaj", "/month")}</span>
        </div>
        {oneTime && (
          <div className="w-full text-[0.85rem] text-muted-foreground">
            <span className="font-semibold text-white">{oneTime}</span> {t("njëherë", "one-time")}
          </div>
        )}
      </div>

      <div className="mt-4 flex-1 space-y-2 rounded-xl border border-white/8 bg-white/[0.025] p-3.5">
        {features.map((f) => (
          <div key={f} className="flex items-start gap-2 text-[0.8rem] text-muted-foreground">
            <Check size={13} className="mt-0.5 shrink-0 text-primary" />
            {f}
          </div>
        ))}
      </div>

      <Link
        to={`/contact?package=${encodeURIComponent(name)}`}
        className={highlight ? "btn-primary mt-4 w-full !text-[0.875rem]" : "btn-secondary mt-4 w-full !text-[0.875rem]"}
      >
        {t("Fillo tani", "Get started")} <ArrowRight size={14} />
      </Link>
    </PremiumCard>
  );

  return (
    <main className="pb-14 md:pb-16">
      <section className="section-padding pt-10">
        <div className="container mx-auto px-4 lg:px-8">
          <Tabs defaultValue={defaultTab}>
            <div className="mb-8 overflow-x-auto">
              <TabsList className="inline-flex h-auto gap-1.5 rounded-2xl border border-white/10 bg-white/[0.03] p-1.5">
                <TabsTrigger
                  value="social"
                  className="flex items-center gap-2 rounded-xl px-4 py-2 text-[0.82rem] font-medium transition data-[state=active]:bg-primary/15 data-[state=active]:text-primary"
                >
                  <Share2 size={14} />
                  {t("Social Media", "Social Media")}
                </TabsTrigger>
                <TabsTrigger
                  value="website"
                  className="flex items-center gap-2 rounded-xl px-4 py-2 text-[0.82rem] font-medium transition data-[state=active]:bg-primary/15 data-[state=active]:text-primary"
                >
                  <Globe size={14} />
                  {t("Website", "Website")}
                </TabsTrigger>
              </TabsList>
            </div>

            <TabsContent value="social">
              <div className="mb-5">
                <h2 className="text-[1.25rem] font-bold text-white">
                  {t("Menaxhim i Rrjeteve Sociale", "Social Media Management")}
                </h2>
                <p className="mt-1 text-[0.875rem] text-muted-foreground">
                  {t(
                    "Paketa mujore të qarta për biznesin tuaj.",
                    "Clear monthly packages for your business."
                  )}
                </p>
              </div>
              <div className="grid gap-5 md:grid-cols-3">
                {socialPlans.map((plan) => (
                  <PlanCard
                    key={plan.nameEn}
                    name={t(plan.nameAl, plan.nameEn)}
                    tone={t(plan.toneAl, plan.toneEn)}
                    monthly={plan.monthly}
                    platforms={t(plan.platformsAl, plan.platformsEn)}
                    features={lang === "al" ? plan.featuresAl : plan.featuresEn}
                    highlight={plan.highlight}
                    badge={plan.highlight ? t("Më i zgjedhuri", "Most popular") : null}
                  />
                ))}
              </div>
            </TabsContent>

            <TabsContent value="website">
              <div className="mb-5">
                <h2 className="text-[1.25rem] font-bold text-white">
                  {t("Zhvillim Websitesh", "Website Development")}
                </h2>
                <p className="mt-1 text-[0.875rem] text-muted-foreground">
                  {t(
                    "Çmim njëherë + mirëmbajtje mujore.",
                    "One-time price plus monthly maintenance."
                  )}
                </p>
              </div>
              <div className="grid gap-5 max-w-lg">
                {websitePlans.map((plan) => (
                  <PlanCard
                    key={plan.nameEn}
                    name={t(plan.nameAl, plan.nameEn)}
                    tone={t(plan.toneAl, plan.toneEn)}
                    oneTime={plan.oneTime}
                    monthly={plan.monthly}
                    features={lang === "al" ? plan.featuresAl : plan.featuresEn}
                    highlight={plan.highlight}
                    badge={plan.highlight ? t("Rekomanduar", "Recommended") : null}
                  />
                ))}
              </div>
            </TabsContent>


          </Tabs>

          <PremiumCard
            interactive={false}
            className="mt-6 px-5 py-5 text-center md:px-7"
          >
            <span className="premium-badge mx-auto">
              <span className="h-1.5 w-1.5 rounded-full bg-primary shadow-[0_0_14px_rgba(212,177,61,0.8)]" />
              {t("Ofertë e personalizuar", "Custom offer")}
            </span>
            <h3 className="mt-4 text-[1.25rem] font-bold tracking-[-0.03em] text-white">
              {t("Keni nevojë për diçka specifike?", "Need something specific?")}
            </h3>
            <p className="mx-auto mt-2 max-w-md text-[0.875rem] text-muted-foreground">
              {t(
                "Na kontaktoni dhe do të krijoni paketë të personalizuar sipas nevojave tuaja.",
                "Contact us and we will build a custom package based on your exact needs."
              )}
            </p>
            <Link to="/contact?package=Custom" className="btn-primary mt-5 inline-flex">
              {t("Kontakto tani", "Contact us")} <ArrowRight size={15} />
            </Link>
          </PremiumCard>
        </div>
      </section>
    </main>
  );
};

export default Pricing;
