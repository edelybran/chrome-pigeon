import HorizontalPhotoScroll from "../../components/HorizontalPhotoScroll";

const photos = [
  { src: "/photos/city/21.jpeg", alt: "Belmont Harbor" },
  { src: "/photos/city/22.jpeg", alt: "Belmont Harbor tunnel" },
  { src: "/photos/city/24.jpeg", alt: "Damen stop, train, snow" },
  { src: "/photos/city/25.jpeg", alt: "Trees in motion" },
  { src: "/photos/city/44.jpeg", alt: "Airplane, chrome" },
  { src: "/photos/city/26.jpeg", alt: "Sign in motion" },
  { src: "/photos/city/29.jpeg", alt: "Trees against a cold sky" },
  { src: "/photos/city/30.jpeg", alt: "Union Station Amtrak" },
  { src: "/photos/city/31.jpeg", alt: "Union Station" },
  { src: "/photos/city/32.jpeg", alt: "Ted Drewes Gift Shop at night" },
  { src: "/photos/city/40.jpeg", alt: "Jack White Guitar" },
  { src: "/photos/city/41.jpeg", alt: "Fire escapes in the sun" },
];

export default function CityPage() {
  return (
    <section>
      <h1 className="text-2xl md:text-3xl tracking-[0.25em]">
        CHROME CITY
      </h1>
      <p className="mt-2 mb-4 opacity-80">Streets, transit, and the city in motion.</p>
      <HorizontalPhotoScroll photos={photos} />
    </section>
  );
}
