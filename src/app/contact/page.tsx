import ContactForm from "@/components/ContactForm";
import { company } from "@/config/company";
export const metadata = { title: "Contact", description: "Business, research, institutional and general enquiries.", alternates: { canonical: "/contact/" } };
export default function Page() { return <section><h1>Contact us</h1><p>For business, research collaboration, institutional or general enquiries, email <a href={`mailto:${company.email}`}>{company.email}</a>.</p><ContactForm /></section>; }
