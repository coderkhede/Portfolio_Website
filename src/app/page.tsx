import { Hero } from "@/components/Hero";
import { FeaturedProjects } from "@/components/FeaturedProjects";
import { LiveGitHub } from "@/components/LiveGitHub";
import { Certificates } from "@/components/Certificates";
import { TechStack } from "@/components/TechStack";

export default function HomePage() {
  return (
    <>
      <Hero />
      <FeaturedProjects />
      <LiveGitHub compact />
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <Certificates />
      </div>
      <TechStack />
    </>
  );
}
