import React from 'react';
import AppSlider from '../Components/AppSlider';
import Trending from '../Components/Trending';
import Productivity from '../Components/Productivity';
import Gaming from '../Components/Gaming';
import Educational from '../Components/Educational';
import Reviews from '../Components/Reviews';

function Home() {
  return (
    <div className='my-12'>
      <AppSlider></AppSlider>
      <Trending></Trending>
      <Productivity></Productivity>
      <Gaming></Gaming>
      <Educational></Educational>
      <Reviews></Reviews>
    </div>
  );
}

export default Home;