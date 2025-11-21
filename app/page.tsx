import { SignIn } from "@clerk/nextjs";

export default function Home() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-muted p-4">
      <SignIn signUpUrl="/sign-up" />
    </main>
  );
}
