import AuthHeader from '@/components/constants/AuthHeader';
import VersionTermsLicense from '@/components/constants/VersionTermsLicense';
import InputWithLabel from '@/components/InputWithLabel';
import { Button } from '@/components/ui/rnr/button';
import { Checkbox } from '@/components/ui/rnr/checkbox';
import { useAuthStore } from '@/lib/authStore';
import { useLanguage } from '@/lib/useLanguageContext';
import { RegisterFormData } from '@/types/authTypes';
import { router } from 'expo-router';
import React, { useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
  Alert,
  Dimensions,
  NativeScrollEvent,
  NativeSyntheticEvent,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const RegisterAsIndividual = () => {
  const { language, isRTL } = useLanguage();
  const { t } = useTranslation();
  const [currentStep, setCurrentStep] = useState(0);

  const { register, isLoading } = useAuthStore();
  const [checked, setChecked] = useState(false);
  const [formData, setFormData] = useState<RegisterFormData>({
    email: '',
    username: '',
    password: '',
    firstName: '',
    lastName: '',
  });
  const [errors, setErrors] = useState<Partial<RegisterFormData>>({});

  const scrollViewRef = useRef<ScrollView>(null);
  const screenWidth = Dimensions.get('window').width;

  const validateStep1 = (): boolean => {
    const newErrors: Partial<RegisterFormData> = {};

    if (!formData.email.trim()) {
      newErrors.email = t('auth.validation.emailRequired');
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = t('auth.validation.email');
    }

    if (!formData.username.trim()) {
      newErrors.username = t('auth.validation.usernameRequired');
    } else if (formData.username.length < 3) {
      newErrors.username = t('auth.validation.username');
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const isStep1Valid = (): boolean => {
    return (
      formData.email.trim() !== '' &&
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email) &&
      formData.username.trim() !== '' &&
      formData.username.length >= 3
    );
  };

  const validateStep2 = (): boolean => {
    const newErrors: Partial<RegisterFormData> = {};

    if (!formData.firstName.trim()) {
      newErrors.firstName = t('auth.validation.firstNameRequired');
    }

    if (!formData.lastName.trim()) {
      newErrors.lastName = t('auth.validation.lastNameRequired');
    }

    if (!formData.password.trim()) {
      newErrors.password = t('auth.validation.passwordRequired');
    } else if (formData.password.length < 6) {
      newErrors.password = t('auth.validation.password');
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validateStep1()) {
      setCurrentStep(1);

      scrollViewRef.current?.scrollTo({
        x: screenWidth - 40,
        animated: true,
      });
    }
  };

  const handleScroll = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    const scrollX = event.nativeEvent.contentOffset.x;
    const stepWidth = screenWidth - 40;
    const step = Math.round(scrollX / stepWidth);

    if (step !== currentStep) {
      if (step === 1 && !isStep1Valid()) {
        scrollViewRef.current?.scrollTo({
          x: 0,
          animated: true,
        });
        return;
      }

      setCurrentStep(step);
      setErrors({});
    }
  };

  const handleSubmit = async () => {
    if (!validateStep2()) {
      return;
    }

    try {
      const success = await register(
        formData.email,
        formData.username,
        formData.password,
        formData.firstName,
        formData.lastName,
      );

      if (success) {
        Alert.alert('Success', 'Registration completed successfully!', [
          { text: 'OK', onPress: () => router.push('/(auth)/sign-in') },
        ]);
      } else {
        Alert.alert('Error', 'Registration failed. Please try again.');
      }
    } catch (error) {
      console.error('Registration error:', error);
      Alert.alert('Error', 'Registration failed. Please try again.');
    }
  };

  return (
    <SafeAreaView className="relative flex-1 bg-ios-gray-200 px-5 pt-4">
      <AuthHeader />

      <View className="flex-1 flex-col rounded-3xl bg-white px-2">
        <View
          className={`mt-12 flex ${
            language === 'en' ? 'flex-row' : 'flex-row-reverse'
          } items-center justify-center gap-1`}>
          {Array.from({ length: 2 }).map((_, idx) => (
            <View
              key={idx}
              className={`${
                idx === currentStep
                  ? 'w-6 bg-primary-500'
                  : 'w-3 bg-primary-300'
              } h-2 rounded-full`}
            />
          ))}
        </View>

        <View className="mt-12 items-center">
          <View className="flex flex-col items-center text-balance text-black">
            <Text className="text-center font-IBM-SemiBold text-2xl">
              {t('auth.register')}
              <Text className="font-IBM-Regular text-base">
                {'\n'}
                {t('auth.registerDescription')}
              </Text>
            </Text>
          </View>
        </View>

        <View>
          <ScrollView
            ref={scrollViewRef}
            horizontal
            pagingEnabled
            showsHorizontalScrollIndicator={false}
            onMomentumScrollEnd={handleScroll}
            scrollEnabled={true}
            className="mt-5">
            <View
              style={{ width: screenWidth - (isRTL ? 40 : 40) }}
              className="gap-6 px-4">
              <InputWithLabel
                label={t('common.email')}
                placeholder={t('auth.emailPlaceholder')}
                value={formData.email}
                onChangeText={text =>
                  setFormData(prev => ({ ...prev, email: text }))
                }
              />
              {errors.email && (
                <Text
                  style={{
                    textAlign: 'left',
                  }}
                  className="-mt-6 h-6 font-IBM-Regular text-sm text-red-500">
                  {errors.email}
                </Text>
              )}

              <InputWithLabel
                label={t('common.username')}
                placeholder={t('auth.usernamePlaceholder')}
                value={formData.username}
                onChangeText={text =>
                  setFormData(prev => ({ ...prev, username: text }))
                }
              />
              {errors.username && (
                <Text
                  style={{
                    textAlign: 'left',
                  }}
                  className="-mt-6 h-6 font-IBM-Regular text-sm text-red-500">
                  {errors.username}
                </Text>
              )}
            </View>

            <View
              style={{ width: screenWidth - (isRTL ? 40 : 40) }}
              className="gap-4 px-4">
              <InputWithLabel
                label={t('auth.firstName')}
                placeholder={t('auth.firstNamePlaceholder')}
                value={formData.firstName}
                onChangeText={text =>
                  setFormData(prev => ({ ...prev, firstName: text }))
                }
              />
              {errors.firstName && (
                <Text
                  style={{
                    textAlign: 'left',
                  }}
                  className="-mt-3 h-5 font-IBM-Regular text-sm text-red-500">
                  {errors.firstName}
                </Text>
              )}

              <InputWithLabel
                label={t('auth.lastName')}
                placeholder={t('auth.lastNamePlaceholder')}
                value={formData.lastName}
                onChangeText={text =>
                  setFormData(prev => ({ ...prev, lastName: text }))
                }
              />
              {errors.lastName && (
                <Text
                  style={{
                    textAlign: 'left',
                  }}
                  className="-mt-3 h-5 font-IBM-Regular text-sm text-red-500">
                  {errors.lastName}
                </Text>
              )}

              <InputWithLabel
                label={t('common.password')}
                placeholder={t('auth.passwordPlaceholder')}
                value={formData.password}
                onChangeText={text =>
                  setFormData(prev => ({ ...prev, password: text }))
                }
                isPassword={true}
              />
              {errors.password && (
                <Text
                  style={{
                    textAlign: 'left',
                  }}
                  className="-mt-3 h-5 font-IBM-Regular text-sm text-red-500">
                  {errors.password}
                </Text>
              )}
            </View>
          </ScrollView>

          <View className="mt-8 items-center gap-4 px-4">
            <TouchableOpacity
              onPress={() => {
                setChecked(!checked);
              }}
              className=" flex flex-row items-center gap-1.5">
              <Checkbox checked={checked} onCheckedChange={setChecked} />
              <View className="flex flex-row gap-0.5">
                <Text className="font-IBM-Regular text-sm text-black">
                  {t('auth.iAgreeTo')}
                </Text>

                <TouchableOpacity>
                  <Text className="font-IBM-Regular text-sm text-primary-500">
                    {t('auth.termsAndConditions')}
                  </Text>
                </TouchableOpacity>
              </View>
            </TouchableOpacity>

            {currentStep === 0 ? (
              <TouchableOpacity
                onPress={handleNext}
                className="w-full rounded-2xl bg-primary-500 py-2.5">
                <Text className="text-center font-IBM-SemiBold text-lg text-white">
                  {t('auth.next')}
                </Text>
              </TouchableOpacity>
            ) : (
              <Button
                onPress={handleSubmit}
                disabled={isLoading || !checked}
                className="w-full rounded-2xl bg-primary-500 py-2.5">
                <Text className="text-center font-IBM-SemiBold text-lg text-white">
                  {t('auth.createAccount')}
                </Text>
              </Button>
            )}

            <View className="flex flex-row items-center gap-1">
              <Text className="font-IBM-Regular text-sm text-black">
                {t('auth.alreadyHaveAccount')}
              </Text>
              <TouchableOpacity onPress={() => router.push('/(auth)/sign-in')}>
                <Text className="font-IBM-Medium text-sm text-primary-500">
                  {t('auth.login')}
                </Text>
              </TouchableOpacity>
            </View>
          </View>

          <View className="mt-20">
            <VersionTermsLicense />
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
};

export default RegisterAsIndividual;
