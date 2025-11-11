import { EmptyState } from '@/components/ui/EmptyState';
import { PaginationControls } from '@/components/ui/PaginationControls';
import { usePagination } from '@/hooks/usePagination';
import { useWalletStore } from '@/lib/walletStore';

import { Skeleton } from 'moti/skeleton';
import { useMemo } from 'react';
import { View } from 'react-native';
import TransactionItem, { TransactionItemSmall } from './TransactionItem';

interface PaginatedTransactionContentProps {
  transactionType?: 'TopUp' | 'Investment' | 'Cashout';
  onPageChange?: () => void;
}

export const PaginatedTransactionContent = ({
  transactionType,
  onPageChange,
}: PaginatedTransactionContentProps) => {
  const { walletTransactions, isLoadingWalletTransactions } = useWalletStore();

  const filteredTransactions = useMemo(() => {
    return transactionType
      ? walletTransactions.filter(
          transaction => transaction.transactionType === transactionType,
        )
      : walletTransactions;
  }, [walletTransactions, transactionType]);

  const {
    currentPage,
    totalPages,
    currentItems,
    goToPage,
    totalItems,
    itemsPerPage,
  } = usePagination(filteredTransactions, 10);

  const handlePageChange = (page: number) => {
    goToPage(page);
    onPageChange?.();
  };

  if (isLoadingWalletTransactions) {
    return (
      <View className="flex flex-col gap-4 opacity-15">
        <Skeleton colorMode="dark" height={250} width="100%" radius={10} />
        <Skeleton colorMode="dark" height={250} width="100%" radius={10} />
      </View>
    );
  }

  if (filteredTransactions.length === 0) {
    return <EmptyState />;
  }

  return (
    <View className="flex flex-col">
      <View className="flex flex-col gap-4">
        {currentItems.map((transaction, index) => (
          <TransactionItem
            key={`${transaction.transactionId}-${index}`}
            transactionType={transaction.transactionType}
            transactionId={transaction.transactionId}
            transactionDate={transaction.transactionDate}
            transactionStatus={transaction.transactionStatus}
            transactionAmount={transaction.transactionAmount}
            transactionFee={transaction.transactionFee}
          />
        ))}
      </View>

      <PaginationControls
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={handlePageChange}
        totalItems={totalItems}
        itemsPerPage={itemsPerPage}
      />
    </View>
  );
};

export const LatestTwoTransactions = () => {
  const { walletTransactions, isLoadingWalletTransactions } = useWalletStore();

  if (isLoadingWalletTransactions) {
    return (
      <View className="flex flex-col gap-2.5 opacity-15">
        <Skeleton colorMode="dark" height={75} width="100%" radius={25} />
      </View>
    );
  }

  return (
    <View className="flex flex-col gap-4">
      <View className="flex flex-col gap-2.5">
        {walletTransactions.slice(0, 1).map((transaction, index) => (
          <TransactionItemSmall
            key={`${transaction.transactionId}-${index}`}
            transactionType={transaction.transactionType}
            transactionId={transaction.transactionId}
            transactionDate={transaction.transactionDate}
            transactionStatus={transaction.transactionStatus}
            transactionFee={transaction.transactionFee}
            transactionAmount={transaction.transactionAmount}
          />
        ))}
      </View>
    </View>
  );
};
