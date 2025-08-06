"use client"
import { useParams, useRouter } from "next/navigation";
import SEO from "@/components/data/seo";
import HeaderOne from "@/components/layout/headers/header/header-one";
import BreadCrumb from "@/components/pages/common/breadcrumb";
import ProfessionalProfile from '@/components/pages/professionals/professional-profile';
import FooterOne from "@/components/layout/footers/footer-one";
import ScrollToTop from "@/components/pages/common/scroll/scroll-to-top";
import professionalsData from '@/components/data/professionals-data';

const ProfessionalDetail = () => {
    const params = useParams();
    const router = useRouter();
    const professionalDetails = professionalsData?.find((professional) => professional.id === params.id);
    
    if (!professionalDetails) {
        return router.push("/404-error");
    }
    
    return (
        <>
            <SEO pageTitle={`${professionalDetails.name} - ${professionalDetails.profession}`} />
            <HeaderOne />
            <BreadCrumb title={professionalDetails.name} innerTitle={professionalDetails.profession}/>
            <ProfessionalProfile professional={professionalDetails} />
            <FooterOne />
            <ScrollToTop />
        </>
    );
};

export default ProfessionalDetail;