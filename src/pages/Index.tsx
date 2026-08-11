import { LangProvider } from '@/contexts/LangContext';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Services from '@/components/Services';
import HowItWorks from '@/components/HowItWorks';
import Process from '@/components/Process';
import PhotoBreak from '@/components/PhotoBreak';
import Pricing from '@/components/Pricing';
import Testimonial from '@/components/Testimonial';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import ChatBubble from '@/components/ChatBubble';

const Index = () => {
  return (
    <LangProvider>
      <Navbar />
      <Hero />
      <Services />
      <HowItWorks />
      <Process />
      <PhotoBreak />
      <Pricing />
      <Testimonial />
      <Contact />
      <Footer />
      <ChatBubble />
    </LangProvider>
  );
};

export default Index;
