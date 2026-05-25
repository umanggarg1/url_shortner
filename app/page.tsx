import UrlShortenerContainer from "@/components/url-shortener-container";

export default function Home() {
  return (
    
    <main className="mx-auto max-w-xl py-12 md:py-24">
      <div className="space-y-2 text-center">
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
          URL Shortener
        </h1>
        <p className="text-lg text-muted-foreground">
          A simple URL shortener built with Next.js, Prisma, and PostgreSQL.
        </p>
        <UrlShortenerContainer />
      </div>

      

    </main>
    
  );
}
