import { cookies } from "next/headers";
import Link from "next/link";
import { SignupsGate } from "@/components/SignupsGate";
import { SignupsTable } from "@/components/SignupsTable";
import { SIGNUPS_COOKIE, accessConfigured, sessionIsValid } from "@/lib/auth";
import { listSignups } from "@/lib/signups";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Signup list · Deeply Well Daughters, LLC",
  robots: { index: false, follow: false },
};

export default async function SignupsPage() {
  const configured = await accessConfigured();
  const cookieStore = await cookies();
  const signedIn = await sessionIsValid(cookieStore.get(SIGNUPS_COOKIE)?.value);

  return (
    <main className="admin-page">
      <div className="wrap">
        <Link className="text-link" href="/">Back to Deeply Well Daughters, LLC</Link>
        {!signedIn ? (
          <SignupsGate locked={!configured} />
        ) : (
          <SignupsTable rows={await listSignups()} />
        )}
      </div>
    </main>
  );
}
