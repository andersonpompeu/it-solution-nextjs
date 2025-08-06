import HeaderOne from "@/components/layout/headers/header/header-one";
import BannerOne from "@/components/pages/homes/home/banner";
import ServicesSection from "@/components/pages/homes/home/services-section";
// import About from "@/components/pages/homes/home/about";
import ChooseUs from "@/components/pages/homes/home/choose-us";
import Features from "@/components/pages/homes/home/features";
import ProfessionalsSection from "@/components/pages/homes/home/professionals";
// import Portfolio from "@/components/pages/homes/home/portfolio";
import Pricing from "@/components/pages/homes/home/pricing";
// import WorkArea from "@/components/pages/homes/home/work";
// import Testimonial from "@/components/pages/homes/home/testimonial";
import Blog from "@/components/pages/homes/home/blog";
import FooterOne from "@/components/layout/footers/footer-one";

export default function Home() {
    return (
        <>
            <HeaderOne />
            <BannerOne />
            <ServicesSection />
            {/* <About /> */}
            <ChooseUs />
            <Features />
            <ProfessionalsSection />
            {/* <Portfolio /> */}
            <Pricing />
            {/* <WorkArea /> */}
            {/* <Testimonial /> */}
            <Blog />
            <FooterOne />
        </>
    );
}