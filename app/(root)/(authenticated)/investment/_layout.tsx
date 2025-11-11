import { Stack } from 'expo-router';
import React from 'react';

const InvestmentLayout = () => {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen />
      <Stack.Screen name="fund-details" />
      <Stack.Screen name="invest" />
    </Stack>
  );
};

export default InvestmentLayout;
