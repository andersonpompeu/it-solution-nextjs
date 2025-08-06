"use client"
import SEO from "@/components/data/seo";
import HeaderOne from "@/components/layout/headers/header/header-one";
import BreadCrumb from "../common/breadcrumb";
import ProfessionalsList from "./professionals-list";
import FooterOne from "@/components/layout/footers/footer-one";
import ScrollToTop from "../common/scroll/scroll-to-top";

const ProfessionalsPage = () => {
    return (
        <>
            <SEO pageTitle='Nossos Profissionais' />
            <HeaderOne />
            <BreadCrumb title='Profissionais' innerTitle='Nossos Profissionais'/>
            <ProfessionalsList />
            <FooterOne />
            <ScrollToTop />
        </>
    );
};

export default ProfessionalsPage;