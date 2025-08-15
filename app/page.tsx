import ProfileAnalytics from "../app/components/ProfileAnalytics"
import "./globals.css";

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-50 py-8 px-4">
      <h1 className="text-3xl font-bold text-center mb-10 text-gray-800">
        Profile Analytics
      </h1>
      <ProfileAnalytics />
    </main>
  );
}
