import Image from "next/image";
import { home } from "@/content/home";
import { Reveal } from "@/components/ui/Reveal";

export function Welcome() {
  const w = home.welcome;
  return (
    <section className="relative overflow-hidden bg-white">
      <Image src={w.shapes[0].src} alt="" width={w.shapes[0].width} height={w.shapes[0].height} aria-hidden className="pointer-events-none absolute start-0 top-0 hidden h-full w-auto max-w-[22%] object-contain object-left opacity-70 xl:block" />
      <Image src={w.shapes[1].src} alt="" width={w.shapes[1].width} height={w.shapes[1].height} aria-hidden className="pointer-events-none absolute end-0 top-0 hidden h-full w-auto max-w-[24%] object-contain object-right opacity-70 xl:block" />
      <div className="container-site section relative">
        <Reveal className="mx-auto max-w-3xl text-center">
          <h2 className="title-bar [&.title-bar]:after:mx-auto">{w.title}</h2>
          <p className="mt-8 text-lg leading-9 text-body">{w.text}</p>
        </Reveal>
      </div>
    </section>
  );
}
