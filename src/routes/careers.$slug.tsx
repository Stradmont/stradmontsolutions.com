import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useState } from "react";
import { SiteNav } from "@/components/SiteNav";
import { SiteFooter } from "@/components/SiteFooter";
import { fetchCareerBySlug, submitCareerApplication, CareerRecord } from "@/lib/api";
import { SITE_CONFIG } from "@/lib/site-config";
import { ArrowLeft, ArrowUpRight, CheckCircle2, Loader2 } from "lucide-react";

export const Route = createFileRoute("/careers/$slug")({
  loader: async ({ params }) => {
    try {
      const career = await fetchCareerBySlug(params.slug);
      if (!career) throw notFound();
      return { career };
    } catch {
      throw notFound();
    }
  },
  head: ({ loaderData }) => {
    const career = loaderData?.career as CareerRecord | undefined;
    const title = career
      ? `${career.title} | Careers at ${SITE_CONFIG.name}`
      : `Career Opportunity | ${SITE_CONFIG.name}`;
    const desc = career?.summary || `Career opportunity at ${SITE_CONFIG.name}`;
    const normalizedType = career?.type?.toLowerCase().includes("part")
      ? "PART_TIME"
      : career?.type?.toLowerCase().includes("contract")
        ? "CONTRACTOR"
        : "FULL_TIME";

    return {
      meta: [
        { title },
        { name: "description", content: desc },
        { property: "og:title", content: title },
        { property: "og:description", content: desc },
        { property: "og:type", content: "website" },
        { property: "og:url", content: `${SITE_CONFIG.url}/careers/${career?.slug}` },
        { property: "og:image", content: SITE_CONFIG.ogImage },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:title", content: title },
        { name: "twitter:description", content: desc },
        { name: "twitter:image", content: SITE_CONFIG.ogImage },
      ],
      links: [
        {
          rel: "canonical",
          href: `${SITE_CONFIG.url}/careers/${career?.slug}`,
        },
      ],
      scripts: career
        ? [
            {
              type: "application/ld+json",
              children: JSON.stringify({
                "@context": "https://schema.org",
                "@graph": [
                  {
                    "@type": "JobPosting",
                    "@id": `${SITE_CONFIG.url}/careers/${career.slug}#jobposting`,
                    title: career.title,
                    description: career.descriptionHtml || career.summary,
                    datePosted: career.createdAt,
                    employmentType: normalizedType,
                    directApply: true,
                    hiringOrganization: {
                      "@type": "Organization",
                      "@id": `${SITE_CONFIG.url}/#organization`,
                      name: SITE_CONFIG.name,
                      sameAs: SITE_CONFIG.url,
                      logo: `${SITE_CONFIG.url}/favicon.svg`,
                    },
                    jobLocationType: "TELECOMMUTE",
                    applicantLocationRequirements: {
                      "@type": "Country",
                      name: "CA",
                    },
                  },
                  {
                    "@type": "BreadcrumbList",
                    itemListElement: [
                      {
                        "@type": "ListItem",
                        position: 1,
                        name: "Home",
                        item: `${SITE_CONFIG.url}/`,
                      },
                      {
                        "@type": "ListItem",
                        position: 2,
                        name: "Careers",
                        item: `${SITE_CONFIG.url}/careers`,
                      },
                      {
                        "@type": "ListItem",
                        position: 3,
                        name: career.title,
                        item: `${SITE_CONFIG.url}/careers/${career.slug}`,
                      },
                    ],
                  },
                ],
              }),
            },
          ]
        : [],
    };
  },
  component: CareerDetailPage,
  notFoundComponent: CareerNotFound,
});

function CareerNotFound() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteNav />
      <main
        id="main-content"
        className="flex min-h-[70svh] flex-col items-center justify-center px-6 text-center"
      >
        <span className="eyebrow">404</span>
        <h1 className="mt-3 font-display text-3xl font-extrabold text-foreground sm:text-4xl">
          Position not found
        </h1>
        <p className="mt-3 max-w-md text-sm leading-relaxed text-muted-foreground">
          This role may have been filled or is no longer accepting applications.
        </p>
        <Link
          to="/careers"
          className="mt-7 inline-flex items-center gap-2 rounded-full border border-border bg-background px-5 py-2.5 text-xs font-semibold text-foreground transition-all hover:border-primary/40 hover:bg-secondary"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to careers
        </Link>
      </main>
      <SiteFooter />
    </div>
  );
}

