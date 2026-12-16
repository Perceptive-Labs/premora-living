import { ArrowLink } from "@/components/ui";

export default function NotFound() {
  return (
    <section className="mx-auto flex min-h-[80vh] max-w-[1600px] flex-col items-start justify-center px-5 pt-32 md:px-10">
      <p className="eyebrow">404</p>
      <h1 className="mt-6 text-6xl leading-none md:text-8xl">
        This room is <em className="text-gold">empty.</em>
      </h1>
      <p className="mt-6 max-w-md text-lg">The page you were looking for has moved, or never existed.</p>
      <div className="mt-10">
        <ArrowLink href="/collections/">Back to the collection</ArrowLink>
      </div>
    </section>
  );
}
