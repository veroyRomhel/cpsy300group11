// CPSY 300 Team Project, Phase 3 — the privacy page of group11's recipe dashboard.
import Link from "next/link";

export const metadata = { title: "Privacy" };

export default function PrivacyPage() {
  return (
    <main className="mx-auto w-full max-w-2xl flex-1 space-y-5 p-6 text-zinc-900">
      <Link className="text-sm underline" href="/">← Dashboard</Link>
      <h1 className="text-3xl font-bold">Privacy</h1>

      <p>
        This site is run by team group11 (Adel Tammam, Romhel Veroy and Jonah Gile) as a student project at SAIT. Run as a business in Alberta, it would be subject to
        Alberta&apos;s Personal Information Protection Act (PIPA) and Canada&apos;s PIPEDA. PIPA applies because a private business in Alberta collects
        personal information (a visitor&apos;s GitHub name and their review) in the course of its business. PIPEDA applies as well because that
        information crosses borders: the reviews are stored in the United States, and GitHub and Microsoft are US companies.
      </p>

      <section className="space-y-1">
        <h2 className="text-xl font-semibold">What we collect</h2>
        <p>
          When you sign in with GitHub and send a review, we keep: your GitHub user name, the rating you choose, your comment, which recipe you
          reviewed, and the date and time you sent it. From your comment we also work out and keep its sentiment (positive, negative, neutral or
          mixed, with its scores) and its key phrases. Your GitHub name, the recipe and the rating also appear in our app&apos;s log line for each
          review, kept in Azure Application Insights. In your browser, the sign-in sets a session cookie (AppServiceAuthSession) so the site knows
          you are signed in. We do not keep your email address, your GitHub password or anything else from your GitHub account, and visitors who
          only look at the dashboard are not asked for anything.
        </p>
      </section>

      <section className="space-y-1">
        <h2 className="text-xl font-semibold">Why we collect it</h2>
        <p>
          Your GitHub name shows who wrote each review, so only real people can review and other visitors can see whose opinion it is. The rating,
          comment and recipe are the review itself. The time puts the latest reviews first. The sentiment and key phrases sum up each comment on
          the dashboard. The log line lets us check that each review was stored and find problems. The sign-in cookie keeps you signed in while
          you write a review. We collect nothing beyond this.
        </p>
      </section>

      <section className="space-y-1">
        <h2 className="text-xl font-semibold">Who sees it, and where it is stored</h2>
        <p>
          Anyone who opens the dashboard can see each review&apos;s GitHub name, rating, comment, sentiment and key phrases. The reviews are stored
          in our Azure Cosmos DB account in the West US region, in the United States. Each comment is sent to Azure AI Language (Microsoft, in the
          Canada Central region) to work out its mood; only the comment&apos;s text is sent, not your name. GitHub, a US company, handles the
          sign-in. The log lines are kept in the Log Analytics workspace behind our Application Insights, in the Canada Central region. So your
          review leaves Canada: it is stored in the United States, and the sign-in goes through GitHub in the United States.
        </p>
      </section>

      <section className="space-y-1">
        <h2 className="text-xl font-semibold">How long we keep it</h2>
        <p>
          The reviews are kept until we take the project down at the end of the term (December 2026), when the whole Azure resource group,
          including the Cosmos DB account, is deleted. The log lines with your GitHub name are kept until the log workspace&apos;s retention period
          of 30 days ends; deleting the project does not delete them sooner. The sign-in cookie ends when you sign out or close your browser.
        </p>
      </section>

      <section className="space-y-1">
        <h2 className="text-xl font-semibold">Your choices</h2>
        <p>
          You can see your reviews on the dashboard under Latest reviews at any time. To ask for a copy of what we hold about you, or for a review
          to be deleted, email our privacy contact, Adel Tammam, at Adel.Tammam@edu.sait.ca with your GitHub name and the recipe you reviewed. We
          will answer within 30 days. You can also choose not to sign in: the dashboard and the search work without an account.
        </p>
      </section>

      <section className="space-y-1">
        <h2 className="text-xl font-semibold">If something goes wrong</h2>
        <p>
          If review data leaked, we would first stop the leak (for example, rotate the GitHub client secret and lock down the affected resource),
          then work out what was exposed and whose. If there were a real risk of significant harm, we would tell the people affected and
          Alberta&apos;s Information and Privacy Commissioner without unreasonable delay, as PIPA requires, and report it to the Privacy
          Commissioner of Canada as PIPEDA requires. We would also tell our instructor the same day, and keep a record of what happened and
          what we changed.
        </p>
      </section>
    </main>
  );
}
