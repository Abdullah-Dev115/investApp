import { useTranslation } from 'react-i18next';
import { Text, TouchableOpacity, View } from 'react-native';

const VersionTermsLicense = ({
  marginTop = 16,
  licenseNumber = 'VC45345',
  showTermsAndPrivacy = true,
}: {
  marginTop?: number;
  licenseNumber?: string;
  showTermsAndPrivacy?: boolean;
}) => {
  const { t } = useTranslation();

  return (
    <View className={`mt-${marginTop} items-center gap-0.5 text-center`}>
      <Text className="font-IBM-Regular text-xs">{t('auth.version')}</Text>

      {showTermsAndPrivacy && (
        <View className="flex-row gap-1">
          <TouchableOpacity>
            <Text className="font-IBM-Regular text-xs text-primary-500">
              {t('auth.termsOfService')}
            </Text>
          </TouchableOpacity>
          <Text className="font-IBM-Regular text-xs">&</Text>
          <TouchableOpacity>
            <Text className="font-IBM-Regular text-xs text-primary-500">
              {t('auth.privacyPolicy')}
            </Text>
          </TouchableOpacity>
        </View>
      )}

      <Text className="font-IBM-Regular text-xs">
        {t('auth.licenseNumber')} : {licenseNumber}
      </Text>
    </View>
  );
};

export default VersionTermsLicense;
