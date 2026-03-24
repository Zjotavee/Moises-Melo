import Header from '@/components/Header';
import Hero from '@/components/Hero';
import PropertyFilter from '@/components/PropertyFilter';
import AboutBroker from '@/components/AboutBroker';
import Diferenciais from '@/components/Diferenciais';
import LeadCapture from '@/components/LeadCapture';
import Testimonials from '@/components/Testimonials';
import Blog from '@/components/Blog';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col">
      <Header />
      <Hero />
      <PropertyFilter />
      <AboutBroker />
      <Diferenciais />
      <LeadCapture />
      <Testimonials />
      <Blog />
      <Contact />
      <Footer />
      <WhatsAppButton />
    </main>
  );
}
