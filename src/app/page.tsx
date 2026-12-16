import { CategoryIndex, CategoryMarquee, ClockWall, Hero, InstagramBand, ShopByRoom, Showroom, SignaturePieces, Statement } from "@/components/home";

export default function Home() {
  return (
    <>
      <Hero />
      <CategoryMarquee />
      <Statement />
      <CategoryIndex />
      <SignaturePieces />
      <ClockWall />
      <ShopByRoom />
      <Showroom />
      <InstagramBand />
    </>
  );
}
