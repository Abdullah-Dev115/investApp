import HeaderWithBackButton from '@/components/constants/HeaderWithBackButton';
import { Badge } from '@/components/ui/rnr/badge';
import { Colors } from '@/constants/Colors';
import {
  Flag,
  IdBadge,
  InviteCalendar,
  MapMarker,
  User,
} from '@/constants/icons';
import { RowsFillGradient } from '@/constants/images';
import { useAuthStore } from '@/lib/authStore';
import { useLanguage } from '@/lib/useLanguageContext';
import { formatMonthYear } from '@/lib/utils';
import { Mail, Phone } from 'lucide-react-native';
import React from 'react';
import { useTranslation } from 'react-i18next';
import { Image, SafeAreaView, ScrollView, Text, View } from 'react-native';

const ProfileRowItem = ({
  title,
  value,
  valueTextSize = 'text-base',
  icon,
}: {
  title: string;
  value: string;
  valueTextSize?: string;
  icon: any;
}) => {
  return (
    <View className="flex flex-1 flex-row items-center justify-start gap-2 rounded-2xl border border-primary-400/20 bg-white py-3 ps-3">
      <View className="size-11 items-center justify-center rounded-xl border border-white/25 bg-primary-100">
        {icon}
      </View>
      <View className="flex flex-col items-start">
        <Text className="font-IBM-Medium text-sm text-gray-400">{title}</Text>
        <Text
          style={{
            textAlign: 'left',
          }}
          className={`font-IBM-SemiBold ${valueTextSize} text-primary-600`}>
          {value}
        </Text>
      </View>
    </View>
  );
};

const ProfileGridItem = ({
  title,
  value,
  icon,
}: {
  title: string;
  value: string;
  icon: any;
}) => {
  return (
    <View className="flex flex-1 flex-col items-start justify-start gap-2 rounded-2xl border border-primary-400/20 bg-white py-3 ps-3">
      <View className="size-10 items-center justify-center rounded-xl border border-white/25 bg-primary-100/80">
        {icon}
      </View>
      <View className="flex flex-col items-start">
        <Text className="font-IBM-Medium text-sm text-gray-400">{title}</Text>
        <Text
          style={{
            textAlign: 'left',
          }}
          className="font-IBM-SemiBold text-base text-primary-600">
          {value}
        </Text>
      </View>
    </View>
  );
};

const MyProfileDataScreen = () => {
  const { t } = useTranslation();
  const { user } = useAuthStore();
  const { language } = useLanguage();
  return (
    <SafeAreaView className="bg-primary-50/50 flex-1">
      <View className="px-5">
        <HeaderWithBackButton title={t('settings.myProfileData')} />
      </View>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerClassName="px-5">
        <View className="relative mt-1 rounded-3xl border border-primary-400/20 bg-white/10 p-4">
          <View className="absolute inset-0">
            <Image
              source={RowsFillGradient}
              className="absolute inset-0 h-full w-full rounded-3xl"
              style={{ resizeMode: 'cover' }}
            />
          </View>
          <View className="flex flex-col items-center justify-between">
            <View className="flex flex-col items-center gap-2.5 py-2">
              <View className="size-28 items-center justify-center rounded-full border border-white/25 bg-gray-300/25 p-2">
                <User width={50} height={50} color="white" />
              </View>
              <View className="flex flex-col items-center justify-center">
                <Text className="text-center font-IBM-Bold text-xl text-white">
                  {user?.fullName}
                </Text>
                <Badge variant="glassy" className="rounded-full">
                  <Text className="text-center font-IBM-SemiBold text-sm text-white">
                    {t('settings.userInfo.individualInvestor')}
                  </Text>
                </Badge>
                <Text className="text-center font-IBM-Medium text-sm text-gray-300">
                  {t('settings.userInfo.memberSince')}{' '}
                  {formatMonthYear(user?.createdAt || 'null', language)}
                </Text>
                {/* <Text className="text-center font-IBM-Medium text-sm text-gray-300">
                  0555555555
                </Text> */}
              </View>
            </View>
          </View>
        </View>

        <View className="relative mt-2 flex flex-col justify-center gap-2">
          <View className="flex flex-row items-center justify-center gap-2">
            <ProfileGridItem
              title={t('settings.userInfo.idNumber')}
              value={'11111111111'}
              icon={
                <IdBadge width={18} height={18} color={Colors.primary[600]} />
              }
            />
            <ProfileGridItem
              title={t('settings.userInfo.phone')}
              value={'0555555555'}
              icon={
                <Phone width={18} height={18} color={Colors.primary[600]} />
              }
            />
          </View>
          <ProfileRowItem
            title={t('settings.userInfo.email')}
            value={user?.email || ''}
            icon={<Mail width={18} height={18} color={Colors.primary[600]} />}
          />
          <ProfileRowItem
            title={t('settings.userInfo.address')}
            value={t('mockData.myProfileData.address')}
            icon={
              <MapMarker width={18} height={18} color={Colors.primary[600]} />
            }
            valueTextSize="text-sm"
          />
          s
          <View className="flex flex-row items-center justify-center gap-2">
            <View className="w-1/2">
              <ProfileGridItem
                title={t('settings.userInfo.birthDate')}
                value={'05/05/2005'}
                icon={
                  <InviteCalendar
                    width={18}
                    height={18}
                    color={Colors.primary[600]}
                  />
                }
              />
            </View>
            <View className="w-1/2">
              <ProfileGridItem
                title={t('settings.userInfo.nationality')}
                value={t('mockData.myProfileData.nationality')}
                icon={
                  <Flag width={18} height={18} color={Colors.primary[600]} />
                }
              />
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default MyProfileDataScreen;
