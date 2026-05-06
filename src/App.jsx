import { memo } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';

const App = () => {
  return (
    <>
    <Header/>
    <Hero/>
    </>
  );
};

export default memo(App);