function CareerDetailPage() {
  const { career } = Route.useLoaderData() as { career: CareerRecord };

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [portfolioUrl, setPortfolioUrl] = useState("");
  const [linkedinUrl, setLinkedinUrl] = useState("");
  const [resumeUrl, setResumeUrl] = useState("");
  const [coverLetter, setCoverLetter] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const applyEmail = career.applyEmail || `careers@${SITE_CONFIG.domain}`;
  const applySubject = encodeURIComponent(
    `Application: ${career.title} (${career.slug})`,
  );
  const mailtoUrl = `mailto:${applyEmail}?subject=${applySubject}`;

  const metaItems = [career.department, career.location, career.type, career.experience].filter(
    Boolean,
  );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (fullName.trim().length < 2) {
      setErrorMsg("Please enter your full name.");
      return;
    }
    if (!email.trim() || !email.includes("@")) {
      setErrorMsg("Please enter a valid email address.");
      return;
    }
    if (coverLetter.trim().length < 20) {
      setErrorMsg("Please write a short note about your background (at least 20 characters).");
      return;
    }

    setSubmitting(true);
    try {
      await submitCareerApplication(career.slug, {
        fullName: fullName.trim(),
        email: email.trim(),
        phone: phone.trim() || undefined,
        portfolioUrl: portfolioUrl.trim() || undefined,
        linkedinUrl: linkedinUrl.trim() || undefined,
        resumeUrl: resumeUrl.trim() || undefined,
        coverLetter: coverLetter.trim(),
      });
      setSubmitted(true);
    } catch (err) {
      setErrorMsg(
        err instanceof Error
          ? err.message
          : "Something went wrong while submitting your application. Please try again.",
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteNav />

      <main id="main-content" className="animate-page-transition">
        {/* Header */}
        <header className="surface-ambient border-b border-border pt-28 pb-10 sm:pt-44 sm:pb-16">
          <div className="mx-auto max-w-3xl px-5 sm:px-6">
            <Link
              to="/careers"
              className="group inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              <ArrowLeft className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-x-0.5" />
              <span>Careers</span>
            </Link>

            <h1 className="mt-4 article-title text-foreground sm:mt-5">{career.title}</h1>

            {career.summary && (
              <p className="mt-3 text-base leading-relaxed text-muted-foreground sm:mt-4 sm:text-lg">
                {career.summary}
              </p>
            )}

            <div className="mt-6 flex flex-col gap-4 border-t border-border/70 pt-5 sm:mt-8 sm:flex-row sm:items-center sm:justify-between sm:pt-6">
              <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-muted-foreground">
                {metaItems.map((item, idx) => (
                  <span key={item} className="inline-flex items-center gap-2">
                    {idx > 0 && <span className="text-border">·</span>}
                    <span className={idx === 0 ? "font-semibold text-primary" : ""}>{item}</span>
                  </span>
                ))}
              </div>

              <a
                href={career.applyUrl || "#apply-form"}
                target={career.applyUrl ? "_blank" : undefined}
                rel={career.applyUrl ? "noopener noreferrer" : undefined}
                className="w-full sm:w-auto inline-flex shrink-0 items-center justify-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold text-primary-foreground shadow-lift transition-transform duration-200 hover:-translate-y-0.5"
                style={{ background: "var(--gradient-electric)" }}
              >
                <span>Apply for this role</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </header>

        {/* Role Description */}
        <section className="mx-auto max-w-3xl px-5 py-12 sm:px-6 sm:py-16">
          <div
            className="max-w-none text-base leading-relaxed text-muted-foreground [&_h2]:font-display [&_h2]:text-xl sm:[&_h2]:text-2xl [&_h2]:font-bold [&_h2]:tracking-tight [&_h2]:text-foreground [&_h2]:mt-10 [&_h2]:mb-3 first:[&_h2]:mt-0 [&_h3]:font-display [&_h3]:text-lg [&_h3]:font-bold [&_h3]:text-foreground [&_h3]:mt-8 [&_h3]:mb-2 [&_p]:mb-5 [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:mb-6 [&_ul]:space-y-2 [&_ol]:list-decimal [&_ol]:pl-5 [&_ol]:mb-6 [&_ol]:space-y-2 [&_strong]:font-semibold [&_strong]:text-foreground [&_a]:text-primary [&_a]:underline hover:[&_a]:opacity-80"
            dangerouslySetInnerHTML={{ __html: career.descriptionHtml }}
          />

          {/* Application Form */}
          <div
            id="apply-form"
            className="mt-14 scroll-mt-28 rounded-2xl border border-border bg-secondary/25 p-6 sm:p-8"
          >
            <div className="mb-6">
              <h2 className="font-display text-xl font-bold text-foreground sm:text-2xl">
                Apply for {career.title}
              </h2>
              <p className="mt-1.5 text-sm text-muted-foreground">
                Submit your details below and our team will review your application directly.
              </p>
            </div>

            {submitted ? (
              <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-6 text-center">
                <CheckCircle2 className="mx-auto h-9 w-9 text-emerald-600" />
                <h3 className="mt-3 font-display text-lg font-bold text-foreground">
                  Application received
                </h3>
                <p className="mt-1.5 text-sm text-muted-foreground">
                  Thank you, {fullName}. We have received your application for{" "}
                  <span className="font-semibold text-foreground">{career.title}</span> and sent a
                  confirmation to <span className="font-medium text-foreground">{email}</span>.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                {errorMsg && (
                  <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs font-medium text-red-700">
                    {errorMsg}
                  </div>
                )}

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="apply-name"
                      className="mb-1.5 block text-xs font-semibold text-foreground"
                    >
                      Full name <span className="text-red-500">*</span>
                    </label>
                    <input
                      id="apply-name"
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Alex Morgan"
                      className="w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/70 focus:border-primary focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="apply-email"
                      className="mb-1.5 block text-xs font-semibold text-foreground"
                    >
                      Email address <span className="text-red-500">*</span>
                    </label>
                    <input
                      id="apply-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="alex@example.com"
                      className="w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/70 focus:border-primary focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="apply-phone"
                      className="mb-1.5 block text-xs font-semibold text-foreground"
                    >
                      Phone (optional)
                    </label>
                    <input
                      id="apply-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+1 (555) 000-0000"
                      className="w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/70 focus:border-primary focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="apply-resume"
                      className="mb-1.5 block text-xs font-semibold text-foreground"
                    >
                      Resume / CV link (Google Drive, PDF, etc.)
                    </label>
                    <input
                      id="apply-resume"
                      type="url"
                      value={resumeUrl}
                      onChange={(e) => setResumeUrl(e.target.value)}
                      placeholder="https://drive.google.com/..."
                      className="w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/70 focus:border-primary focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="apply-portfolio"
                      className="mb-1.5 block text-xs font-semibold text-foreground"
                    >
                      GitHub / Portfolio URL
                    </label>
                    <input
                      id="apply-portfolio"
                      type="url"
                      value={portfolioUrl}
                      onChange={(e) => setPortfolioUrl(e.target.value)}
                      placeholder="https://github.com/..."
                      className="w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/70 focus:border-primary focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="apply-linkedin"
                      className="mb-1.5 block text-xs font-semibold text-foreground"
                    >
                      LinkedIn profile
                    </label>
                    <input
                      id="apply-linkedin"
                      type="url"
                      value={linkedinUrl}
                      onChange={(e) => setLinkedinUrl(e.target.value)}
                      placeholder="https://linkedin.com/in/..."
                      className="w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/70 focus:border-primary focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="apply-note"
                    className="mb-1.5 block text-xs font-semibold text-foreground"
                  >
                    Tell us about your work and why this role fits{" "}
                    <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    id="apply-note"
                    rows={4}
                    required
                    value={coverLetter}
                    onChange={(e) => setCoverLetter(e.target.value)}
                    placeholder="Share relevant projects, systems you have built or secured, and what interests you about Stradmont..."
                    className="w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/70 focus:border-primary focus:outline-none resize-y"
                  />
                </div>

                <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center sm:justify-between">
                  <p className="text-xs text-muted-foreground">
                    Prefer email? Write to{" "}
                    <a
                      href={mailtoUrl}
                      className="font-medium text-primary hover:underline break-all sm:break-normal"
                    >
                      {applyEmail}
                    </a>
                    .
                  </p>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-primary-foreground shadow-lift transition-all duration-200 hover:-translate-y-0.5 disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer"
                    style={{ background: "var(--gradient-electric)" }}
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        <span>Submitting...</span>
                      </>
                    ) : (
                      <>
                        <span>Submit application</span>
                        <ArrowUpRight className="h-4 w-4" />
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
