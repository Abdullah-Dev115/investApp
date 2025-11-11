import {
  Budget,
  CalendarClock,
  Growth,
  MinimumToInvest,
  PieChartAlt,
  Riyal,
} from '@/constants/icons';
import {
  WIDGET_CONTAINER_CLASS,
  WIDGET_CONTAINER_SHADOW,
} from '@/lib/constants';

import { OpportunitiesData } from '@/lib/opportunitiesStore';
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Alert, Text, TextInput, TouchableOpacity, View } from 'react-native';
import {
  CalculatorNumber,
  OpportunityItemDetail,
} from '../opportunities/OpportunitiesInfo';
import { Separator } from '../ui/rnr/separator';
import { Colors } from '@/constants/Colors';

const InvestmentCalculator = ({
  fundData,
}: {
  fundData: OpportunitiesData;
}) => {
  const { t } = useTranslation();
  const [units, setUnits] = useState('1');

  const handleUnitsChange = (text: string) => {
    const numericText = text.replace(/[^0-9]/g, '');
    const numericValue = parseInt(numericText) || 0;

    if (numericValue > fundData.unitsCount) {
      Alert.alert(
        t('investment.fundDetails.calculator.maximumUnitsExceeded'),
        t('investment.fundDetails.calculator.maximumUnitsExceededDescription', {
          units: fundData.unitsCount,
        }),
      );
      return;
    }

    setUnits(numericText);
  };

  const handlePresetUnits = (amount: string) => {
    const numericValue = parseInt(amount);
    if (numericValue > fundData.unitsCount) {
      Alert.alert(
        t('investment.fundDetails.calculator.maximumUnitsExceeded'),
        t('investment.fundDetails.calculator.maximumUnitsExceededDescription', {
          units: fundData.unitsCount,
        }),
      );
      return;
    }
    setUnits(amount);
  };

  const unitsNumber = parseInt(units) || 0;
  const investedAmount = unitsNumber * fundData.unitPrice;
  const expectedReturn = fundData.expectedReturn;
  const duration = fundData.opportunityPeriod;
  const netProfit = (investedAmount * expectedReturn) / 100;

  const presetAmounts = ['10', '50', '75', '100'];

  return (
    <View className="flex flex-col items-start gap-4">
      <Text className="font-IBM-Bold text-xl text-primary-600">
        {t('investment.fundDetails.calculator.title')}
      </Text>
      <View
        style={WIDGET_CONTAINER_SHADOW}
        className={`flex flex-col items-center gap-4 px-6 py-8 ${WIDGET_CONTAINER_CLASS}`}>
        {/* Preset Units Buttons */}
        <View className="flex w-full flex-row items-center justify-between gap-3">
          {presetAmounts.map(amount => (
            <TouchableOpacity
              key={amount}
              onPress={() => handlePresetUnits(amount)}
              className="flex-1 items-center justify-center rounded-2xl border border-primary-200 bg-primary-500 py-3">
              <Text className="font-IBM-SemiBold text-lg text-primary-100">
                {amount}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Units Input */}
        <View className="w-full flex-row items-center justify-center gap-2 rounded-2xl border-2 border-primary-200 bg-gray-100 p-4">
          <TextInput
            keyboardType="numeric"
            value={units}
            onChangeText={handleUnitsChange}
            placeholder="1"
            placeholderTextColor="#9CA3AF"
            className="flex-1 text-center font-IBM-Bold  text-primary-600"
            style={{
              fontSize: 28,
            }}
            maxLength={6}
          />
          <Text className="font-IBM-Medium text-lg text-gray-500">
            {t('investment.fundDetails.calculator.units')}
          </Text>
        </View>

        {/* Calculator Results */}
        <View className="mt-4 w-full gap-3">
          <CalculatorNumber
            title={t('investment.fundDetails.calculator.investedAmount')}
            value={investedAmount.toLocaleString()}
            icon={true}
          />
          <CalculatorNumber
            title={t('investment.fundDetails.calculator.expectedReturn')}
            value={`${expectedReturn}%`}
            icon={false}
          />
          <CalculatorNumber
            title={t('investment.fundDetails.calculator.duration')}
            value={`${duration} ${t('investment.card.cardInfo.months')}`}
            icon={false}
          />
        </View>

        <View className="h-2 w-full bg-gray-200" />

        <View className="flex w-full flex-row justify-between">
          <Text className="font-IBM-SemiBold text-lg text-gray-400">
            {t('investment.fundDetails.calculator.netProfit')}
          </Text>
          <View className="flex flex-row items-center justify-center gap-1">
            <Text className="font-IBM-Bold text-xl text-primary-600">
              {netProfit.toFixed(0)}
            </Text>
            <Riyal width={16} height={16} color="#4659ae" />
          </View>
        </View>
      </View>
    </View>
  );
};

const AboutContent = ({ fundData }: { fundData: OpportunitiesData }) => {
  const { t } = useTranslation();

  return (
    <View className="flex flex-col gap-4">
      <View
        style={WIDGET_CONTAINER_SHADOW}
        className={`flex flex-row items-center justify-between gap-4 px-6 py-8 ${WIDGET_CONTAINER_CLASS}`}>
        <View className="flex w-1/2 flex-col gap-6">
          <OpportunityItemDetail
            title={t('investment.card.cardInfo.unitPrice')}
            value={fundData.unitPrice.toString()}
            icon={<Riyal width={16} height={16} color={Colors.primary[600]} />}
          />
          <Separator />
          <OpportunityItemDetail
            title={t('investment.card.cardInfo.fundPeriod')}
            value={`${fundData.opportunityPeriod} ${t('investment.card.cardInfo.months')}`}
            icon={
              <CalendarClock
                width={16}
                height={16}
                color={Colors.primary[600]}
              />
            }
          />
          <Separator />
          <OpportunityItemDetail
            title={t('investment.card.cardInfo.unitsRemaining')}
            value={fundData.unitsRemaining.toString()}
            icon={
              <PieChartAlt width={16} height={16} color={Colors.primary[600]} />
            }
          />
        </View>
        <View className="flex w-1/2 flex-col gap-6">
          <OpportunityItemDetail
            title={t('investment.card.cardInfo.expectedReturn')}
            value={`${fundData.expectedReturn}%`}
            icon={<Growth width={16} height={16} color={Colors.primary[600]} />}
          />
          <Separator />
          <OpportunityItemDetail
            title={t('investment.card.cardInfo.unitCount')}
            value={fundData.unitsCount.toString()}
            icon={<Budget width={16} height={16} color={Colors.primary[600]} />}
          />
          <Separator />
          <OpportunityItemDetail
            title={t('investment.card.cardInfo.minimumToInvest')}
            value={fundData.minimumInvestmentAmount.toString()}
            icon={
              <MinimumToInvest
                width={16}
                height={16}
                color={Colors.primary[600]}
              />
            }
          />
        </View>
      </View>

      <InvestmentCalculator fundData={fundData} />
    </View>
  );
};

export default AboutContent;
