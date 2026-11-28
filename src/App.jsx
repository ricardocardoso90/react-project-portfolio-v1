import './App.css';
import './styles/global.css';

import Hero from './components/Hero';
import Projects from './components/Projects';
import Contacts from './components/Contacts';
import Footer from './components/Footer';
import Snowfall from 'react-snowfall';
// import Snowfall from './components/Snowfall';

import { Analytics } from '@vercel/analytics/react';

export default function App() {
  return (
    <>
      {/* <Snowfall /> */}
      <Snowfall snowflakeCount={36} color="#FFF" />
      <main className='section'>
        <Hero />
        <Projects />
        <Contacts />
      </main>
      <Footer />
      <Analytics />
    </>
  );
};