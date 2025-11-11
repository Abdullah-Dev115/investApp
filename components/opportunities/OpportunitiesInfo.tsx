import { Colors } from '@/constants/Colors';
import { Riyal } from '@/constants/icons';
import React from 'react';
import { Text, View } from 'react-native';

interface ItemDetailProps {
  title: string;
  value: string;
  icon?: React.ReactNode | boolean;
}

export const OpportunityItemDetail = ({
  title,
  value,
  icon,
}: ItemDetailProps) => {
  return (
    <View className="flex flex-row items-center gap-2 rounded-xl px-4">
      <View className="flex flex-row items-center gap-2 rounded-xl bg-primary-100/80 p-3">
        {icon}
      </View>
      <View className="flex flex-col items-start">
        <Text className="mt-1 text-start font-IBM-Medium text-xs text-gray-400">
          {title}
        </Text>
        <Text className="-mt-1 text-start font-IBM-SemiBold text-lg text-primary-600">
          {value}
        </Text>
      </View>
    </View>
  );
};

export const CalculatorNumber = ({ title, value, icon }: ItemDetailProps) => {
  return (
    <View className="flex w-full flex-row justify-between">
      <Text className="font-IBM-Medium text-gray-400">{title}</Text>

      <View className="flex flex-row items-center gap-1">
        <Text className="font-IBM-Medium text-lg text-primary-900">
          {value}
        </Text>
        {icon && <Riyal width={14} height={14} color={Colors.primary[900]} />}
      </View>
    </View>
  );
};
