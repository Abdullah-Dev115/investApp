// components/skeleton/SkeletonText.tsx
import { Skeleton } from 'moti/skeleton';
import React, { memo } from 'react';
import { DimensionValue } from 'react-native';

export type SkeletonTextProps = {
  width?: DimensionValue;
  height: number;
};

const WalletBalanceSkeleton = ({
  width = '100%',
  height,
}: SkeletonTextProps) => {
  const colorMode = 'light';

  return <Skeleton colorMode={colorMode} width={width} height={height} />;
};

export default memo(WalletBalanceSkeleton);
