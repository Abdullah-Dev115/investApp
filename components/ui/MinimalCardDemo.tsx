import {
  MinimalCard,
  MinimalCardDescription,
  MinimalCardImage,
  MinimalCardTitle,
} from '@/components/ui/minimal-card';
import { View } from 'react-native';

export function MinimalCardDemo() {
  const cards = [
    {
      title: 'Sick title',
      description:
        'How to design with gestures and motion that feel intuitive and natural.',
      src: 'https://pbs.twimg.com/media/GgMiuRpa4AAoW2y?format=jpg&name=medium',
    },
    // {
    //   title: 'Sick title',
    //   description:
    //     'How to design with gestures and motion that feel intuitive and natural.',
    //   src: 'https://pbs.twimg.com/media/GgHZJN0aoAA__92?format=jpg&name=medium',
    // },
    // {
    //   title: 'Sick title',
    //   description:
    //     'How to design with gestures and motion that feel intuitive and natural.',
    //   src: 'https://pbs.twimg.com/media/GgCPjsQacAAWvm3?format=jpg&name=medium',
    // },
  ];
  return (
    <View className=" max-w-xs">
      <View className="flex flex-col justify-center rounded-lg p-4">
        <View className="flex flex-wrap items-center justify-center ">
          {cards.map((card, index) => (
            <MinimalCard className="m-2 w-[350px] " key={index}>
              <MinimalCardImage
                className="h-[320px]"
                src={card.src}
                alt={card.title}
              />
              <MinimalCardTitle>{card.title}</MinimalCardTitle>
              <MinimalCardDescription>
                {card.description}
              </MinimalCardDescription>
            </MinimalCard>
          ))}
        </View>
      </View>
    </View>
  );
}
