import { Skeleton } from 'moti/skeleton';
import React from 'react';
import { View } from 'react-native';

const BannerSkeletion = () => {
  return (
    <View className="relative mt-2 min-h-[125px] min-w-[350px] overflow-hidden rounded-3xl px-5 py-4 opacity-80">
      <Skeleton colorMode={'light'} height={125} width="100%" radius={24} />
    </View>
  );
};

export default BannerSkeletion;
