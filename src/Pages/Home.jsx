import React from 'react';
import AppSlider from '../Components/AppSlider';
import Trending from '../Components/Trending';
import Productivity from '../Components/Productivity';
import Gaming from '../Components/Gaming';
import Educational from '../Components/Educational';
import Reviews from '../Components/Reviews';
import { Helmet } from 'react-helmet-async';

function Home() {
  return (
    <div className='my-12'>
      <Helmet>
        <title>Apps | Home</title>
      </Helmet>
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