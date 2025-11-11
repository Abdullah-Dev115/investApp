import { router } from 'expo-router';
import { useState } from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import { AuthTabProps } from '../../types/authTypes';
import InputWithLabel from '../InputWithLabel';
import VersionTermsLicense from '../constants/VersionTermsLicense';
import { Button } from '../ui/rnr/button';
import { TextClassContext } from '../ui/rnr/text';

export const AsCompanyContent = ({
  t,
  username,
  password,
  setUsername,
  setPassword,
  handleLogin,
  isLoading,
}: AuthTabProps) => {
  const [companyUsername, setCompanyUsername] = useState('');
  const [companyPassword, setCompanyPassword] = useState('');

  return (
    <View className="mt-5 h-full flex-1 gap-6 px-2">
      <InputWithLabel
        label={t('common.username')}
        placeholder={t('auth.usernamePlaceholder')}
        value={companyUsername}
        onChangeText={setCompanyUsername}
        isPassword={false}
      />

      <InputWithLabel
        label={t('common.password')}
        placeholder={t('auth.passwordPlaceholder')}
        value={companyPassword}
        onChangeText={setCompanyPassword}
        isPassword={true}
      />

      <View className="flex-1 gap-4 ">
        <Button className="mt-4" variant="investAppDefault">
          <Text className="font-IBM-SemiBold text-base text-white">
            {t('auth.signIn')}
          </Text>
        </Button>

        <TouchableOpacity className="items-center justify-center">
          <Text className="font-IBM-Medium text-base text-black">
            {t('auth.forgotPassword')}
          </Text>
        </TouchableOpacity>

        <View className="h-px w-full bg-gray-950" />

        <Text className="text-center font-IBM-Regular">
          {t('auth.dontHaveAccount')}
        </Text>

        <View className="flex flex-row items-center justify-center gap-2">
          <Button
            onPress={() => router.push('/register-company')}
            className="flex-grow"
            variant="investAppDefault">
            <TextClassContext.Provider value="text-center text-balance text-black font-IBM-SemiBold text-sm">
              <Text className="text-white">{t('auth.registerAsCompany')}</Text>
            </TextClassContext.Provider>
          </Button>

          <Text className="font-IBM-Medium">{t('auth.or')}</Text>

          <Button className="flex-grow" variant="investAppSecondary">
            <TextClassContext.Provider value="text-center text-balance text-black font-IBM-SemiBold text-sm">
              <Text className="text-black">{t('auth.loginAsGuest')}</Text>
            </TextClassContext.Provider>
          </Button>
        </View>

        <VersionTermsLicense marginTop={4} />
      </View>
    </View>
  );
};
