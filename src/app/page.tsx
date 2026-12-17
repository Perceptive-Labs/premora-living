import { Reels } from "@/components/Reels";
import { RoomIndex } from "@/components/RoomIndex";
import { CategoryMarquee, ClockWall, Hero, InstagramBand, ShopByRoom, Showroom, SignaturePieces } from "@/components/home";

export default function Home() {
  return (
    <>
      <Hero />
      <CategoryMarquee />
      <Reels />
      <RoomIndex />
      <SignaturePieces />
      <ClockWall />
      <ShopByRoom />
      <Showroom />
      <InstagramBand />
    </>
  );
}
