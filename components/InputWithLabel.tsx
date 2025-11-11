import { useLanguage } from '@/lib/useLanguageContext';
import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import { Input } from './ui/rnr/Input';

export default function InputWithLabel({
  label,
  placeholder,
  value,
  onChangeText,
  isPassword,
}: {
  label: string;
  placeholder: string;
  value: string;
  onChangeText: (text: string) => void;
  isPassword?: boolean;
}) {
  const [showPassword, setShowPassword] = useState(false);
  const { isRTL } = useLanguage();

  return (
    <View className="gap-2">
      <Text
        style={{
          textAlign: 'left',
        }}
        className="font-IBM-Regular text-base">
        {label}
      </Text>
      <View className="relative">
        <Input
          className="w-full rounded-xl font-IBM-Regular"
          placeholder={placeholder}
          value={value}
          onChangeText={onChangeText}
          secureTextEntry={isPassword && !showPassword}
        />
        {isPassword && (
          <TouchableOpacity
            onPress={() => setShowPassword(!showPassword)}
            className={`absolute ${
              isRTL ? 'left-3' : 'right-3'
            } top-1/2 -translate-y-1/2`}
            style={{
              position: 'absolute',
              right: 12,
              top: '50%',
              transform: [{ translateY: -12 }],
            }}>
            <Ionicons
              name={showPassword ? 'eye-off' : 'eye'}
              size={20}
              color="#666"
            />
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
}
