import { ChevronLeft, ChevronRight } from '@/constants/icons';
import { useLanguage } from '@/lib/useLanguageContext';
import { router } from 'expo-router';
import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';

const HeaderWithBackButton = ({ title }: { title: string }) => {
  const { isRTL } = useLanguage();

  return (
    <View className="flex-row items-center justify-between pb-1">
      <TouchableOpacity
        onPress={() => router.back()}
        className="flex size-10 items-center justify-center rounded-full border border-primary-500/10 bg-white p-2">
        {isRTL ? (
          <ChevronRight width={16} height={16} color="black" />
        ) : (
          <ChevronLeft width={16} height={16} color="black" />
        )}
      </TouchableOpacity>
      <Text className="font-IBM-SemiBold text-lg text-black">{title}</Text>
      <View className="size-10" />
    </View>
  );
};

export default HeaderWithBackButton;
