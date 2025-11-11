import { Button } from '@/components/ui/rnr/button';
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/rnr/dialog';
import { router } from 'expo-router';
import LottieView from 'lottie-react-native';
import React, { useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { Text, View } from 'react-native';

export const SuccessfullInvestmentDialog = ({
  open,
  setOpen,
}: {
  open: boolean;
  setOpen: (open: boolean) => void;
}) => {
  const animation = useRef<LottieView>(null);
  const { t } = useTranslation();
  const handleOpenPress = (open: boolean) => {
    if (open) {
      setOpen(true);
    } else {
      setOpen(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenPress}>
      <DialogContent className="min-w-[325px]">
        <DialogHeader>
          <View className="items-center justify-center ">
            <LottieView
              ref={animation}
              autoPlay
              loop={false}
              style={{ width: 100, height: 100 }}
              source={require('@/assets/Success.json')}
            />
          </View>
          <DialogTitle className="text-center font-IBM-SemiBold text-2xl text-black">
            {t('dialogs.successfullInvestment.title')}
          </DialogTitle>
          <DialogDescription className="text-center font-IBM-Regular text-sm text-black">
            {t('dialogs.successfullInvestment.description')}
          </DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <DialogClose asChild>
            <Button
              onPress={() => router.push('/(root)/(authenticated)/investment')}
              variant="investAppDefault"
              className="w-full">
              <Text className="font-IBM-SemiBold text-base text-white">
                {t('common.ok')}
              </Text>
            </Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export const FailedInvestmentDialog = ({
  open,
  setOpen,
}: {
  open: boolean;
  setOpen: (open: boolean) => void;
}) => {
  const animation = useRef<LottieView>(null);
  const { t } = useTranslation();

  const handleOpenPress = (open: boolean) => {
    if (open) {
      setOpen(true);
    } else {
      setOpen(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenPress}>
      <DialogContent className="min-w-[325px]">
        <DialogHeader>
          <View className="items-center justify-center ">
            <LottieView
              ref={animation}
              autoPlay
              loop={false}
              style={{ width: 100, height: 100 }}
              source={require('@/assets/Failed.json')}
            />
          </View>
          <DialogTitle className="text-center font-IBM-SemiBold text-2xl text-black">
            {t('dialogs.failedInvestment.title')}
          </DialogTitle>
          <DialogDescription className="text-center font-IBM-Regular text-sm text-black">
            {t('dialogs.failedInvestment.description')}
          </DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <DialogClose asChild>
            <Button
              onPress={() => router.push('/(root)/(authenticated)/investment')}
              variant="investAppDefault"
              className="w-full">
              <Text className="font-IBM-SemiBold text-base text-white">
                {t('common.ok')}
              </Text>
            </Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export const ConfirmInvestmentDialog = ({
  open,
  setOpen,
}: {
  open: boolean;
  setOpen: (open: boolean) => void;
}) => {
  const animation = useRef<LottieView>(null);
  const { t } = useTranslation();

  const handleOpenPress = (open: boolean) => {
    if (open) {
      setOpen(true);
    } else {
      setOpen(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenPress}>
      <DialogContent className="min-w-[325px]">
        <DialogHeader>
          <View className="items-center justify-center py-2">
            <LottieView
              ref={animation}
              autoPlay
              loop={false}
              style={{ width: 70, height: 70 }}
              source={require('@/assets/Exclamation.json')}
            />
          </View>
          <DialogTitle className="text-center font-IBM-SemiBold text-2xl text-black">
            {t('dialogs.confirmInvestment.title')}
          </DialogTitle>
          <DialogDescription className="text-center font-IBM-Regular text-sm text-black">
            {t('dialogs.confirmInvestment.description')}
          </DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <DialogClose asChild>
            <View className="flex flex-row justify-center gap-2">
              <Button
                onPress={() => setOpen(false)}
                variant="outline"
                className="w-2/5">
                <Text className="font-IBM-SemiBold text-base text-black">
                  {t('common.cancel')}
                </Text>
              </Button>
              <Button
                onPress={() =>
                  router.push('/(root)/(authenticated)/investment')
                }
                variant="investAppDefault"
                className="w-2/5">
                <Text className="font-IBM-SemiBold text-base text-white">
                  {t('common.confirm')}
                </Text>
              </Button>
            </View>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
