import type { Metadata } from "next";
import Link from "next/link";
import InviteCode from "@/components/share/InviteCode";
import OpenInQamr from "@/components/share/OpenInQamr";
import { SHARE_CSS } from "@/components/share/share.css";
import Unavailable from "@/components/share/Unavailable";
import { SITE_ORIGIN } from "@/lib/share/links";
import { getInvitePreview } from "@/lib/share/preview";

type Props = { params: Promise<{ code: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { code } = await params;
  const inviter = await getInvitePreview(code);
  const name = inviter?.display_name || inviter?.username;
  const title = name ? `${name} invited you to Qamr` : "Join Qamr";
  const description = "Real. Human. Social. Join your friends on Qamr.";
  return {
    title,
    description,
    robots: { index: false, follow: false },
    openGraph: {
      type: "website",
      url: `${SITE_ORIGIN}/i/${encodeURIComponent(code)}`,
      title,
      description,
      siteName: "Qamr",
      images: [{ url: `${SITE_ORIGIN}/logo.png` }],
    },
    twitter: { card: "summary", title, description },
  };
}

export default async function InvitePage({ params }: Props) {
  const { code: rawCode } = await params;
  const inviter = await getInvitePreview(rawCode);
  if (!inviter) return <Unavailable kind="invite" />;

  const code = rawCode.toUpperCase();
  const name = inviter.display_name || inviter.username || "A friend";
  const avatar =
    inviter.avatar_url && /^https?:\/\//i.test(inviter.avatar_url)
      ? inviter.avatar_url
      : null;

  return (
    <>
      <style>{SHARE_CSS}</style>
      <main className="qv">
        <nav className="qv-nav">
          <Link href="/" className="qv-brand" aria-label="Qamr — home">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/logo.png" alt="" />
            <span>Qamr</span>
          </Link>
        </nav>

        <div className="qv-stage">
          <article className="qv-card">
            <div className="qv-invite">
              <div className="qv-avatar">
                {avatar ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={avatar} alt="" />
                ) : (
                  <span>{name.slice(0, 1).toUpperCase()}</span>
                )}
              </div>
              <h1>{name} invited you to Qamr</h1>
              <p>
                Download the app and create your account. If you&apos;re asked
                for an invite code, use this one.
              </p>
              <InviteCode code={code} />
            </div>
            <OpenInQamr
              deepLink={`qamr://invite/${encodeURIComponent(code)}`}
              inviteCode={code}
            />
          </article>
        </div>

        <footer className="qv-footer">Qamr — Muslim Social App</footer>
      </main>
    </>
  );
}
