import React, { useState } from 'react';
import Header from '../components/Header';
import Banner from '../components/Banner';
import Collections from '../components/Collections';
import Footer from '../components/Footer';
import WomanCollection from '../components/WomanCollection';
import { Gents, Ladies } from '../data';

const Mainpage = () => {
  const [gentsFashion] = useState(Gents);
  const [ladiesFashion] = useState(Ladies);

  return (
    <div>
      <Header />
      <Banner />
      <Collections gentsFashion={gentsFashion} />
      <WomanCollection ladiesFashion={ladiesFashion} />
      <Footer />
    </div>
  );
};

export default Mainpage;