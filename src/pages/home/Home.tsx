import { FC, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  Hero, Blogs,
  OurImpact,
  OurNetwork,
  WhatWeDo,
  WhoWeAre,
} from "@/components/landing-pages/home";
import GoogleLogo from "@/assets/images/google.png";
import MicrosoftLogo from "@/assets/images/microsoft.png";
import ShopifyLogo from "@/assets/images/shopify.png";
import TokoLogo from "@/assets/images/tokopedia.png";
import UpworkLogo from "@/assets/images/upwork.png";
import { Speakers } from "@/components/landing-pages/Events";
import { getMainEventSpeakers, getMainEventSponsors } from "@/services/sanity/queries";
import type { SanitySpeaker, SanitySponsor } from "@/types";
import { Button } from "@/components/core";
import { VOLUNTEER_URL } from "@/constants";

const REGISTER_URL = "https://fewticket.com/discover/The-defining-decade-from-narrative-to-bold-actions";

const defaultSponsors: SanitySponsor[] = [
  { imageUrl: GoogleLogo, name: "Google", website: "#", _id: "1", _createdAt: "", _updatedAt: "" },
  { imageUrl: UpworkLogo, name: "Upwork", website: "#", _id: "2", _createdAt: "", _updatedAt: "" },
  { imageUrl: MicrosoftLogo, name: "Microsoft", website: "#", _id: "3", _createdAt: "", _updatedAt: "" },
  { imageUrl: ShopifyLogo, name: "Shopify", website: "#", _id: "4", _createdAt: "", _updatedAt: "" },
  { imageUrl: TokoLogo, name: "Tokopedia", website: "#", _id: "5", _createdAt: "", _updatedAt: "" },
];

const Home: FC = () => {
  const [speakers, setSpeakers] = useState<SanitySpeaker[]>([]);
  const [sponsors, setSponsors] = useState<SanitySponsor[]>([]);

  useEffect(() => {
    let isMounted = true;

    getMainEventSpeakers()
      .then((result) => {
        if (isMounted) setSpeakers(result ?? []);
      })
      .catch(() => {
        if (isMounted) setSpeakers([]);
      });

    getMainEventSponsors()
      .then((result) => {
        if (isMounted) setSponsors(result ?? []);
      })
      .catch(() => {
        if (isMounted) setSponsors([]);
      });

    return () => {
      isMounted = false;
    };
  }, []);
  return (
    <>
      <Hero sponsors={sponsors.length > 0 ? sponsors : defaultSponsors}>
        <div className="flex flex-wrap flex-col md:flex-row items-center justify-center mt-6 gap-3">
          <Button
            variant="primary"
            size="medium"
            className="py-3! px-8 text-[15px] h-12"
            onClick={() => window.open(REGISTER_URL, "_blank", "noopener,noreferrer")}
          >
            Register for EAS 2026
          </Button>
          <Button
            variant="outline"
            size="medium"
            disabled={speakers.length === 0}
            aria-disabled={speakers.length === 0}
            title={speakers.length === 0 ? "Speaker lineup is not published yet" : undefined}
            className={
              speakers.length === 0
                ? "h-12 cursor-not-allowed border-gray-300! bg-gray-100! px-8 py-3! text-[15px] text-gray-400! opacity-70 hover:border-gray-300! hover:bg-gray-100! hover:text-gray-400!"
                : "h-12 border-primary! px-8 py-3! text-[15px] text-primary! transition-colors duration-300 ease-in-out hover:border-primary! hover:bg-primary/5 hover:text-primary!"
            }
            onClick={() => {
              const target = document.getElementById("speakers");
              if (!target) return;
              const top =
                target.getBoundingClientRect().top +
                (document.scrollingElement?.scrollTop ?? 0) -
                140;
              document.scrollingElement?.scrollTo({ top, behavior: "smooth" });
            }}
          >
            View Speaker Lineup
          </Button>
          <Link
            to="/wrapped"
            className="inline-flex h-12 items-center rounded-lg bg-green-400 px-8 font-poppins text-[15px] font-semibold text-blue-900 transition-colors hover:bg-green-300"
          >
            See our 2026 Wrapped
          </Link>
        </div>
      </Hero>
      <section className="px-5 pt-10 md:pt-16">
        <div className="mx-auto flex max-w-320 flex-col items-center justify-between gap-5 rounded-xl bg-blue-900 px-6 py-8 text-center text-white md:flex-row md:px-10 md:text-left">
          <div>
            <h2 className="font-neue-machina text-2xl font-extrabold uppercase md:text-4xl">
              Evolv Africa Wrapped 2026
            </h2>
            <p className="mt-2 font-poppins text-base md:text-lg">One community, one big year. See what we did together.</p>
          </div>
          <Link
            to="/wrapped"
            className="inline-flex h-12 shrink-0 items-center rounded-lg bg-green-400 px-8 font-poppins text-[15px] font-semibold text-blue-900 transition-colors hover:bg-green-300"
          >
            See our Wrapped
          </Link>
        </div>
      </section>
      <section className="px-5 pt-10 md:pt-16">
        <div className="mx-auto flex max-w-320 flex-col items-center justify-between gap-4 rounded-xl bg-blue-200 px-6 py-6 text-center md:flex-row md:px-10 md:text-left">
          <p className="font-poppins text-base leading-6 md:text-lg">
            <span className="font-semibold">Want to be part of the story?</span>{" "}
            Volunteer and help us make EAS 2026 unforgettable.
          </p>
          <Button
            text="Volunteer with us"
            size="giant"
            onClick={() => window.open(VOLUNTEER_URL, "_blank", "noopener,noreferrer")}
          />
        </div>
      </section>
      {speakers.length > 0 && (
        <div id="speakers">
          <Speakers title="The Voices Driving the Decade" desc="Hear from key leaders across tech, finance, and enterprise who are turning ambitious ideas into measurable impact across the continent." sanitySpeakers={speakers} />
        </div>
      )}
      <WhoWeAre />
      <WhatWeDo />
      <OurImpact />
      <OurNetwork />
      <Blogs />
    </>
  );
};

export default Home;
