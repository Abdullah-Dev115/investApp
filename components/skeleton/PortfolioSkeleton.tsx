import { AppsSort, Riyal } from '@/constants/icons';
import { ChartGradient } from '@/constants/images';
import {
  WIDGET_CONTAINER_CLASS,
  WIDGET_CONTAINER_SHADOW,
} from '@/lib/constants';
import { Skeleton } from 'moti/skeleton';
import { useTranslation } from 'react-i18next';
import { Image, ScrollView, View } from 'react-native';
import MainChart from '../portfolio/MainChart';
import { Button } from '../ui/rnr/button';
import { Separator } from '../ui/rnr/separator';
import { Text } from '../ui/rnr/text';
import { Colors } from '@/constants/Colors';

export const PortfolioSkeletonCard = () => {
  return (
    <View
      style={WIDGET_CONTAINER_SHADOW}
      className={`gap-4 px-4 py-4 ${WIDGET_CONTAINER_CLASS}`}>
      <View className="flex flex-row items-center gap-4">
        {/* Header */}
        <View className="aspect-square size-20 rounded-xl border border-gray-400/20 bg-white">
          <View className="overflow-hidden rounded-xl opacity-20">
            <Skeleton
              colorMode={'light'}
              height={'100%'}
              width={'100%'}
              radius={4}
            />{' '}
          </View>
        </View>
        <View className="flex flex-col items-start gap-1">
          <Skeleton colorMode={'light'} height={16} width="80%" radius={4} />
          <Skeleton colorMode={'light'} height={12} width="30%" radius={4} />
          <Skeleton colorMode={'light'} height={14} width="40%" radius={4} />
        </View>
      </View>

      <Skeleton colorMode={'light'} height={30} width="100%" radius={8} />

      <Separator className="rounded-2xl bg-primary-500/50" />

      <View className="flex flex-col gap-3">
        <Skeleton colorMode={'light'} height={16} width="100%" radius={4} />

        <Separator />

        <Skeleton colorMode={'light'} height={16} width="100%" radius={4} />

        <Separator />

        <Skeleton colorMode={'light'} height={16} width="100%" radius={4} />

        <Separator />

        <Skeleton colorMode={'light'} height={16} width="100%" radius={4} />
      </View>
    </View>
  );
};

export const PortfolioTitleAndSortSkeleton = () => {
  const { t } = useTranslation();
  return (
    <View className="flex flex-row items-center justify-between gap-4 px-2 py-2">
      <Text className="font-IBM-SemiBold text-lg text-gray-400">
        {t('portfolio.portfolio')}
      </Text>
      <Button
        disabled={true}
        onPress={() => {}}
        className="flex flex-row items-center gap-1.5 rounded-2xl bg-primary-200 px-3 py-1.5">
        <AppsSort width={12} height={12} color={Colors.primary[600]} />
        <Text className="font-IBM-SemiBold text-base text-primary-600">
          {t('portfolio.latest')}
        </Text>
      </Button>
    </View>
  );
};

export const ItemDetailSkeleton = () => {
  return (
    <View className="flex w-full flex-col gap-4 px-2">
      <View className="flex flex-row items-center gap-2">
        <View className="flex flex-row items-center gap-2 rounded-xl bg-primary-100 p-2">
          <View className="opacity-0">
            <Riyal width={14} height={14} color={Colors.primary[600]} />
          </View>
        </View>
        <Skeleton colorMode={'light'} height={16} width="93%" radius={4} />
      </View>
      <Separator />
      <View className="flex flex-row items-center gap-2">
        <View className="flex flex-row items-center gap-2 rounded-xl bg-primary-100 p-2">
          <View className="opacity-0">
            <Riyal width={14} height={14} color={Colors.primary[600]} />
          </View>
        </View>
        <Skeleton colorMode={'light'} height={16} width="93%" radius={4} />
      </View>
      <Separator />
      <View className="flex flex-row items-center gap-2">
        <View className="flex flex-row items-center gap-2 rounded-xl bg-primary-100 p-2">
          <View className="opacity-0">
            <Riyal width={14} height={14} color={Colors.primary[600]} />
          </View>
        </View>
        <Skeleton colorMode={'light'} height={16} width="93%" radius={4} />
      </View>
      <Separator />
      <View className="flex flex-row items-center gap-2">
        <View className="flex flex-row items-center gap-2 rounded-xl bg-primary-100 p-2">
          <View className="opacity-0">
            <Riyal width={14} height={14} color={Colors.primary[600]} />
          </View>
        </View>
        <Skeleton colorMode={'light'} height={16} width="93%" radius={4} />
      </View>
    </View>
  );
};

export default function PortfolioSkeleton() {
  return (
    <ScrollView
      showsVerticalScrollIndicator={false}
      className="bg-primary-50/50 h-full flex-1">
      <Image
        source={ChartGradient}
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: 400,
          zIndex: 1,
        }}
        className="w-full"
        resizeMode="cover"
      />

      <View
        className="rounded-3xl"
        style={{
          marginTop: 60,
          left: 0,
          right: 0,
          zIndex: 2,
        }}>
        <View className="flex-row items-center justify-between px-6">
          <View className="gap-1">
            <View className="h-4 w-20 animate-pulse rounded-md bg-gray-200/20" />

            <View className="flex-row items-center gap-1">
              <View className="h-8 w-32 animate-pulse rounded-lg bg-gray-200/20" />

              <View className="">
                <Riyal width={24} height={24} color="white" />
              </View>
            </View>
            <View className=" flex flex-row items-center justify-center self-start rounded-xl bg-green-500/40 px-2 py-1">
              <View className="h-5 w-16 animate-pulse rounded-3xl bg-gray-200/20" />
            </View>
          </View>
        </View>
        <View className="-mt-2 opacity-0">
          <MainChart />
        </View>

        <View className="mt-2 gap-2 px-4">
          <View
            style={WIDGET_CONTAINER_SHADOW}
            className={`flex flex-row items-center justify-between gap-4 px-5 py-6 ${WIDGET_CONTAINER_CLASS}`}>
            <View className="flex w-full flex-col gap-4">
              <ItemDetailSkeleton />
            </View>
          </View>

          <PortfolioTitleAndSortSkeleton />

          <View className="flex flex-col gap-4">
            <PortfolioSkeletonCard />
            <PortfolioSkeletonCard />
            <PortfolioSkeletonCard />
          </View>

          <View style={{ height: 200, width: '100%' }} />
        </View>
      </View>
    </ScrollView>
  );
}
