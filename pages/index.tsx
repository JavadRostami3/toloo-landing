import Head from "next/head";
import type { GetStaticProps, InferGetStaticPropsType } from "next";
import Header from "../components/Header";
import Hero from "../components/Hero";
import WhatWeDo from "../components/WhatWeDo";
import AcademySpotlight from "../components/AcademySpotlight";
import ProductPromo from "../components/ProductPromo";
import TaGptSpotlight from "../components/TaGptSpotlight";
import WhyChoose from "../components/WhyChoose";
import LatestNews from "../components/LatestNews";
import Footer from "../components/Footer";
import { getArticles, type Article } from "@/lib/content";

export const getStaticProps = (async () => {
  const articles = await getArticles();
  return {
    props: { articles },
    revalidate: 60,
  };
}) satisfies GetStaticProps<{ articles: Article[] }>;

export default function Home({ articles }: InferGetStaticPropsType<typeof getStaticProps>) {
  return (
    <>
      <Head>
        <title>طلوع — اکوسیستم آموزش، محصول و راهکار</title>
        <meta name="description" content="طلوع؛ اکوسیستم آموزش، محصول و راهکار برای چالش‌های شما" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      <Header />
      <div className="min-h-screen bg-page font-kalameh text-dark pt-[118px]">
        <Hero />
        <WhatWeDo />
        <AcademySpotlight />
        <ProductPromo />
        <TaGptSpotlight />
        <WhyChoose />
        <LatestNews articles={articles} />
        <Footer />
      </div>
    </>
  );
}
