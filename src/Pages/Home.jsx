import React from 'react';
import AppSlider from '../Components/AppSlider';
import Trending from '../Components/Trending';

function Home() {
  return (
    <div className='my-8'>
      <AppSlider></AppSlider>
      <Trending></Trending>
    </div>
  );
}

export default Home;