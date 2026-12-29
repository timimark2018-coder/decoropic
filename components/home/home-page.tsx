import type { Locale } from "@/content/types";
import {
  HomeHero,
  HomeBrandPositioning,
  HomeFeaturedProjects,
  HomeSolutionsBySpace,
  HomeOurServices,
  HomeWhyChooseUs,
  HomeEstimatorSection,
  HomeProductBridge,
  HomeGlobalSourcing,
  HomeFinalCta
} from "@/components/home";

type HomePageProps = {
  locale: Locale;
};

export async function HomePage({ locale }: HomePageProps) {
  return (
    <>
      <HomeHero locale={locale} />
      <HomeBrandPositioning locale={locale} />
      <HomeFeaturedProjects locale={locale} />
      <HomeSolutionsBySpace locale={locale} />
      <HomeOurServices locale={locale} />
      <HomeWhyChooseUs locale={locale} />
      <HomeEstimatorSection locale={locale} />
      <HomeProductBridge locale={locale} />
      <HomeGlobalSourcing locale={locale} />
      <HomeFinalCta locale={locale} />
    </>
  );
}
