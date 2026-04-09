import { FlipCard } from "@/components/flip-card";
import { MySafeAreaView } from "@/components/my-safearea-view";
import { drizzle, useLiveQuery } from "drizzle-orm/expo-sqlite";
import { useSQLiteContext } from "expo-sqlite";
import { CheckCircleIcon, ChevronRightIcon } from "lucide-react-native";
import { useState } from "react";
import { useSharedValue } from "react-native-reanimated";
import { Button, Text, YStack } from "tamagui";
import { cards } from "../../db/schema";

export default function Practice() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlippedState, setIsFlippedState] = useState(false);
  const isFlipped = useSharedValue(0);

  const sqlite = useSQLiteContext();
  const db = drizzle(sqlite);
  const liveCards = useLiveQuery(
    db.select().from(cards).orderBy(cards.createdAt)
  );

  const currentCard = liveCards.data[currentIndex];

  const handleCheck = () => {
    isFlipped.value = 1;
    setIsFlippedState(true);
  };

  const handleNext = () => {
    if (currentIndex < liveCards.data.length - 1) {
      setCurrentIndex(currentIndex + 1);
      isFlipped.value = 0;
      setIsFlippedState(false);
    } else {
      // Restart from beginning
      setCurrentIndex(0);
      isFlipped.value = 0;
      setIsFlippedState(false);
    }
  };

  if (liveCards.data.length === 0) {
    return (
      <MySafeAreaView>
        <YStack
          style={{
            flex: 1,
            padding: 16,
            justifyContent: "center",
            alignItems: "center",
            gap: 16,
          }}
        >
          <Text
            style={{
              fontSize: 18,
              opacity: 0.5,
              textAlign: "center",
            }}
          >
            No cards to practice
          </Text>
          <Text
            style={{
              fontSize: 14,
              opacity: 0.4,
              textAlign: "center",
            }}
          >
            Add some cards first to start practicing
          </Text>
        </YStack>
      </MySafeAreaView>
    );
  }

  return (
    <MySafeAreaView>
      <YStack
        style={{
          flex: 1,
          padding: 16,
          gap: 24,
        }}
      >
        <YStack style={{ gap: 8 }}>
          <Text
            style={{ fontSize: 24, fontWeight: "bold", textAlign: "center" }}
          >
            Practice
          </Text>
          <Text
            style={{
              fontSize: 14,
              opacity: 0.6,
              textAlign: "center",
            }}
          >
            Card {currentIndex + 1} of {liveCards.data.length}
          </Text>
        </YStack>

        <YStack
          style={{
            flex: 1,
            justifyContent: "center",
            gap: 24,
          }}
        >
          <FlipCard card={currentCard} isFlipped={isFlipped} />

          <YStack style={{ gap: 12 }}>
            {!isFlippedState ? (
              <Button
                onPress={handleCheck}
                theme="accent"
                style={{
                  height: 56,
                  borderRadius: 12,
                }}
                icon={<CheckCircleIcon size={24} />}
              >
                <Text style={{ fontWeight: "600", fontSize: 16 }}>Check</Text>
              </Button>
            ) : (
              <Button
                onPress={handleNext}
                style={{
                  height: 56,
                  borderRadius: 12,
                }}
                icon={<ChevronRightIcon size={24} />}
              >
                <Text style={{ fontWeight: "600", fontSize: 16 }}>
                  {currentIndex < liveCards.data.length - 1
                    ? "Next Card"
                    : "Restart"}
                </Text>
              </Button>
            )}
          </YStack>
        </YStack>
      </YStack>
    </MySafeAreaView>
  );
}
