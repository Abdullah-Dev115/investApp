import { useTranslation } from 'react-i18next';
import { Text, View } from 'react-native';

interface EmptyStateProps {
  message?: string;
}

export const EmptyState = ({ message }: EmptyStateProps) => {
  const { t } = useTranslation();

  return (
    <View className="flex items-center justify-center py-8">
      <Text className="font-IBM-Regular text-gray-500">
        {message || t('userWallet.pagination.noTransactions')}
      </Text>
    </View>
  );
};
