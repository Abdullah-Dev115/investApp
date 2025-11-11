// created by AI
import { useTranslation } from 'react-i18next';
import { Text, TouchableOpacity, View } from 'react-native';

interface PaginationControlsProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  totalItems: number;
  itemsPerPage: number;
}

export const PaginationControls = ({
  currentPage,
  totalPages,
  onPageChange,
  totalItems,
  itemsPerPage,
}: PaginationControlsProps) => {
  const { t } = useTranslation();

  const startItem = (currentPage - 1) * itemsPerPage + 1;
  const endItem = Math.min(currentPage * itemsPerPage, totalItems);

  if (totalPages <= 1) return null;

  return (
    <View className="mt-6 flex flex-col items-center gap-3">
      <Text className="font-IBM-Regular text-sm text-gray-600">
        {t('userWallet.pagination.showing')} {startItem}{' '}
        {t('userWallet.pagination.to')} {endItem}{' '}
        {t('userWallet.pagination.of')} {totalItems}{' '}
        {t('userWallet.pagination.results')}
      </Text>

      <View className="flex flex-row items-center gap-2">
        <TouchableOpacity
          onPress={() => onPageChange(currentPage - 1)}
          disabled={currentPage === 1}
          className={`rounded-xl px-4 py-2 ${
            currentPage === 1 ? 'bg-gray-200 opacity-50' : 'bg-primary-500'
          }`}>
          <Text
            className={`font-IBM-Medium text-sm ${
              currentPage === 1 ? 'text-gray-400' : 'text-white'
            }`}>
            {t('userWallet.pagination.previous')}
          </Text>
        </TouchableOpacity>

        <View className="flex flex-row items-center gap-1">
          {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
            let pageNumber;
            if (totalPages <= 5) {
              pageNumber = i + 1;
            } else if (currentPage <= 3) {
              pageNumber = i + 1;
            } else if (currentPage >= totalPages - 2) {
              pageNumber = totalPages - 4 + i;
            } else {
              pageNumber = currentPage - 2 + i;
            }

            const isCurrentPage = pageNumber === currentPage;

            return (
              <TouchableOpacity
                key={pageNumber}
                onPress={() => onPageChange(pageNumber)}
                className={`flex h-10 w-10 items-center justify-center rounded-xl ${
                  isCurrentPage ? 'bg-primary-500' : 'bg-gray-200'
                }`}>
                <Text
                  className={`font-IBM-Medium text-sm ${
                    isCurrentPage ? 'text-white' : 'text-gray-700'
                  }`}>
                  {pageNumber}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>

        <TouchableOpacity
          onPress={() => onPageChange(currentPage + 1)}
          disabled={currentPage === totalPages}
          className={`rounded-xl px-4 py-2 ${
            currentPage === totalPages
              ? 'bg-gray-200 opacity-50'
              : 'bg-primary-500'
          }`}>
          <Text
            className={`font-IBM-Medium text-sm ${
              currentPage === totalPages ? 'text-gray-400' : 'text-white'
            }`}>
            {t('userWallet.pagination.next')}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};
