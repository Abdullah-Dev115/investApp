import { Building, User } from '@/constants/icons';
import { useAuthStore } from '@/lib/authStore';
import { router } from 'expo-router';
import { TFunction } from 'i18next';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Alert, TouchableOpacity, View } from 'react-native';
import VersionTermsLicense from '../constants/VersionTermsLicense';
import InputWithLabel from '../InputWithLabel';
import { Button } from '../ui/rnr/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/rnr/tabs';
import { Text, TextClassContext } from '../ui/rnr/text';
import { AsIndividualContent } from './AsIndividualContent';

interface TabProps {
  t: TFunction;
  username: string;
  password: string;
  setUsername: (text: string) => void;
  setPassword: (text: string) => void;
  handleLogin: () => void;
  isLoading: boolean;
}

const AsCompany = ({
  t,
  username,
  password,
  setUsername,
  setPassword,
  handleLogin,
  isLoading,
}: TabProps) => {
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

export default function SignInTabs() {
  const { t } = useTranslation();
  const [value, setValue] = useState('individual');

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const { login, isLoading } = useAuthStore();

  const handleLogin = async () => {
    if (!username.trim() || !password.trim()) {
      Alert.alert('Error', 'Please fill in all the fields');
      return;
    }

    try {
      const success = await login(username, password, 'individual');

      if (success) {
        router.push('/(root)/(authenticated)/investment');
      } else {
        Alert.alert('Error', 'Invalid username or password');
      }
    } catch (error) {
      Alert.alert('Error', 'An error occurred');
    }
  };

  return (
    <Tabs
      value={value}
      onValueChange={setValue}
      className="mx-auto w-full flex-col gap-1.5 font-IBM-Medium">
      <TabsList className={`w-full flex-row rounded-full`}>
        <TabsTrigger
          value="individual"
          className={`flex w-1/2 flex-row  items-center justify-center gap-1 rounded-full py-2`}>
          <User width={16} height={16} color="black" />
          <Text className="font-IBM-Medium"> {t('auth.forIndividuals')}</Text>
        </TabsTrigger>
        <TabsTrigger
          value="company"
          className={`flex w-1/2 flex-row items-center justify-center gap-1 rounded-full py-2`}>
          <Building width={16} height={16} color="black" />
          <Text className="font-IBM-Medium"> {t('auth.forCompanies')}</Text>
        </TabsTrigger>
      </TabsList>
      <TabsContent value="company" className="h-full ">
        <AsCompany
          t={t}
          username={username}
          password={password}
          setUsername={setUsername}
          setPassword={setPassword}
          handleLogin={handleLogin}
          isLoading={isLoading}
        />
      </TabsContent>
      <TabsContent value="individual" className="h-full">
        <AsIndividualContent
          t={t}
          username={username}
          password={password}
          setUsername={setUsername}
          setPassword={setPassword}
          handleLogin={handleLogin}
          isLoading={isLoading}
        />
      </TabsContent>
    </Tabs>
  );
}
