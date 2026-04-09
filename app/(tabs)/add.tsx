import { MySafeAreaView } from "@/components/my-safearea-view";
import { drizzle } from "drizzle-orm/expo-sqlite";
import { useSQLiteContext } from "expo-sqlite";
import { SparklesIcon } from "lucide-react-native";
import { useState } from "react";
import { Button, Input, ScrollView, Separator, Text, YStack } from "tamagui";
import { cards } from "../../db/schema";

export default function AddCard() {
  const [word, setWord] = useState("");
  const [translation, setTranslation] = useState("");
  const [context, setContext] = useState("");
  const [contextTranslation, setContextTranslation] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);

  const sqlite = useSQLiteContext();
  const db = drizzle(sqlite);

  const handleGenerateWithAI = async () => {
    const trimmedWord = word.trim();
    if (!trimmedWord) return;

    setIsGenerating(true);

    try {
      const response = await fetch("http://127.0.0.1:8080/explain", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ term: trimmedWord }),
      });

      if (!response.ok) {
        throw new Error(`Request failed: ${response.status}`);
      }

      const data: {
        term: string;
        meanings: {
          partOfSpeech: string;
          translation: string;
          explanationRu: string;
          examples: { en: string; ru: string }[];
        }[];
      } = await response.json();

      const translations = data.meanings
        .map((m) => m.translation.trim())
        .filter(Boolean);
      const examplesEn = data.meanings
        .flatMap((m) => m.examples.map((ex) => ex.en.trim()))
        .filter(Boolean);
      const examplesRu = data.meanings
        .flatMap((m) => m.examples.map((ex) => ex.ru.trim()))
        .filter(Boolean);

      setTranslation(translations.join(", "));
      setContext(examplesEn[0] ?? "");
      setContextTranslation(examplesRu[0] ?? "");
    } catch (error) {
      console.error("Error generating with AI:", error);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleCreateCard = async () => {
    const trimmedWord = word.trim();
    if (!trimmedWord) return;

    const translationsArray = translation.trim()
      ? translation.split(",").map((t) => t.trim())
      : [];
    const examplesArray = context.trim() ? [context.trim()] : [];
    const examplesTranslationsArray = contextTranslation.trim()
      ? [contextTranslation.trim()]
      : [];

    try {
      await db.insert(cards).values({
        text: trimmedWord,
        translations: translationsArray,
        examples: examplesArray,
        examples_translations: examplesTranslationsArray,
        createdAt: new Date(),
      });

      // Clear form
      setWord("");
      setTranslation("");
      setContext("");
      setContextTranslation("");
    } catch (error) {
      console.error("Error creating card:", error);
    }
  };

  return (
    <MySafeAreaView>
      <ScrollView>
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

            <YStack style={{ gap: 12 }}>
              <YStack style={{ gap: 8 }}>
                <Text
                  style={{
                    fontSize: 14,
                    fontWeight: "600",
                    paddingHorizontal: 8,
                  }}
                >
                  Word or phrase
                </Text>
                <Input
                  value={word}
                  onChangeText={setWord}
                  placeholder="Enter a word or phrase"
                  style={{
                    height: 48,
                    borderRadius: 12,
                    borderWidth: 1,
                    paddingHorizontal: 12,
                  }}
                  focusStyle={{
                    borderColor: "$colorFocus",
                  }}
                />
              </YStack>

              <Separator />

              <YStack style={{ gap: 8 }}>
                <Text
                  style={{
                    fontSize: 14,
                    fontWeight: "600",
                    paddingHorizontal: 8,
                  }}
                >
                  Translation
                </Text>
                <Input
                  value={translation}
                  onChangeText={setTranslation}
                  placeholder="Enter translation"
                  style={{
                    height: 48,
                    borderRadius: 12,
                    borderWidth: 1,
                    paddingHorizontal: 12,
                  }}
                  focusStyle={{
                    borderColor: "$colorFocus",
                  }}
                />
                <Text
                  style={{
                    fontSize: 12,
                    opacity: 0.5,
                    paddingHorizontal: 8,
                  }}
                >
                  Separate multiple translations with commas
                </Text>
              </YStack>

              <YStack style={{ gap: 8 }}>
                <Text
                  style={{
                    fontSize: 14,
                    fontWeight: "600",
                    paddingHorizontal: 8,
                  }}
                >
                  Context for memorization
                </Text>
                <Input
                  value={context}
                  onChangeText={setContext}
                  placeholder="Enter context example"
                  multiline
                  numberOfLines={3}
                  style={{
                    minHeight: 80,
                    borderRadius: 12,
                    borderWidth: 1,
                    paddingHorizontal: 12,
                    paddingVertical: 12,
                    textAlignVertical: "top",
                  }}
                  focusStyle={{
                    borderColor: "$colorFocus",
                  }}
                />
                <Text
                  style={{
                    fontSize: 12,
                    opacity: 0.5,
                    paddingHorizontal: 8,
                  }}
                >
                  Add a sentence or phrase to help remember
                </Text>
              </YStack>

              <YStack style={{ gap: 8 }}>
                <Text
                  style={{
                    fontSize: 14,
                    fontWeight: "600",
                    paddingHorizontal: 8,
                    opacity: 0.7,
                  }}
                >
                  Context translation (optional)
                </Text>
                <Input
                  value={contextTranslation}
                  onChangeText={setContextTranslation}
                  placeholder="Enter context translation"
                  multiline
                  numberOfLines={3}
                  style={{
                    minHeight: 80,
                    borderRadius: 12,
                    borderWidth: 1,
                    paddingHorizontal: 12,
                    paddingVertical: 12,
                    textAlignVertical: "top",
                  }}
                  focusStyle={{
                    borderColor: "$colorFocus",
                  }}
                />
              </YStack>
            </YStack>

            <YStack style={{ gap: 12 }}>
              <Button
                onPress={handleGenerateWithAI}
                disabled={!word.trim() || isGenerating}
                theme="accent"
                style={{
                  height: 48,
                  borderRadius: 12,
                  opacity: !word.trim() || isGenerating ? 0.5 : 1,
                }}
                disabledStyle={{
                  opacity: 0.5,
                }}
                icon={<SparklesIcon size={20} />}
              >
                <Text style={{ fontWeight: "600" }}>
                  {isGenerating ? "Generating..." : "Generate with AI"}
                </Text>
              </Button>

              <Button
                onPress={handleCreateCard}
                disabled={!word.trim()}
                style={{
                  height: 48,
                  borderRadius: 12,
                  opacity: !word.trim() ? 0.5 : 1,
                }}
                disabledStyle={{
                  opacity: 0.5,
                }}
              >
                <Text style={{ fontWeight: "600" }}>Create card</Text>
              </Button>
            </YStack>
          </YStack>
        </YStack>
      </ScrollView>
    </MySafeAreaView>
  );
}
