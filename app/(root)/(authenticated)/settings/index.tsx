import VersionTermsLicense from '@/components/constants/VersionTermsLicense';
import UpgradeBottomSheet from '@/components/settings/UpgradeBottomSheet';
import { Button } from '@/components/ui/rnr/button';
import { Colors } from '@/constants/Colors';
import {
  BankAccount,
  CallOutgoing,
  ChevronLeft,
  ChevronRight,
  Cooperation,
  CrossCircle,
  Globe,
  Islamic,
  Key,
  LogOut,
  NewsletterSubscribe,
  NotificationBell,
  SealQuestion,
  ShieldSecurityRisk,
  Terms,
  TwitterX,
  User,
  UserKey,
} from '@/constants/icons';
import {
  Logo,
  RowsFillGradient,
  SimpleLightGradiant,
} from '@/constants/images';
import { useAuthStore } from '@/lib/authStore';
import { SOCIAL_LINKS } from '@/lib/constants';
import { useLanguage } from '@/lib/useLanguageContext';
import { formatMonthYear } from '@/lib/utils';
import BottomSheet from '@gorhom/bottom-sheet';
import { useHeaderHeight } from '@react-navigation/elements';
import { router } from 'expo-router';
import { Gem, LinkedinIcon } from 'lucide-react-native';
import React, { useRef } from 'react';
import { useTranslation } from 'react-i18next';
import {
  Image,
  Linking,
  SafeAreaView,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

const SettingsGridItem = ({
  title,
  icon,
  onPress,
}: {
  title: string;
  icon: any;
  onPress: () => void;
}) => {
  return (
    <TouchableOpacity
      onPress={onPress}
      className="flex-1 items-center justify-center gap-1 rounded-2xl border border-primary-500/20 bg-white py-6">
      <View className="flex-row items-center justify-center gap-2 rounded-xl bg-primary-600 p-2">
        {icon}
      </View>
      <Text className="text-center font-IBM-Medium text-sm tracking-tight text-black">
        {title}
      </Text>
    </TouchableOpacity>
  );
};

const SettingsCompactItem = ({
  title,
  icon,
  onPress,
}: {
  title: string;
  icon: any;
  onPress: () => void;
}) => {
  const { language } = useLanguage();

  return (
    <TouchableOpacity
      style={{
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.125,
        shadowRadius: 3.84,
        elevation: 5,
      }}
      onPress={onPress}
      className="flex-1 flex-row items-center justify-between gap-2 rounded-2xl bg-white py-1.5 pe-2 ps-1.5">
      <View className="flex flex-row items-center gap-1.5">
        <View className="size-11 flex-row items-center justify-center gap-2 rounded-2xl bg-primary-600">
          {icon}
        </View>
        <Text className="font-IBM-Medium text-sm tracking-tight text-black">
          {title}
        </Text>
      </View>

      {language === 'en' ? (
        <ChevronRight width={8} height={8} color="black" />
      ) : (
        <ChevronLeft width={8} height={8} color="black" />
      )}
    </TouchableOpacity>
  );
};

const SettingsRowItem = ({
  title,
  description,
  icon,
  onPress,
}: {
  title: string;
  description: string;
  icon: any;
  onPress?: () => void;
}) => {
  const { language } = useLanguage();
  return (
    <TouchableOpacity
      onPress={onPress}
      className="mt-2 flex flex-row items-center justify-between rounded-2xl border border-primary-500/20 bg-white/90 py-4 pe-4 ps-5 ">
      <View className="flex flex-row items-center gap-2.5">
        {icon}
        <View className="flex flex-col">
          <Text
            style={{
              textAlign: 'left',
            }}
            className="font-IBM-SemiBold text-sm text-black">
            {title}
          </Text>
          <Text
            style={{
              textAlign: 'left',
            }}
            className="font-IBM-Medium text-xs text-gray-400">
            {description}
          </Text>
        </View>
      </View>
      {language === 'en' ? (
        <ChevronRight width={12} height={12} color="black" />
      ) : (
        <ChevronLeft width={12} height={12} color="black" />
      )}
    </TouchableOpacity>
  );
};

const UpgradeToQualifiedInvestor = ({ onPress }: { onPress: () => void }) => {
  const { t } = useTranslation();
  const { language } = useLanguage();

  return (
    <TouchableOpacity
      onPress={onPress}
      className="mt-2 flex flex-row items-center justify-between rounded-2xl bg-white/90 py-2.5 pe-4 ps-3 shadow-sm">
      <View className="flex flex-row items-center gap-2.5">
        <View className="z-10 size-12 items-center justify-center rounded-full border border-white/25 bg-primary-500 p-2">
          <Gem width={24} height={24} color="white" />
        </View>
        <View className="flex flex-col">
          <Text
            style={{
              textAlign: 'left',
            }}
            className="font-IBM-SemiBold text-base text-black">
            {t('settings.upgradeToQualifiedInvestor')}
          </Text>
          <Text
            style={{
              textAlign: 'left',
            }}
            className="font-IBM-Medium text-sm text-gray-400">
            {t('settings.upgradeToQualifiedInvestorDescription')}
          </Text>
        </View>
      </View>
      {language === 'en' ? (
        <ChevronRight width={12} height={12} color="black" />
      ) : (
        <ChevronLeft width={12} height={12} color="black" />
      )}
    </TouchableOpacity>
  );
};

const Settings = () => {
  const { language, changeLanguage } = useLanguage();
  const { logout, isAuthenticated } = useAuthStore();
  const { t } = useTranslation();
  const { user } = useAuthStore();

  const headerHeight = useHeaderHeight();
  const toggleLanguage = () => {
    changeLanguage(language === 'en' ? 'ar' : 'en');
  };

  const upgradeBottomSheetRef = useRef<BottomSheet>(null);

  const handleUpgradeBottomSheet = () => {
    console.log('Opening bottom sheet...');
    upgradeBottomSheetRef.current?.expand();
  };

  return (
    <>
      <Image
        source={SimpleLightGradiant}
        className="absolute inset-0 h-full w-full rounded-3xl"
        style={{ resizeMode: 'cover' }}
      />
      <SafeAreaView className="bg-primary-50/50 h-full flex-1">
        <ScrollView
          contentContainerClassName="px-5"
          style={{ zIndex: 2, paddingTop: headerHeight }}>
          {isAuthenticated && (
            <>
              <Text
                style={{
                  textAlign: 'left',
                }}
                className="mt-4 font-IBM-Bold text-xl text-black">
                {t('settings.me')}
              </Text>
              <View className="relative mt-1 rounded-3xl border border-primary-400/20 bg-white/10 p-4">
                <View className="absolute inset-0 ">
                  <Image
                    source={RowsFillGradient}
                    className="absolute inset-0 h-full w-full rounded-3xl"
                    style={{ resizeMode: 'cover' }}
                  />
                </View>
                <View className="flex flex-row items-center justify-between">
                  <View className="flex flex-row items-center gap-2.5">
                    <View className="size-16 items-center justify-center rounded-full border border-white/25 bg-gray-300/25 p-2">
                      <User width={30} height={30} color="white" />
                    </View>
                    <View className="flex flex-col items-start">
                      <Text className="text-center font-IBM-Bold text-lg text-white">
                        {user?.fullName}
                      </Text>
                      <Text className="text-center font-IBM-Regular text-sm text-gray-300">
                        <Text className="font-IBM-SemiBold">
                          {t('settings.userInfo.investor')}
                        </Text>{' '}
                        • {t('settings.userInfo.joined')}{' '}
                        {formatMonthYear(user?.createdAt || 'null', language)}
                      </Text>
                      <Text className="text-center font-IBM-Medium text-sm text-gray-300">
                        0555555555
                      </Text>
                    </View>
                  </View>

                  <Image
                    source={Logo}
                    className="-mb-1 me-1 size-16 opacity-50"
                    style={{ resizeMode: 'contain' }}
                    tintColor={'#ffffff'}
                  />
                </View>
              </View>
              <View className="relative mt-2 flex flex-row gap-2">
                <SettingsCompactItem
                  title={t('settings.personalInfo')}
                  icon={<User width={20} height={20} color="white" />}
                  onPress={() => {
                    router.push(
                      '/(root)/(authenticated)/settings/myProfileData/my-profile-data',
                    );
                  }}
                />
                <SettingsCompactItem
                  title={t('settings.myBankAccount')}
                  icon={
                    <Image
                      source={BankAccount}
                      className="size-5"
                      tintColor="white"
                      style={{ resizeMode: 'contain' }}
                    />
                  }
                  onPress={() => {}}
                />
              </View>

              <UpgradeToQualifiedInvestor onPress={handleUpgradeBottomSheet} />

              <View className="mt-4 w-full gap-2">
                <Text
                  style={{
                    textAlign: 'left',
                  }}
                  className="font-IBM-SemiBold text-lg text-black">
                  {t('settings.settings')}
                </Text>

                <View className="relative flex flex-row gap-2">
                  <SettingsGridItem
                    title={language === 'en' ? 'العربية' : 'English'}
                    icon={<Globe width={18} height={18} color="white" />}
                    onPress={toggleLanguage}
                  />
                  <SettingsGridItem
                    title={t('settings.quickAccess')}
                    icon={<UserKey width={18} height={18} color="white" />}
                    onPress={() => {}}
                  />
                </View>

                <View className="relative flex flex-row gap-2">
                  <SettingsGridItem
                    title={t('settings.pin')}
                    icon={<Key width={18} height={18} color="white" />}
                    onPress={() => {}}
                  />
                  <SettingsGridItem
                    title={t('settings.notifications')}
                    icon={
                      <NotificationBell width={18} height={18} color="white" />
                    }
                    onPress={() => {}}
                  />
                  <SettingsGridItem
                    title={t('settings.newsletter')}
                    icon={
                      <NewsletterSubscribe
                        width={18}
                        height={18}
                        color="white"
                      />
                    }
                    onPress={() => {}}
                  />
                </View>
              </View>
            </>
          )}

          <View className="mt-4 w-full gap-2">
            <Text
              style={{
                textAlign: 'left',
              }}
              className="font-IBM-SemiBold text-lg text-black">
              {t('settings.helpCenter')}
            </Text>
            <View className="relative flex flex-row gap-2">
              <SettingsGridItem
                title={language === 'en' ? 'العربية' : 'English'}
                icon={<Globe width={18} height={18} color="white" />}
                onPress={toggleLanguage}
              />
              <SettingsGridItem
                title={t('settings.contactUs')}
                icon={<CallOutgoing width={18} height={18} color="white" />}
                onPress={() => {}}
              />
            </View>
          </View>
          <View className="relative mt-2 flex flex-row gap-2">
            <SettingsGridItem
              title={t('settings.faq')}
              icon={<SealQuestion width={18} height={18} color="white" />}
              onPress={() => {
                Linking.openURL('https://invest.com');
              }}
            />
            <SettingsGridItem
              title={t('settings.shariaAdvisor')}
              icon={
                <Image
                  source={Islamic}
                  className="size-6"
                  tintColor="white"
                  style={{ resizeMode: 'contain' }}
                />
              }
              onPress={() => {
                Linking.openURL('https://invest.com');
              }}
            />
            <SettingsGridItem
              title={t('settings.cooperateWithUs')}
              icon={<Cooperation width={18} height={18} color="white" />}
              onPress={() => {}}
            />
          </View>

          <View className="mt-5">
            <Text
              style={{
                textAlign: 'left',
              }}
              className="font-IBM-SemiBold text-base text-black">
              {t('settings.usingPolicy')}
            </Text>

            <SettingsRowItem
              title={t('settings.termsAndConditions')}
              description={t('settings.termsAndConditionsDescription')}
              icon={
                <Image
                  source={Terms}
                  className="size-6"
                  tintColor={Colors.primary[600]}
                  style={{ resizeMode: 'contain' }}
                />
              }
              onPress={() => {
                Linking.openURL('https://invest.com');
              }}
            />

            <SettingsRowItem
              title={t('settings.privacyPolicy')}
              description={t('settings.privacyPolicyDescription')}
              icon={
                <ShieldSecurityRisk
                  width={24}
                  height={24}
                  color={Colors.primary[600]}
                />
              }
              onPress={() => {
                Linking.openURL('https://invest.com');
              }}
            />
            <SettingsRowItem
              title={t('settings.moreAboutInvestApp')}
              description={t('settings.moreAboutInvestAppDescription')}
              icon={
                <Image
                  source={Logo}
                  className="size-7"
                  tintColor={Colors.primary[600]}
                  style={{ resizeMode: 'contain' }}
                />
              }
              onPress={() => {
                Linking.openURL('https://invest.com');
              }}
            />
          </View>

          <View className="mt-6">
            <View className="flex flex-row items-center justify-center gap-2">
              <TouchableOpacity
                onPress={() => {
                  Linking.openURL(SOCIAL_LINKS.twitter);
                }}
                className="size-8 items-center justify-center rounded-xl bg-primary-100">
                <Text className="font-IBM-SemiBold text-sm text-white">
                  <Image
                    source={TwitterX}
                    className="size-4"
                    tintColor={Colors.primary[600]}
                    style={{ resizeMode: 'contain' }}
                  />
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() => {
                  Linking.openURL(SOCIAL_LINKS.linkedin);
                }}
                className="size-8 items-center justify-center rounded-xl bg-primary-100">
                <Text className="font-IBM-SemiBold text-sm text-white">
                  <LinkedinIcon
                    width={14}
                    height={14}
                    color={Colors.primary[600]}
                  />
                </Text>
              </TouchableOpacity>
            </View>

            <View className="mt-4">
              <VersionTermsLicense showTermsAndPrivacy={false} />
            </View>
          </View>

          {isAuthenticated && (
            <>
              <Button
                className="mt-4 border-primary-400/40"
                variant="outline"
                onPress={logout}>
                <View className="flex flex-row items-center justify-center gap-2">
                  <LogOut width={16} height={16} color={Colors.primary[600]} />
                  <Text className="font-IBM-SemiBold text-base text-primary-500">
                    {t('settings.logout')}
                  </Text>
                </View>
              </Button>

              <Button
                className="mt-2 border-primary-400/40"
                variant="destructive"
                onPress={logout}>
                <View className="flex flex-row items-center justify-center gap-2">
                  <CrossCircle width={16} height={16} color="#ffffff" />
                  <Text className="font-IBM-SemiBold text-base text-white">
                    {t('settings.deleteAccount')}
                  </Text>
                </View>
              </Button>
            </>
          )}

          <View className="pb-32"></View>
          <UpgradeBottomSheet ref={upgradeBottomSheetRef} />
        </ScrollView>
      </SafeAreaView>
    </>
  );
};

export default Settings;
