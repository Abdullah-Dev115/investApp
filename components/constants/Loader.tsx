import LottieView from 'lottie-react-native';
import React from 'react';

const Loader = ({
  width = 100,
  height = 50,
}: {
  width?: number;
  height?: number;
}) => {
  return (
    <LottieView
      source={require('@/assets/Loading.json')}
      autoPlay
      speed={0.5}
      loop
      style={{ width, height }}
    />
  );
};

export default Loader;
