import { ecertificateUrl, sciCertificate } from "../../config/constant";

export const ReplaceUrlUtils = (text: string) => {
    return text.replace(sciCertificate, ecertificateUrl);
};
