import React from 'react';
import AppSlider from '../Components/AppSlider';
import Trending from '../Components/Trending';
import Productivity from '../Components/Productivity';
import Gaming from '../Components/Gaming';
import Educational from '../Components/Educational';

function Home() {
  return (
    <div className='my-8'>
      <AppSlider></AppSlider>
      <Trending></Trending>
      <Productivity></Productivity>
      <Gaming></Gaming>
      <Educational></Educational>
    </div>
  );
}

export default Home;