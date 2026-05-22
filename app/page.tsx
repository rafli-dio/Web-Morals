'use client';

// app/page.tsx
import Hero from '../components/Hero';
import Biography from '../components/Biography';
import Discography from '../components/Discography';
import Footer from '../components/Footer';

export default function Home() {
  return (
    <>
      <Hero />
      <Biography />
      <Discography />
      <Footer />
    </>
  );
}