import { useState } from "react";
import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";

import { changeAppLanguage } from "@/i18n/change-app-language";
import type { AppLanguage } from "@/utils/types";

export default function LanguageSelectionScreen() {
  const [selectedLanguage, setSelectedLanguage] = useState<AppLanguage | null>(
    null,
  );

  async function selectLanguage(language: AppLanguage): Promise<void> {
    if (selectedLanguage) {
      return;
    }

    try {
      setSelectedLanguage(language);
      await changeAppLanguage(language);
    } catch (error) {
      console.error("Failed to select the app language:", error);

      setSelectedLanguage(null);
    }
  }

  const isLoading = selectedLanguage !== null;

  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>Wähle deine Sprache</Text>

        <Text style={styles.subtitle}>
          Du kannst die Sprache später in den Einstellungen ändern.
        </Text>

        <View style={styles.divider} />

        <Text style={styles.arabicTitle}>اختر لغتك</Text>

        <Text style={styles.arabicSubtitle}>
          يمكنك تغيير اللغة لاحقًا من الإعدادات.
        </Text>

        <View style={styles.buttons}>
          <LanguageButton
            label="Deutsch"
            isLoading={selectedLanguage === "de"}
            disabled={isLoading}
            onPress={() => {
              void selectLanguage("de");
            }}
          />

          <LanguageButton
            label="العربية"
            isArabic
            isLoading={selectedLanguage === "ar"}
            disabled={isLoading}
            onPress={() => {
              void selectLanguage("ar");
            }}
          />
        </View>
      </View>
    </View>
  );
}

type LanguageButtonProps = {
  label: string;
  onPress: () => void;
  disabled?: boolean;
  isLoading?: boolean;
  isArabic?: boolean;
};

function LanguageButton({
  label,
  onPress,
  disabled = false,
  isLoading = false,
  isArabic = false,
}: LanguageButtonProps) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{
        disabled,
        busy: isLoading,
      }}
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [
        styles.languageButton,
        pressed && !disabled && styles.languageButtonPressed,
        disabled && styles.languageButtonDisabled,
      ]}
    >
      {isLoading ? (
        <ActivityIndicator size="small" />
      ) : (
        <Text
          style={[
            styles.languageButtonText,
            isArabic && styles.arabicButtonText,
          ]}
        >
          {label}
        </Text>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    backgroundColor: "#FFFFFF",
    paddingHorizontal: 24,
  },
  content: {
    width: "100%",
    maxWidth: 480,
    alignSelf: "center",
  },
  title: {
    fontSize: 30,
    fontWeight: "700",
    textAlign: "center",
  },
  subtitle: {
    marginTop: 10,
    fontSize: 16,
    lineHeight: 23,
    textAlign: "center",
  },
  divider: {
    width: 48,
    height: 2,
    alignSelf: "center",
    marginVertical: 24,
    backgroundColor: "#D1D5DB",
  },
  arabicTitle: {
    fontSize: 30,
    fontWeight: "700",
    textAlign: "center",
    writingDirection: "rtl",
  },
  arabicSubtitle: {
    marginTop: 10,
    fontSize: 16,
    lineHeight: 26,
    textAlign: "center",
    writingDirection: "rtl",
  },
  buttons: {
    gap: 16,
    marginTop: 42,
  },
  languageButton: {
    minHeight: 60,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: "#9CA3AF",
    borderRadius: 14,
    paddingHorizontal: 20,
  },
  languageButtonPressed: {
    opacity: 0.7,
  },
  languageButtonDisabled: {
    opacity: 0.55,
  },
  languageButtonText: {
    fontSize: 18,
    fontWeight: "600",
  },
  arabicButtonText: {
    writingDirection: "rtl",
  },
});
