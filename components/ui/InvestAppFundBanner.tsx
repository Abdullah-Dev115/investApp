import { InvestAppFundBackground, Shariah } from '@/constants/images';
import { useLanguage } from '@/lib/useLanguageContext';
import React from 'react';
import { useTranslation } from 'react-i18next';
import { Image, Text, TouchableOpacity, View } from 'react-native';

const AnbFundBanner = () => {
  const { t } = useTranslation();
  const { language } = useLanguage();
  return (
    <TouchableOpacity className="relative mt-2 min-h-[130px] min-w-[350px] overflow-hidden rounded-3xl border border-primary-400/20 px-4 py-4">
      <View className="absolute inset-0 ">
        <Image
          source={InvestAppFundBackground}
          className="absolute inset-0 right-0 top-0 h-full w-full rounded-3xl"
          style={{ resizeMode: 'cover' }}
        />
      </View>
      <Image
        source={Shariah}
        className={`absolute ${
          language === 'ar' ? '-left-32' : '-right-32'
        } top-2  h-[120%] w-[120%]`}
        style={{ resizeMode: 'contain' }}
      />
      <View className="relative flex flex-row items-center justify-between">
        <View className="flex flex-row items-center gap-2.5">
          <View className="flex flex-col items-start">
            <View className="w-[82%] rounded-lg ">
              <View className="flex-row items-center justify-center gap-1">
                <Text
                  style={{
                    textAlign: 'left',
                  }}
                  className="line-clamp-4 font-IBM-Medium text-sm text-white">
                  {t('banners.investAppFund.description')}
                </Text>
              </View>
            </View>
            <TouchableOpacity className="mt-1 flex-row items-center justify-center gap-2 rounded-full border border-white/20 bg-white/15 px-2 py-1">
              <Text className="font-IBM-Medium text-sm text-white">
                {t('banners.investAppFund.startInvesting')}
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
};

export default AnbFundBanner;
