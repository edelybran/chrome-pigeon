import HorizontalPhotoScroll from "../../components/HorizontalPhotoScroll";

const photos = [
    { src: "/photos/creatures/43.jpeg", alt: "People watching symphony" },
    { src: "/photos/creatures/27.jpeg", alt: "People on street" },
    { src: "/photos/creatures/28.jpeg", alt: "Pigeon and Soju bottle" },
    { src: "/photos/creatures/42.jpeg", alt: "Couple at symphony" },
    { src: "/photos/creatures/23.jpeg", alt: "People walking to and from Belmont Harbor" },
    { src: "/photos/creatures/33.jpeg", alt: "Woman getting ready" },
    { src: "/photos/creatures/34.jpeg", alt: "Vinyl being played" },
    { src: "/photos/creatures/35.jpeg", alt: "Woman at night on street" },
    { src: "/photos/creatures/36.jpeg", alt: "Woman at night on street" },
    { src: "/photos/creatures/37.jpeg", alt: "Woman in bathroom mirror" },
    { src: "/photos/creatures/38.jpeg", alt: "Couple dancing at bar" },
    { src: "/photos/creatures/39.jpeg", alt: "Couple on street" },
    { src: "/photos/creatures/07.jpeg", alt: "Rave under bridge" },
    { src: "/photos/creatures/08.jpeg", alt: "DJ set at bar" },
    { src: "/photos/creatures/10.jpeg", alt: "DJ set at bar" },
    { src: "/photos/creatures/17.jpeg", alt: "Man at beach" },
    { src: "/photos/creatures/19.jpeg", alt: "People on CDMX corner" },
  ];

export default function CreaturesPage() {
  return (
    <section>
      <h1 className="text-2xl md:text-3xl tracking-[0.25em]">
        CHROME CREATURES
      </h1>
      <p className="mt-2 mb-4 opacity-80">Living things, observed in passing.</p>
      <HorizontalPhotoScroll photos={photos} />
    </section>
  );
}
