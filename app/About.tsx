/**
 * @name About.tsx
 * @type Page
 */

import { ParallaxLayer } from "@react-spring/parallax";
import Timeline from "./components/Timeline";
import "./style/about.css";
import Button from "./components/Button";
import Link from "next/link";
import Image from "next/image";
import { useOnScreen } from "./hooks/useOnScreen";
import { cn } from "@/lib/utils";
import SocialMedia from "./components/SocialMedia";

import profilePhoto from "../public/img/profile-shruti.jpeg";
import githubBadge from "../public/img/social_media/github-badge.svg";
import linkedinBadge from "../public/img/social_media/linkedin-badge.svg";
import mailBadge from "../public/img/social_media/mail-badge.svg";
import { useLanguage } from "./contexts/language-context";

/**
 * @About
 * Fonction principale
 *
 * @description Page About.
 *
 */
function About() {
  // Références pour l'apparition au scroll
  const [aboutRef, aboutVisible] = useOnScreen<HTMLDivElement>();
  const [imgRef, imgVisible] = useOnScreen<HTMLDivElement>();
  const [descRef, descVisible] = useOnScreen<HTMLDivElement>();
  const [cvRef, cvVisible] = useOnScreen<HTMLButtonElement>();
  const [contactRef, contactVisible] = useOnScreen<HTMLDivElement>();

  // Récupération du textes
  const { texts } = useLanguage();

  return (
    <ParallaxLayer
      offset={1}
      speed={0}
      className="relative flex min-h-[600px] flex-col items-center justify-evenly bg-blue-9 dark:bg-blue-4 lg:flex-row"
    >
      <div className="absolute top-0 -z-10 hidden h-32 w-full flex-col items-center bg-blue-9 dark:flex">
        <div className="half-ellipse absolute bg-blue-8"></div>
        <div className="half-ellipse absolute top-2 bg-blue-7"></div>
        <div className="half-ellipse absolute top-4 bg-blue-5"></div>
        <div className="half-ellipse absolute top-6 bg-blue-6"></div>
        <div className="half-ellipse absolute top-8 bg-blue-4"></div>
      </div>

      {/* Cadre contenant les infos principales */}
      <div
        ref={aboutRef}
        className={cn(
          "mx-4 flex flex-col items-center justify-center rounded-2xl bg-gradient-to-b from-white-1/65 to-blue-5/45 transition-all duration-500 ease-in-out lg:mx-0 dark:from-blue-9 lg:h-[642px] dark:to-blue-5",
          aboutVisible ? "" : "opacity-0",
        )}
      >
        <div className="lg:gap0 m-px flex flex-col items-center justify-evenly gap-5 rounded-2xl bg-blue-9/95 py-7 lg:h-full lg:py-0 dark:bg-blue-1/85">
          {/* Photo de profil */}
          <div
            ref={imgRef}
            id="img-selfie"
            className={cn(
              "relative flex h-40 w-40 items-center justify-center overflow-hidden rounded-full bg-gradient-to-br from-blue-6 to-blue-1 text-6xl font-bold text-white-1 shadow-[0_0_30px] shadow-blue-1/40 transition-all duration-500 ease-in-out lg:h-64 lg:w-64 lg:text-8xl",
              imgVisible ? "" : "translate-x-40 opacity-0",
            )}
            aria-label={texts.about.altPicture}
          >
            <Image
              src={profilePhoto}
              alt={texts.about.altPicture}
              placeholder="blur"
              fill
              sizes="(min-width: 1024px) 256px, 160px"
              className="object-cover object-[center_28%]"
            />
          </div>

          {/* Description de moi même */}
          <div
            ref={descRef}
            className={cn(
              "mx-12 max-w-[400px] text-[11px] leading-snug transition-all duration-500 ease-in-out lg:text-[13px]",
              descVisible ? "" : "-translate-x-40 opacity-0",
            )}
          >
            {texts.about.desc}
          </div>

          {/* Bouton qui fait télécharger le CV */}
          <Link href="/Shruti-Sharma-CV.pdf" target="_blank">
            <Button
              ref={cvRef}
              text={texts.about.seeCV}
              className={cn(
                "transition-all duration-500 ease-in-out",
                cvVisible ? "" : "translate-x-40 opacity-0",
              )}
            />
          </Link>

          <div
            ref={contactRef}
            className={cn(
              "flex flex-row gap-5 transition-all duration-500 ease-in-out md:scale-125",
              contactVisible ? "" : "-translate-x-40 opacity-0",
            )}
          >
            <div className="rounded-full bg-gradient-to-tr from-blue-1 to-blue-6 p-px duration-150 hover:scale-125">
              <SocialMedia
                svgSrc={githubBadge}
                num="1"
                href="https://github.com/shruutee"
                alt={texts.hero.social.altGit}
              />
            </div>

            {/* Badge Linkedin */}
            <div className="rounded-full bg-gradient-to-tr from-blue-1 to-blue-6 p-px duration-150 hover:scale-125">
              <SocialMedia
                svgSrc={linkedinBadge}
                num="2"
                href="https://www.linkedin.com/in/shrutisharma92345/"
                alt={texts.hero.social.altLinkedin}
              />
            </div>

            {/* Badge Mail */}
            <div className="rounded-full bg-gradient-to-tr from-blue-1 to-blue-6 p-px duration-150 hover:scale-125">
              <SocialMedia
                svgSrc={mailBadge}
                num="3"
                href="mailto:shruti100905@gmail.com"
                alt={texts.hero.social.altMail}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Timeline sur mon parcours */}
      <Timeline className="scale-90 lg:scale-110" />
    </ParallaxLayer>
  );
}

export default About;
