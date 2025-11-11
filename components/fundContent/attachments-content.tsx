import { Document } from '@/constants/icons';
import { WIDGET_CONTAINER_SHADOW } from '@/lib/constants';
import { OpportunitiesData } from '@/lib/opportunitiesStore';
import { Asset } from 'expo-asset';
import * as FileSystem from 'expo-file-system';
import * as Sharing from 'expo-sharing';
import * as WebBrowser from 'expo-web-browser';
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Alert, Text, TouchableOpacity, View } from 'react-native';

interface AttachmentProps {
  title: string;
  pdfSource?: any;
  pdfUrl?: string;
}

const AttachmentCard = ({ title, pdfSource, pdfUrl }: AttachmentProps) => {
  const { t } = useTranslation();
  const [isLoading, setIsLoading] = useState(false);

  const handleShowPdf = async () => {
    setIsLoading(true);
    try {
      if (pdfUrl) {
        await WebBrowser.openBrowserAsync(pdfUrl);
      } else if (pdfSource) {
        const asset = Asset.fromModule(pdfSource);
        await asset.downloadAsync();

        if (asset.localUri) {
          const fileName = `${title.replace(/\s+/g, '-')}.pdf`;
          const fileUri = `${FileSystem.documentDirectory}${fileName}`;

          await FileSystem.copyAsync({
            from: asset.localUri,
            to: fileUri,
          });

          if (await Sharing.isAvailableAsync()) {
            await Sharing.shareAsync(fileUri, {
              mimeType: 'application/pdf',
              dialogTitle: title,
            });
          } else {
            Alert.alert('Error', 'Sharing is not available on this device');
          }
        } else {
          throw new Error('Asset not found');
        }
      }
    } catch (error) {
      console.log('PDF Error:', error);
      Alert.alert('Error', 'Failed to open PDF');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <View
      className={`flex w-full flex-row items-center justify-between gap-2 rounded-3xl border border-primary-200 bg-white px-4 py-3.5`}>
      <View className="flex flex-row items-center justify-center gap-2">
        <View className="rounded-2xl bg-primary-500 p-2.5">
          <Document width={22} height={22} color="white" />
        </View>

        <Text className="font-IBM-SemiBold text-base text-primary-700">
          {title}
        </Text>
      </View>
      <View className="flex flex-col">
        <TouchableOpacity onPress={handleShowPdf} disabled={isLoading}>
          <Text className="font-IBM-SemiBold text-sm text-primary-500">
            {isLoading
              ? t('common.loading')
              : t('investment.fundDetails.attachments.show')}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const AttachmentsContent = ({ fundData }: { fundData: OpportunitiesData }) => {
  return (
    <View style={WIDGET_CONTAINER_SHADOW} className={`flex flex-col gap-4 `}>
      {fundData.attachments.map((attachment, index) => (
        <AttachmentCard
          key={index}
          title={attachment.title}
          pdfSource={attachment.files as any}
        />
      ))}
    </View>
  );
};

export default AttachmentsContent;
