import MainChart from '@/components/portfolio/MainChart';
import PortfolioSkeleton from '@/components/skeleton/PortfolioSkeleton';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/rnr/accordion';
import { Badge } from '@/components/ui/rnr/badge';
import { Progress } from '@/components/ui/rnr/progress';
import { Separator } from '@/components/ui/rnr/separator';
import { Colors } from '@/constants/Colors';
import {
  AppsSort,
  Budget,
  Growth,
  Riyal,
  Target,
  Units,
  Wallet,
} from '@/constants/icons';
import { ChartGradient } from '@/constants/images';
import {
  WIDGET_CONTAINER_CLASS,
  WIDGET_CONTAINER_SHADOW,
} from '@/lib/constants';
import { useOppertunitiesStore } from '@/lib/opportunitiesStore';
import { Project, usePortfolioStore } from '@/lib/portfolioStore';
import { useLanguage } from '@/lib/useLanguageContext';
import { formatDateWithTime } from '@/lib/utils';
import { router } from 'expo-router';
import { ArrowUp, CheckCircle, Info } from 'lucide-react-native';

import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Image, ScrollView, Text, TouchableOpacity, View } from 'react-native';

interface ItemDetailProps {
  title: string;
  value: string;
  icon?: React.ReactNode | boolean;
  currenyIcon?: React.ReactNode | boolean;
}

const ItemDetail = ({ title, value, icon, currenyIcon }: ItemDetailProps) => {
  return (
    <View className="flex flex-row items-center justify-between gap-2 rounded-xl px-2">
      <View className="flex flex-row items-center gap-2">
        <View className="flex flex-row items-center gap-2 rounded-xl bg-primary-100/80 p-2">
          {icon}
        </View>
        <Text className="mt-1 text-start font-IBM-Medium text-base text-gray-400">
          {title}
        </Text>
      </View>
      <View className="flex flex-row items-center gap-1">
        <Text className="text-start font-IBM-SemiBold text-lg text-primary-600">
          {value}
        </Text>
        {currenyIcon && (
          <Riyal width={14} height={14} color={Colors.primary[600]} />
        )}
      </View>
    </View>
  );
};

const NumberItemDetail = ({
  title,
  value,
  icon,
  currenyIcon,
}: ItemDetailProps) => {
  return (
    <View className="flex w-full flex-row items-center justify-between gap-2 rounded-xl px-2">
      <View className="flex flex-row items-center gap-2">
        <View className="flex flex-row items-center gap-2 rounded-xl border border-gray-400/10 bg-primary-100/80 p-2">
          {icon}
        </View>
        <Text className="mt-1 text-start font-IBM-Medium text-sm text-gray-400">
          {title}
        </Text>
      </View>
      <View className="flex flex-row items-center gap-1">
        <Text className="text-start font-IBM-SemiBold text-base text-black">
          {value}
        </Text>
        {currenyIcon && <Riyal width={14} height={14} color="#000" />}
      </View>
    </View>
  );
};

function getWeighting(amountInvested: number, totalValue: number) {
  return ((amountInvested / totalValue) * 100).toFixed(2);
}

