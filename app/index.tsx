import { MySafeAreaView } from "@/components/my-safearea-view";
import { useState } from "react";
import { Button, Input, ScrollView, Text, XStack, YStack } from "tamagui";

type CardStatus = "idle" | "generating" | "ready" | "error";

type Card = {
  id: string;
  text: string;
  status: CardStatus;
  translation?: string;
  examples?: string[];
};

export default function Index() {
  const [word, setWord] = useState("");
  const [cards, setCards] = useState<Card[]>([]);

  const handleCreateCard = () => {
    const trimmedWord = word.trim();
    if (!trimmedWord) return;

    const newCard: Card = {
      id: Date.now().toString(),
      text: trimmedWord,
      status: "generating",
    };

    setCards((prev) => [newCard, ...prev]);
    setWord("");

    const delay = 1500 + Math.random() * 500;

    setTimeout(() => {
      setCards((prev) =>
        prev.map((card) =>
          card.id === newCard.id
            ? {
                ...card,
                status: "ready",
                translation: `Translation of "${trimmedWord}"`,
                examples: [
                  `This is an example sentence using "${trimmedWord}".`,
                  `Another example with the word "${trimmedWord}" in context.`,
                ],
              }
            : card
        )
      );
    }, delay);
  };

  const renderCard = (card: Card) => {
    return (
      <YStack
        key={card.id}
        style={{
          backgroundColor: "$background",
          borderRadius: 12,
          padding: 16,
          borderWidth: 1,
          borderColor: "$borderColor",
          gap: 12,
        }}
      >
        <Text style={{ fontSize: 18, fontWeight: "600" }}>{card.text}</Text>

        {card.status === "generating" && (
          <Text style={{ fontSize: 14, color: "$color", opacity: 0.7 }}>
            Generating context...
          </Text>
        )}

        {card.status === "ready" && (
          <YStack style={{ gap: 12 }}>
            {card.translation && (
              <YStack style={{ gap: 4 }}>
                <Text style={{ fontSize: 14, fontWeight: "600", opacity: 0.8 }}>
                  Translation:
                </Text>
                <Text style={{ fontSize: 16, color: "$color" }}>
                  {card.translation}
                </Text>
              </YStack>
            )}

            {card.examples && card.examples.length > 0 && (
              <YStack style={{ gap: 8 }}>
                <Text style={{ fontSize: 14, fontWeight: "600", opacity: 0.8 }}>
                  Examples:
                </Text>
                <YStack style={{ gap: 6, paddingLeft: 8 }}>
                  {card.examples.map((example, index) => (
                    <XStack key={index} style={{ gap: 8 }}>
                      <Text style={{ fontSize: 14, color: "$color" }}>•</Text>
                      <Text style={{ fontSize: 14, color: "$color", flex: 1 }}>
                        {example}
                      </Text>
                    </XStack>
                  ))}
                </YStack>
              </YStack>
            )}
          </YStack>
        )}

        {card.status === "error" && (
          <Text style={{ fontSize: 14, color: "$red10" }}>
            Error generating context. Please try again.
          </Text>
        )}
      </YStack>
    );
  };

  return (
    <MySafeAreaView>
      <YStack
        style={{
          flex: 1,
          padding: 16,
          gap: 24,
        }}
      >
        <YStack style={{ gap: 16 }}>
          <Text
            style={{ fontSize: 24, fontWeight: "bold", textAlign: "center" }}
          >
            Add new word
          </Text>

          <YStack style={{ gap: 8 }}>
            <Input
              value={word}
              onChangeText={setWord}
              placeholder="Enter a word or phrase"
              style={{
                height: 48,
                borderRadius: 12,
                borderWidth: 1,
                backgroundColor: "$background",
                borderColor: "$borderColor",
                paddingHorizontal: 12,
              }}
              focusStyle={{
                borderColor: "$colorFocus",
              }}
            />
            <Text
              style={{
                fontSize: 14,
                color: "$color",
                opacity: 0.6,
                paddingHorizontal: 8,
              }}
            >
              You can add a word or a short phrase
            </Text>
          </YStack>

          <Button
            onPress={handleCreateCard}
            disabled={!word.trim()}
            style={{
              height: 48,
              borderRadius: 12,
              backgroundColor: "$color",
              opacity: !word.trim() ? 0.5 : 1,
            }}
            disabledStyle={{
              opacity: 0.5,
            }}
          >
            <Text style={{ color: "$background", fontWeight: "600" }}>
              Create card
            </Text>
          </Button>
        </YStack>
        <ScrollView>
          <YStack style={{ gap: 12, flex: 1 }}>
            {cards.length > 0 && <>{cards.map(renderCard)}</>}
          </YStack>
        </ScrollView>
      </YStack>
    </MySafeAreaView>
  );
}
