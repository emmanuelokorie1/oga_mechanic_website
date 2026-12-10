import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Verify Account",
  description: "Verify your Oga Mechanic Global account with your one-time passcode.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function VerifyOtpLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
