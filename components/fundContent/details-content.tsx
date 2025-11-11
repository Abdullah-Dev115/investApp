import { fund, fundLocation, fundLocation2 } from '@/constants/images';
import {
  WIDGET_CONTAINER_CLASS,
  WIDGET_CONTAINER_SHADOW,
} from '@/lib/constants';
import { useLanguage } from '@/lib/useLanguageContext';

import * as Linking from 'expo-linking';
import React from 'react';
import { useTranslation } from 'react-i18next';
import {
  ActivityIndicator,
  Dimensions,
  Image,
  ScrollView,
  TouchableOpacity,
  View,
} from 'react-native';
import { ImagePreview } from 'react-native-images-preview';
import MapView, { Marker } from 'react-native-maps';

import { GoogleMaps } from '@/constants/icons';
import { OpportunitiesData } from '@/lib/opportunitiesStore';
import { Text, TextClassContext } from '../ui/rnr/text';
import { Colors } from '@/constants/Colors';

const openGoogleMaps = () => {
  const url = `https://www.google.com/maps/search/?api=1&query=${24.6932},${46.7161}`;
  Linking.openURL(url);
};

const images = [
  {
    id: 1,
    image: fundLocation,
  },
  {
    id: 2,
    image: fundLocation2,
  },
  {
    id: 3,
    image: fund,
  },
];

export const FundLocationImages = ({
  fundData,
}: {
  fundData: OpportunitiesData;
}) => {
  const screenWidth = Dimensions.get('window').width;
  return (
    <View style={{ height: 150 }}>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ paddingHorizontal: 4 }}>
        {fundData.opportunityImages.map((image, index) => (
          <View
            key={index}
            style={{
              width: screenWidth * 0.6,
              height: '100%',
              marginRight: index < images.length - 1 ? 12 : 0,
            }}>
            <ImagePreview
              imageSource={image}
              imageStyle={{
                width: '100%',
                height: '100%',
                borderRadius: 8,
                borderWidth: 0.5,
                borderColor: Colors.primary[200],
                resizeMode: 'cover',
              }}
              renderImageLoader={() => (
                <View className="flex size-full items-center justify-center">
                  <ActivityIndicator size="small" color="#000" />
                </View>
              )}
            />
          </View>
        ))}
      </ScrollView>
    </View>
  );
};

export const FundMap = () => (
  <MapView
    provider="google"
    region={{
      latitude: 24.6932,
      longitude: 46.7161,
      latitudeDelta: 0.0922,
      longitudeDelta: 0.0421,
    }}
    style={{
      width: '100%',
      height: 150,
      borderRadius: 10,
      borderWidth: 0.5,
      borderColor: Colors.primary[200],
    }}>
    <Marker
      coordinate={{
        latitude: 24.6932,
        longitude: 46.7161,
      }}
    />
  </MapView>
);

const DetailsContent = ({ fundData }: { fundData: OpportunitiesData }) => {
  const { t } = useTranslation();
  const { isRTL } = useLanguage();
  return (
    <View
      style={WIDGET_CONTAINER_SHADOW}
      className={`flex flex-col items-center justify-between gap-4 ${WIDGET_CONTAINER_CLASS} px-6 py-8`}>
      <TextClassContext.Provider
        value={'font-IBM-Medium text-base text-gray-900'}>
        <View
          style={{
            direction: isRTL ? 'rtl' : 'ltr',
          }}
          className="flex flex-col gap-6">
          <Text
            style={{ textAlign: 'left' }}
            className="font-IBM-Bold text-xl text-primary-950">
            {fundData.opportunityTitle}
          </Text>
          <Text
            style={{ textAlign: 'left' }}
            className="font-IBM-Bold text-base text-primary-950">
            {fundData.opportunityType.toString()}
          </Text>
          <Text
            style={{ textAlign: 'left' }}
            className="font-IBM-Bold text-base text-primary-950">
            Location : {fundData.opportunityLocation}
          </Text>
          <Text style={{ textAlign: 'left' }}>
            {fundData.englishDescription.toString()}
          </Text>
          <Text style={{ textAlign: 'left' }}>
            {fundData.arabicDescription.toString()}
          </Text>

          <Text
            style={{ textAlign: 'left' }}
            className="font-IBM-Bold text-xl text-primary-950">
            Fund Period : {fundData.opportunityPeriod}{' '}
            {t('investment.card.cardInfo.months')}
          </Text>
        </View>
        <FundLocationImages fundData={fundData} />

        <View className="flex w-full flex-col gap-1.5 rounded-2xl border border-primary-200 bg-gray-200/20 px-1 py-1">
          <View className="h-[150px] w-full">
            <FundMap />
          </View>

          <TouchableOpacity
            className="w-full flex-row items-center justify-center gap-2 rounded-xl border border-primary-200 bg-white py-2"
            onPress={openGoogleMaps}>
            <Image source={GoogleMaps} className="size-6" />
            <Text className="font-IBM-SemiBold text-lg text-primary-500">
              {t('investment.fundDetails.details.openOnMaps')}
            </Text>
          </TouchableOpacity>
        </View>
      </TextClassContext.Provider>
    </View>
  );
};

export default DetailsContent;
