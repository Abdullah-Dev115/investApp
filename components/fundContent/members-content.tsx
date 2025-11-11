import { CircleUser } from '@/constants/icons';

import { WIDGET_CONTAINER_SHADOW } from '@/lib/constants';
import { OpportunitiesData } from '@/lib/opportunitiesStore';
import React from 'react';
import { Text, View } from 'react-native';

const MemberCard = ({ member }: any) => {
  return (
    <View
      style={{
        ...WIDGET_CONTAINER_SHADOW,
      }}
      className={`flex w-full flex-row items-center justify-between gap-2 rounded-3xl border border-primary-200 bg-white px-3 py-3.5`}>
      <View className={`flex flex-row items-center justify-end gap-2`}>
        <View className="rounded-full bg-primary-500 p-2.5">
          <CircleUser width={22} height={22} color="white" />
        </View>
        <View className="flex flex-col">
          <Text
            style={{ textAlign: 'left' }}
            className="font-IBM-SemiBold text-xl text-primary-700">
            {member.name}
          </Text>
          <Text
            style={{ textAlign: 'left' }}
            className="-mt-1 text-left font-IBM-Medium text-sm text-gray-400">
            {member.role}
          </Text>
        </View>
      </View>
    </View>
  );
};

const MembersContent = ({ fundData }: { fundData: OpportunitiesData }) => {
  return (
    <View className="flex flex-col gap-2">
      {fundData.members.map((member, index) => (
        <MemberCard key={index} member={member} />
      ))}
    </View>
  );
};

export default MembersContent;
