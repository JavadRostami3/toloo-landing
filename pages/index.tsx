import Head from "next/head";
import Header from "../components/Header";
import Hero from "../components/Hero";
import WhatWeDo from "../components/WhatWeDo";
import AcademySpotlight from "../components/AcademySpotlight";
import ProductPromo from "../components/ProductPromo";
import WhyChoose from "../components/WhyChoose";
import Footer from "../components/Footer";

export default function Home() {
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
        <WhyChoose />
        <Footer />
      </div>
    </>
  );
}
