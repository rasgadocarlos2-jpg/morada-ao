import React from "react";
import {
  Modal,
  View,
  Pressable,
  StyleSheet,
  ActivityIndicator,
  useWindowDimensions,
  ScrollView,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Feather } from "@expo/vector-icons";

import { ThemedText } from "@/components/ThemedText";
import { ShareCard, ShareCardProps } from "@/components/ShareCard";

const NAVY = "#0D1A2A";
const ORANGE = "#EA5D1E";

interface Props {
  visible: boolean;
  card: Omit<ShareCardProps, "width"> | null;
  busy: boolean;
  onClose: () => void;
  onSendImage: () => void;
  onSendText: () => void;
}

/** Mostra o cartão como vai sair e deixa escolher entre imagem e texto. */
export function SharePreview({ visible, card, busy, onClose, onSendImage, onSendText }: Props) {
  const insets = useSafeAreaInsets();
  const { width, height } = useWindowDimensions();
  // O cartão é 4:5; cabe na largura e deixa espaço para os botões.
  const cardWidth = Math.min(width - 48, (height - insets.top - insets.bottom - 220) * 0.8, 420);

  return (
    <Modal visible={visible} animationType="slide" transparent onRequestClose={onClose}>
      <View style={[styles.backdrop, { paddingTop: insets.top + 12, paddingBottom: insets.bottom + 16 }]}>
        <View style={styles.header}>
          <ThemedText style={styles.title}>Partilhar morada</ThemedText>
          <Pressable onPress={onClose} hitSlop={12} accessibilityLabel="Fechar" style={styles.close}>
            <Feather name="x" size={22} color="#FFFFFF" />
          </Pressable>
        </View>

        <ScrollView contentContainerStyle={styles.body} showsVerticalScrollIndicator={false}>
          {card ? (
            <View style={styles.cardShadow}>
              <ShareCard {...card} width={cardWidth} />
            </View>
          ) : null}
          <ThemedText style={styles.hint}>
            Quem recebe aponta a câmara ao QR ou abre o código no Google Maps.
          </ThemedText>
        </ScrollView>

        <View style={styles.actions}>
          <Pressable
            style={({ pressed }) => [styles.primary, pressed && { opacity: 0.9 }]}
            onPress={onSendImage}
            disabled={busy}
          >
            {busy ? <ActivityIndicator color="#FFFFFF" /> : <Feather name="image" size={19} color="#FFFFFF" />}
            <ThemedText style={styles.primaryText}>Enviar imagem</ThemedText>
          </Pressable>
          <Pressable
            style={({ pressed }) => [styles.secondary, pressed && { opacity: 0.85 }]}
            onPress={onSendText}
            disabled={busy}
          >
            <Feather name="message-square" size={18} color="#FFFFFF" />
            <ThemedText style={styles.secondaryText}>Enviar como texto</ThemedText>
          </Pressable>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: { flex: 1, backgroundColor: "rgba(6,12,20,0.96)", paddingHorizontal: 24 },
  header: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", height: 44 },
  title: { color: "#FFFFFF", fontSize: 18, fontWeight: "700" },
  close: { width: 44, height: 44, alignItems: "center", justifyContent: "center", marginRight: -10 },
  body: { alignItems: "center", paddingVertical: 16, gap: 16 },
  cardShadow: {
    borderRadius: 16,
    overflow: "hidden",
    shadowColor: "#000",
    shadowOpacity: 0.4,
    shadowRadius: 20,
    shadowOffset: { width: 0, height: 10 },
    elevation: 10,
  },
  hint: { color: "rgba(255,255,255,0.65)", fontSize: 13, textAlign: "center", lineHeight: 19, maxWidth: 320 },
  actions: { gap: 10 },
  primary: {
    height: 54,
    borderRadius: 14,
    backgroundColor: ORANGE,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
  },
  primaryText: { color: "#FFFFFF", fontSize: 16, fontWeight: "700" },
  secondary: {
    height: 50,
    borderRadius: 14,
    backgroundColor: "#15283C",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
  },
  secondaryText: { color: "#FFFFFF", fontSize: 15, fontWeight: "600" },
});

export { NAVY };
