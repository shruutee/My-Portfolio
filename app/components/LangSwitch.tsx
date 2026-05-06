import { ParallaxLayer } from "@react-spring/parallax";
import inFlag from "../../public/img/in_flag.png";
import Image from "next/image";

type Props = {
  speed: number;
};

function LangSwitch({ speed }: Props) {
  return (
    <ParallaxLayer offset={0} speed={speed} className="pointer-events-none">
      <div
        className="pointer-events-auto absolute right-2 top-40 m-px flex h-10 flex-row items-center rounded-full border border-blue-6/80 bg-blue-9/20 px-4 text-xl shadow-[0_0_18px_rgba(162,255,244,0.75)] duration-300 hover:scale-110 hover:bg-blue-7/20 md:left-8 md:right-auto md:top-8"
      >
        <span className="duration-200 ease-in-out drop-shadow-[0_0_8px_rgba(162,255,244,0.95)]">
          <Image
            src={inFlag}
            placeholder="blur"
            alt="India flag"
            className="h-6 w-auto lg:h-8"
          />
        </span>
      </div>
    </ParallaxLayer>
  );
}

export default LangSwitch;