const PortfolioCard = ({
  projectName,
  projectStatus,
  unitPrice,
  projectTargetAmount,
  projectCurrentAmount,
  projectFundingProgress,
  unitsOwned,
  amountInvested,
  investmentDate,
  projectId,
  projectImages,
}: Project) => {
  const { t } = useTranslation();
  const { totalValue } = usePortfolioStore();
  const { language } = useLanguage();

  const getCardBadge = (status: string) => {
    switch (status.toLowerCase()) {
      case 'completed':
        return (
          <Badge
            variant="completed"
            className="flex flex-row gap-1.5 rounded-lg">
            <CheckCircle width={12} height={12} color="white" />
            <Text className="font-IBM-Medium text-xs text-white">
              {t('investment.card.cardBadges.successfullyClosed')}
            </Text>
          </Badge>
        );
      case 'active':
        return (
          <Badge
            variant="investment"
            className="flex flex-row gap-1.5 rounded-lg">
            <Growth width={10} height={10} color="white" />
            <Text className="font-IBM-Medium text-xs text-white">
              {t('investment.card.cardBadges.available')}
            </Text>
          </Badge>
        );

      default:
        return (
          <Badge
            variant="settlement"
            className="flex flex-row gap-1.5 rounded-lg">
            <CheckCircle width={10} height={10} color="white" />
            <Text className="font-IBM-Medium text-xs text-white">
              {t('investment.card.cardBadges.closed')}
            </Text>
          </Badge>
        );
    }
  };

  return (
    <View
      style={WIDGET_CONTAINER_SHADOW}
      className={`gap-4 px-4 py-4 ${WIDGET_CONTAINER_CLASS}`}>
      <View className="flex flex-row items-center gap-4">
        {/* Header */}
        <View className="aspect-square size-20 rounded-xl border border-gray-400/20 bg-white">
          <Image
            source={projectImages[0]}
            className="size-full rounded-xl"
            resizeMode="cover"
          />
        </View>
        <View className="flex flex-col items-start">
          <Text className="font-IBM-SemiBold text-lg">{projectName}</Text>
          <Text className="-mt-0.5 font-IBM-Medium text-sm text-gray-400">
            {t('mockData.closedFund')}
          </Text>
          {getCardBadge(projectStatus)}
        </View>
      </View>

      <Accordion type="single" collapsible>
        <AccordionItem value="item-1" className=" bg-primary-100/30 px-2 ">
          <AccordionTrigger className="rounded-xl">
            <Text className="font-IBM-SemiBold text-sm">
              {t('portfolio.aboutTheProject')}
            </Text>
          </AccordionTrigger>
          <AccordionContent>
            <View className="flex flex-col gap-4">
              <NumberItemDetail
                title={t('investment.card.cardInfo.unitPrice')}
                value={`${unitPrice}`}
                icon={
                  <Riyal width={16} height={16} color={Colors.primary[600]} />
                }
                currenyIcon={true}
              />
              <NumberItemDetail
                title={t('portfolio.projectTarget')}
                value={`${projectTargetAmount.toLocaleString()}`}
                icon={
                  <Target width={16} height={16} color={Colors.primary[600]} />
                }
                currenyIcon={true}
              />
              <View className="mt-2 flex flex-col px-4">
                <View className="flex flex-row justify-between">
                  <View className="flex flex-row items-center gap-1">
                    <Text className="font-IBM-Regular text-sm text-gray-500">
                      {t('investment.fundDetails.obtainedAmount')}
                    </Text>
                    <View className="flex flex-row items-center gap-1">
                      <Text className="font-IBM-SemiBold text-base text-primary-500">
                        {projectCurrentAmount.toLocaleString()}
                      </Text>
                      <Riyal
                        width={12}
                        height={12}
                        color={Colors.primary[600]}
                      />
                    </View>
                  </View>

                  <Text className="font-IBM-Medium text-sm text-primary-500">
                    {projectFundingProgress.toFixed(2)}%
                  </Text>
                </View>
                <Progress value={projectFundingProgress} className="mt-2 h-2" />
              </View>

              <TouchableOpacity
                onPress={() =>
                  router.push(
                    `/(root)/(authenticated)/investment/${projectId}/fund-details`,
                  )
                }
                className="flex flex-row items-center justify-center gap-1 rounded-xl border border-gray-400/40 bg-white py-2">
                <Info width={16} height={16} color="#000" />
                <Text className="font-IBM-SemiBold text-base text-black">
                  {t('portfolio.moreAboutThisProject')}
                </Text>
              </TouchableOpacity>
            </View>
          </AccordionContent>
        </AccordionItem>
      </Accordion>

      <Separator className="rounded-2xl bg-primary-500/50" />

      <View className="flex flex-col gap-3">
        <View className="flex w-full flex-row items-start justify-between">
          <Text className="font-IBM-Regular text-gray-700">
            {t('portfolio.unitsOwned')}
          </Text>
          <View className="flex flex-row items-center gap-1">
            <Text className="font-IBM-Medium text-black">
              {unitsOwned.toLocaleString()}
            </Text>
          </View>
        </View>

        <Separator />
        <View className="flex w-full flex-row items-start justify-between">
          <Text className="font-IBM-Regular text-gray-700">
            {t('portfolio.investedAmount')}
          </Text>
          <View className="flex flex-row items-center gap-1">
            <Text className="font-IBM-Medium text-black">
              {amountInvested.toLocaleString()}
            </Text>
            <Riyal width={14} height={14} color="#000" />
          </View>
        </View>

        <Separator />
        <View className="flex w-full flex-row items-start justify-between">
          <Text className="font-IBM-Regular text-gray-700">
            {t('portfolio.latestInvestment')}
          </Text>
          <View className="flex flex-row items-center gap-1">
            <Text className="font-IBM-Medium text-black">
              {formatDateWithTime(investmentDate, language)}
            </Text>
          </View>
        </View>

        <Separator />
        <View className="flex w-full flex-row items-start justify-between">
          <Text className="font-IBM-Regular text-gray-700">
            {t('portfolio.weighting')}
          </Text>
          <View className="flex flex-row items-center gap-1">
            <Text className="font-IBM-Medium text-black">
              {getWeighting(amountInvested, totalValue)}%{' '}
              {t('portfolio.ofPortfolio')}
            </Text>
          </View>
        </View>
      </View>
    </View>
  );
};

