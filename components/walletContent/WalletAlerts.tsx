import { CheckCircle2Icon } from 'lucide-react-native';
import React from 'react';
import { useTranslation } from 'react-i18next';
import { View } from 'react-native';
import { Alert, AlertTitle } from '../ui/alert';

const ClipboardIcon = () => {
  return (
    <CheckCircle2Icon
      width={20}
      height={20}
      color="#0074D1"
      strokeWidth={2.5}
    />
  );
};

const CopyToClipboardAlert = () => {
  const { t } = useTranslation();
  return (
    <View className="w-full max-w-xl">
      <Alert
        icon={ClipboardIcon}
        className="rounded-2xl border border-green-500">
        <AlertTitle className="font-IBM-Medium">
          {t('alerts.copyToClipboard.title')}
        </AlertTitle>
      </Alert>
    </View>
  );
};

export default CopyToClipboardAlert;
