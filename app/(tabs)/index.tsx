import { MySafeAreaView } from "@/components/my-safearea-view";
import { eq } from "drizzle-orm";
import { drizzle, useLiveQuery } from "drizzle-orm/expo-sqlite";
import { useSQLiteContext } from "expo-sqlite";
import { TrashIcon } from "lucide-react-native";
import { Button, ScrollView, Text, XStack, YStack } from "tamagui";
import { Card, cards } from "../../db/schema";

export default function CardsList() {
  const sqlite = useSQLiteContext();
  const db = drizzle(sqlite);
  const liveCards = useLiveQuery(
    db.select().from(cards).orderBy(cards.createdAt)
  );

  const handleDeleteCard = async (card: Card) => {
    await db.delete(cards).where(eq(cards.id, card.id));
  };

  const renderCard = (card: Card) => {
    return (
      <YStack
        key={card.id}
        style={{
          borderRadius: 12,
          paddingHorizontal: 16,
          borderWidth: 1,
          gap: 12,
          borderColor: "$borderColor",
        }}
      >
        <XStack
          style={{
            gap: 8,
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <Text style={{ fontSize: 18, fontWeight: "600" }}>{card.text}</Text>
          <Button onPress={() => handleDeleteCard(card)}>
            <Text style={{ fontSize: 14 }}>
              <TrashIcon />
            </Text>
          </Button>
        </XStack>
        <YStack style={{ gap: 12 }}>
          {card.translations && card.translations.length > 0 && (
            <YStack style={{ gap: 4 }}>
              <Text style={{ fontSize: 14, fontWeight: "600", opacity: 0.8 }}>
                Translation:
              </Text>
              {card.translations.map((t, index) => (
                <Text key={index} style={{ fontSize: 16 }}>
                  {t}
                </Text>
              ))}
            </YStack>
          )}

          {card.examples && card.examples.length > 0 && (
            <YStack style={{ gap: 8 }}>
              <Text style={{ fontSize: 14, fontWeight: "600", opacity: 0.8 }}>
                Context:
              </Text>
              <YStack style={{ gap: 6, paddingLeft: 8 }}>
                {card.examples.map((example, index) => (
                  <YStack key={index} style={{ gap: 4 }}>
                    <XStack style={{ gap: 8 }}>
                      <Text style={{ fontSize: 14 }}>•</Text>
                      <Text style={{ fontSize: 14, flex: 1 }}>{example}</Text>
                    </XStack>
                    {card.examples_translations &&
                      card.examples_translations[index] && (
                        <Text
                          style={{
                            fontSize: 13,
                            opacity: 0.6,
                            paddingLeft: 20,
                            fontStyle: "italic",
                          }}
                        >
                          {card.examples_translations[index]}
                        </Text>
                      )}
                  </YStack>
                ))}
              </YStack>
            </YStack>
          )}
        </YStack>
      </YStack>
    );
  };

  return (
    <MySafeAreaView>
      <YStack
        style={{
          flex: 1,
          padding: 16,
          gap: 16,
        }}
      >
        <Text style={{ fontSize: 24, fontWeight: "bold", textAlign: "center" }}>
          My Vocabulary
        </Text>

        <ScrollView>
          <YStack style={{ gap: 12, paddingBottom: 20 }}>
            {liveCards.data.length === 0 ? (
              <YStack
                style={{
                  padding: 32,
                  alignItems: "center",
                  gap: 8,
                }}
              >
                <Text
                  style={{
                    fontSize: 16,
                    opacity: 0.5,
                    textAlign: "center",
                  }}
                >
                  No cards yet
                </Text>
                <Text
                  style={{
                    fontSize: 14,
                    opacity: 0.4,
                    textAlign: "center",
                  }}
                >
                  Add your first word in the "Add Card" tab
                </Text>
              </YStack>
            ) : (
              liveCards.data.map(renderCard)
            )}
          </YStack>
        </ScrollView>
      </YStack>
    </MySafeAreaView>
  );
}
