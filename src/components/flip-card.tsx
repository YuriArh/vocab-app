import { StyleSheet, View } from "react-native";
import type { SharedValue } from "react-native-reanimated";
import Animated, {
  interpolate,
  useAnimatedStyle,
  withTiming,
} from "react-native-reanimated";
import { Text, YStack } from "tamagui";
import { Card } from "../../db/schema";

interface FlipCardProps {
  card: Card;
  isFlipped: SharedValue<number>;
  duration?: number;
}

export function FlipCard({ card, isFlipped, duration = 500 }: FlipCardProps) {
  const regularCardAnimatedStyle = useAnimatedStyle(() => {
    const spinValue = interpolate(isFlipped.value, [0, 1], [0, 180]);
    const rotateValue = withTiming(`${spinValue}deg`, { duration });

    return {
      transform: [{ rotateY: rotateValue }],
    };
  });

  const flippedCardAnimatedStyle = useAnimatedStyle(() => {
    const spinValue = interpolate(isFlipped.value, [0, 1], [180, 360]);
    const rotateValue = withTiming(`${spinValue}deg`, { duration });

    return {
      transform: [{ rotateY: rotateValue }],
    };
  });

  return (
    <View style={styles.container}>
      <Animated.View style={[styles.cardBase, regularCardAnimatedStyle]}>
        <YStack
          style={{
            borderRadius: 16,
            padding: 24,
            borderWidth: 2,
            gap: 16,
            borderColor: "$borderColor",
            backgroundColor: "$background",
          }}
        >
          <YStack style={{ gap: 12, flex: 1 }}>
            <Text
              style={{
                fontSize: 28,
                fontWeight: "bold",
                textAlign: "center",
              }}
            >
              {card.text}
            </Text>

            {card.examples && card.examples.length > 0 && (
              <YStack style={{ gap: 8, marginTop: 16 }}>
                <Text
                  style={{
                    fontSize: 14,
                    fontWeight: "600",
                    opacity: 0.7,
                    textAlign: "center",
                  }}
                >
                  Context:
                </Text>
                <YStack style={{ gap: 6 }}>
                  {card.examples.map((example, index) => (
                    <Text
                      key={index}
                      style={{
                        fontSize: 16,
                        textAlign: "center",
                        fontStyle: "italic",
                        opacity: 0.8,
                      }}
                    >
                      &ldquo;{example}&rdquo;
                    </Text>
                  ))}
                </YStack>
              </YStack>
            )}
          </YStack>
        </YStack>
      </Animated.View>

      <Animated.View style={[styles.cardBase, flippedCardAnimatedStyle]}>
        <YStack
          style={{
            borderRadius: 16,
            padding: 24,
            borderWidth: 2,
            gap: 16,
            borderColor: "$green10",
            backgroundColor: "$green2",
          }}
        >
          <YStack style={{ gap: 12, flex: 1 }}>
            <Text
              style={{
                fontSize: 28,
                fontWeight: "bold",
                textAlign: "center",
              }}
            >
              {card.translations.join(", ")}
            </Text>

            {card.examples && card.examples.length > 0 && (
              <YStack style={{ gap: 8, marginTop: 16 }}>
                <Text
                  style={{
                    fontSize: 14,
                    fontWeight: "600",
                    opacity: 0.7,
                    textAlign: "center",
                  }}
                >
                  Context:
                </Text>
                <YStack style={{ gap: 6 }}>
                  {card.examples.map((example, index) => (
                    <Text
                      key={index}
                      style={{
                        fontSize: 16,
                        textAlign: "center",
                        fontStyle: "italic",
                        opacity: 0.8,
                      }}
                    >
                      &ldquo;{example}&rdquo;
                    </Text>
                  ))}
                </YStack>
              </YStack>
            )}
          </YStack>

          <YStack
            style={{
              gap: 12,
              paddingTop: 16,
              borderTopWidth: 1,
              borderTopColor: "$borderColor",
            }}
          >
            {card.examples_translations &&
              card.examples_translations.length > 0 && (
                <YStack style={{ gap: 6 }}>
                  <Text
                    style={{
                      fontSize: 14,
                      fontWeight: "600",
                      opacity: 0.7,
                      textAlign: "center",
                    }}
                  >
                    Context translation:
                  </Text>
                  {card.examples_translations.map((trans, index) => (
                    <Text
                      key={index}
                      style={{
                        fontSize: 14,
                        textAlign: "center",
                        fontStyle: "italic",
                        opacity: 0.7,
                      }}
                    >
                      &ldquo;{trans}&rdquo;
                    </Text>
                  ))}
                </YStack>
              )}
          </YStack>
        </YStack>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: "relative",
    minHeight: 300,
  },
  cardBase: {
    backfaceVisibility: "hidden",
    position: "absolute",
    width: "100%",
  },
});
