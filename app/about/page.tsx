import AboutSection from "@/components/about/AboutSection";

// About Me: statement, CV button, skills, education and work history.
// Opens in the About Me folder, between Home and Projects.
export default function AboutPage() {
  return (
    <main>
      <h1 className="sr-only">About Me</h1>
      <AboutSection />
    </main>
  );
}
