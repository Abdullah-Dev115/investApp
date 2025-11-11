import { Skeleton } from 'moti/skeleton';
import React, { memo } from 'react';
import { View } from 'react-native';

// Made by AI
const InvestmentCardSkeleton = () => {
  const colorMode = 'light';

  return (
    <View className=" my-2 overflow-hidden rounded-3xl bg-white p-2 shadow-sm">
      {/* Card Image */}
      <View className="mb-4">
        <Skeleton colorMode={colorMode} height={200} width="100%" radius={16} />
      </View>

      {/* Badge and Status */}
      <View className="mb-3 flex-row items-center justify-center">
        <Skeleton colorMode={colorMode} height={24} width={160} radius={12} />
      </View>

      {/* Fund Name */}
      <View className="mb-2 items-center justify-center">
        <Skeleton colorMode={colorMode} height={20} width="60%" radius={4} />
      </View>

      {/* City */}
      <View className="mb-4 items-center justify-center">
        <Skeleton colorMode={colorMode} height={16} width="40%" radius={4} />
      </View>

      {/* Card Info Grid */}
      <View className="flex-row flex-wrap gap-2 px-4">
        {/* First Row */}
        <View className="w-[48%] flex-row items-center gap-2 rounded-xl bg-primary-100/50 p-3">
          <Skeleton colorMode={colorMode} height={20} width={20} radius={10} />
          <View className="flex-1">
            <Skeleton
              colorMode={colorMode}
              height={12}
              width="60%"
              radius={4}
            />
            <View className="mt-1">
              <Skeleton
                colorMode={colorMode}
                height={16}
                width="80%"
                radius={4}
              />
            </View>
          </View>
        </View>

        <View className="w-[48%] flex-row items-center gap-2 rounded-xl bg-primary-100/50 p-3">
          <Skeleton colorMode={colorMode} height={20} width={20} radius={10} />
          <View className="flex-1">
            <Skeleton
              colorMode={colorMode}
              height={12}
              width="60%"
              radius={4}
            />
            <View className="mt-1">
              <Skeleton
                colorMode={colorMode}
                height={16}
                width="80%"
                radius={4}
              />
            </View>
          </View>
        </View>

        {/* Second Row */}
        <View className="w-[48%] flex-row items-center gap-2 rounded-xl bg-primary-100/50 p-3">
          <Skeleton colorMode={colorMode} height={20} width={20} radius={10} />
          <View className="flex-1">
            <Skeleton
              colorMode={colorMode}
              height={12}
              width="60%"
              radius={4}
            />
            <View className="mt-1">
              <Skeleton
                colorMode={colorMode}
                height={16}
                width="80%"
                radius={4}
              />
            </View>
          </View>
        </View>

        <View className="w-[48%] flex-row items-center gap-2 rounded-xl bg-primary-100/50 p-3">
          <Skeleton colorMode={colorMode} height={20} width={20} radius={10} />
          <View className="flex-1">
            <Skeleton
              colorMode={colorMode}
              height={12}
              width="60%"
              radius={4}
            />
            <View className="mt-1">
              <Skeleton
                colorMode={colorMode}
                height={16}
                width="80%"
                radius={4}
              />
            </View>
          </View>
        </View>
      </View>

      {/* Action Button */}
      <View className="mt-4">
        <Skeleton colorMode={colorMode} height={40} width="100%" radius={12} />
      </View>
    </View>
  );
};

export default memo(InvestmentCardSkeleton);
