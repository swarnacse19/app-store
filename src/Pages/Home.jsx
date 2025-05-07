import React from 'react';
import AppSlider from '../Components/AppSlider';
import Trending from '../Components/Trending';
import Productivity from '../Components/Productivity';

function Home() {
  return (
    <div className='my-8'>
      <AppSlider></AppSlider>
      <Trending></Trending>
      <Productivity></Productivity>
    </div>
  );
}

export default Home;