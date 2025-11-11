import { Stack } from 'expo-router';
import React from 'react';

const UserWalletLayout = () => {
  return (
    <Stack>
      <Stack.Screen
        name="index"
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen name="topup/topup" options={{ headerShown: false }} />
      <Stack.Screen
        name="transactions/transactions"
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="transactions/[id]/transactionDetail"
        options={{ headerShown: false }}
      />
    </Stack>
  );
};

export default UserWalletLayout;
