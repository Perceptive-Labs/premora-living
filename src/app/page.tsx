import { RoomIndex } from "@/components/RoomIndex";
import { CategoryMarquee, ClockWall, Hero, InstagramBand, ShopByRoom, Showroom, SignaturePieces, Statement } from "@/components/home";

export default function Home() {
  return (
    <>
      <Hero />
      <CategoryMarquee />
      <Statement />
      <RoomIndex />
      <SignaturePieces />
      <ClockWall />
      <ShopByRoom />
      <Showroom />
      <InstagramBand />
    </>
  );
}
