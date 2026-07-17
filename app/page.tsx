import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import Button from "@/components/ui/Button";

export default function Home() {
  return (
    <main>
      <Section>
        <Container>
          <h1 className="text-5xl font-bold">
            AniMerceri
          </h1>

          <p className="mt-4 text-lg text-gray-600">
            Building premium websites for local businesses.
          </p>

          <div className="mt-8 flex gap-4">
            <Button>
              Start Project
            </Button>

            <Button variant="outline">
              View Work
            </Button>
          </div>
        </Container>
      </Section>
    </main>
  );
}