const Reports = () => {
  const { t } = useTranslation();
  const [sortBy, setSortBy] = useState<'latest' | 'oldest'>('latest');
  const { getOpportunitiesData } = useOppertunitiesStore();

  const {
    totalInvested,
    totalValue,
    projectsCount,
    totalUnits,
    isLoading,
    getPortfolio,
    projects,
    error,
    currentBalance,
  } = usePortfolioStore();

  useEffect(() => {
    getPortfolio();
    getOpportunitiesData();
  }, [getPortfolio, getOpportunitiesData]);

  if (isLoading) {
    return <PortfolioSkeleton />;
  }

  if (error) {
    return (
      <View className="flex-1 items-center justify-center">
        <Text className="font-IBM-Medium text-base text-gray-400">{error}</Text>
      </View>
    );
  }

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
        }}
        className="h-[23%] w-full"
        resizeMode="cover"
      />

      <View
        className="rounded-3xl "
        style={{
          marginTop: 60,
          left: 0,
          right: 0,
          zIndex: 2,
        }}>
        <View className="flex-row items-center justify-between px-6">
          <View className="gap-1">
            <Text
              style={{ textAlign: 'left' }}
              className="font-IBM-Medium text-base text-white/80">
              {t('portfolio.totalValue')}
            </Text>
            <View className="flex-row items-center gap-1">
              <Text className="pt-2 font-IBM-Bold text-5xl text-white">
                {(totalValue + (1.65 / 100) * totalValue).toLocaleString()}
              </Text>
              <View className="-mt-2">
                <Riyal width={24} height={24} color="white" />
              </View>
            </View>
            <View className="-mt-3 flex flex-row items-center justify-center self-start rounded-xl bg-green-500/40 px-2 py-1">
              <Text className="font-IBM-Medium text-sm text-green-100">
                +1.65%
              </Text>
              <ArrowUp width={14} height={14} color="#dcfce7" />
            </View>
          </View>
        </View>
        <View className="">
          <MainChart />
        </View>

        <View className="gap-2 px-4">
          <View
            style={WIDGET_CONTAINER_SHADOW}
            className={`flex flex-row items-center justify-between gap-4 px-5 py-6 ${WIDGET_CONTAINER_CLASS}`}>
            <View className="flex w-full flex-col gap-4">
              <ItemDetail
                title={t('portfolio.totalOpportunities')}
                value={`${projectsCount}`}
                icon={<Units width={14} height={14} color="#4659ae" />}
              />
              <Separator />
              <ItemDetail
                title={t('portfolio.totalUnits')}
                value={`${totalUnits}`}
                icon={<Budget width={14} height={14} color="#4659ae" />}
              />
              <Separator />
              <ItemDetail
                title={t('portfolio.totalInvested')}
                value={`${totalInvested.toLocaleString()}`}
                currenyIcon={true}
                icon={<Riyal width={14} height={14} color="#4659ae" />}
              />

              <Separator />
              <ItemDetail
                title={t('portfolio.currentBalance')}
                value={`${currentBalance.toLocaleString()}`}
                currenyIcon={true}
                icon={
                  <Image
                    source={Wallet}
                    className="size-4"
                    tintColor={Colors.primary[600]}
                  />
                }
              />
            </View>
          </View>

          <View className="flex flex-row items-center justify-between gap-4 px-2 py-2">
            <Text className="font-IBM-SemiBold text-lg text-gray-400">
              {t('portfolio.portfolio')}
            </Text>
            <TouchableOpacity
              onPress={() =>
                setSortBy(sortBy === 'latest' ? 'oldest' : 'latest')
              }
              className="flex flex-row items-center gap-1.5 rounded-2xl bg-primary-100/80 px-3 py-1.5">
              <AppsSort width={12} height={12} color={Colors.primary[600]} />
              <Text className="font-IBM-SemiBold text-base text-primary-600">
                {sortBy === 'latest'
                  ? t('portfolio.latest')
                  : t('portfolio.oldest')}
              </Text>
            </TouchableOpacity>
          </View>

          <View className="flex flex-col gap-4">
            {projects
              .sort((a, b) => {
                if (sortBy === 'latest') {
                  return (
                    new Date(b.investmentDate).getTime() -
                    new Date(a.investmentDate).getTime()
                  );
                }
                return (
                  new Date(a.investmentDate).getTime() -
                  new Date(b.investmentDate).getTime()
                );
              })
              .map(project => (
                <PortfolioCard key={project.projectName} {...project} />
              ))}
          </View>

          <View style={{ height: 200, width: '100%' }} />
        </View>
      </View>
    </ScrollView>
  );
};

export default Reports;
