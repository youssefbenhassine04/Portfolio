import Image from "next/image";
import Reveal from "./Reveal";

const photos = [
  {
    src: "/photos/bench.jpg",
    alt: "An oscilloscope, multimeter and a PCB layout open on a workbench screen, with wires across the desk.",
    caption: "signals, traces, and a scope",
    credit: "Axel Richter / Unsplash",
    rotate: "-rotate-2",
  },
  {
    src: "/photos/sensors.jpg",
    alt: "An Arduino Uno wired to a breadboard with red, green and white jumper cables.",
    caption: "sensors on a breadboard",
    credit: "Vishnu Mohanan / Unsplash",
    rotate: "rotate-1",
  },
  {
    src: "/photos/tunisia.jpg",
    alt: "A white domed building and a palm tree above the sea at sunset in Sidi Bou Saïd, Tunisia.",
    caption: "Tunisia, where I'm based",
    credit: "Ayoub Chebbi / Unsplash",
    rotate: "-rotate-1",
  },
];

export default function Snapshots() {
  return (
    <section aria-label="Snapshots" className="py-12 sm:py-16">
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <Reveal>
          <p className="font-hand text-center text-2xl text-teal">
            things that pull me in
          </p>
        </Reveal>

        <div className="mt-7 grid gap-6 sm:grid-cols-3 sm:gap-5">
          {photos.map((photo, index) => (
            <Reveal key={photo.src} delay={index * 90}>
              <figure
                className={`group relative rounded-md border border-line bg-surface p-2.5 pb-3 shadow-[0_10px_26px_-22px_rgba(90,55,20,0.6)] transition-transform duration-500 hover:rotate-0 hover:-translate-y-1 ${photo.rotate}`}
              >
                <span
                  aria-hidden
                  className="absolute -top-2.5 left-1/2 h-5 w-16 -translate-x-1/2 -rotate-2 rounded-[2px] bg-sun/45"
                />
                <div className="relative aspect-4/3 overflow-hidden rounded-[3px] bg-surface-2">
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    sizes="(min-width: 1024px) 320px, (min-width: 640px) 30vw, 88vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                </div>
                <figcaption className="mt-2.5 px-1">
                  <p className="font-hand text-xl leading-none text-deep">
                    {photo.caption}
                  </p>
                  <p className="mt-1.5 text-[9px] font-medium tracking-[0.1em] text-muted/70 uppercase">
                    {photo.credit}
                  </p>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>

      </div>
    </section>
  );
}
