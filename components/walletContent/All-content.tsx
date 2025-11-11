import React from 'react';
import { View } from 'react-native';
import TransactionItem from './TransactionItem';

const AllContent = () => {
  return (
    <View>
      <TransactionItem type="Deposits" />
    </View>
  );
};

export default AllContent;
