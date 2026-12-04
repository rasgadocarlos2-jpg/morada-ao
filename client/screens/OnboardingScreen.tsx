import React, { useRef, useState, ComponentRef } from "react";
import {
  View,
  StyleSheet,
  Pressable,
  ScrollView,
  Image,
  useWindowDimensions,
  NativeScrollEvent,
  NativeSyntheticEvent,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import Svg, { Path, Circle } from "react-native-svg";
import * as Haptics from "expo-haptics";
import * as Location from "expo-location";

import { ThemedText } from "@/components/ThemedText";
import { ShareCard } from "@/components/ShareCard";
import { Fonts } from "@/constants/theme";
import { setHasSeenOnboarding } from "@/lib/storage";
import { track } from "@/lib/analytics";

interface OnboardingScreenProps {
  onComplete: () => void;
}

const NAVY = "#0D1A2A";
const NAVY_2 = "#15283C";
const ORANGE = "#EA5D1E";
const ORANGE_LIGHT = "#FF7A3C";
const SUB = "rgba(255,255,255,0.72)";
const MONO = (Fonts as any)?.mono || "monospace";

const SLIDES = [
  {
    key: "mapa",
    title: "Cada porta tem um código.",
    body: "Abre a app onde estás e recebes o código desse sítio. Funciona mesmo onde a rua não tem nome.",
  },
  {
    key: "codigo",
    title: "Não precisa de rede.",
    body: "O código é calculado no telemóvel, a partir do GPS. Só o nome do bairro usa a internet.",
  },
  {
    key: "partilha",
    title: "Quem recebe não precisa da app.",
    body: "Envias por WhatsApp ou SMS. Quem recebe aponta a câmara ao QR ou cola o código no Google Maps.",
  },
] as const;

export default function OnboardingScreen({ onComplete }: OnboardingScreenProps) {
  const insets = useSafeAreaInsets();
  const { width, height } = useWindowDimensions();
  const scrollRef = useRef<ComponentRef<typeof ScrollView>>(null);
  const [index, setIndex] = useState(0);
  const isLast = index === SLIDES.length - 1;
  // Em ecrãs pequenos a imagem encolhe para o texto caber sem cortes.
  const visualH = Math.min(height * (height < 720 ? 0.4 : 0.5), 440);

  const finish = async () => {
    await setHasSeenOnboarding(true);
    track("onboarding_completed", { slide_reached: index + 1 });
    onComplete();
  };

  const handleNext = async () => {
    Haptics.selectionAsync();
    if (isLast) {
      // Pede a localização aqui; se for recusada, a App mostra o ecrã de permissão.
      try {
        const r = await Location.requestForegroundPermissionsAsync();
        track("location_permission_response", { granted: r.granted, can_ask_again: r.canAskAgain, from: "onboarding" });
      } catch {}
      finish();
    } else {
      const next = index + 1;
      scrollRef.current?.scrollTo({ x: width * next, animated: true });
      setIndex(next);
    }
  };

  const handleSkip = async () => {
    track("onboarding_skipped", { slide_reached: index + 1 });
    await finish();
  };

  const handleScroll = (e: NativeSyntheticEvent<NativeScrollEvent>) => {
    const next = Math.round(e.nativeEvent.contentOffset.x / width);
    if (next !== index) setIndex(next);
  };

  return (
    <View style={[styles.container, { paddingTop: insets.top + 10 }]}>
      {/* Progresso em segmentos + Saltar */}
      <View style={styles.topBar}>
        <View style={styles.progress}>
          {SLIDES.map((s, i) => (
            <View key={s.key} style={[styles.segment, { backgroundColor: i <= index ? ORANGE : "rgba(255,255,255,0.18)" }]} />
          ))}
        </View>
        {!isLast ? (
          <Pressable onPress={handleSkip} hitSlop={14}>
            <ThemedText style={styles.skip}>Saltar</ThemedText>
          </Pressable>
        ) : (
          <View style={{ width: 44 }} />
        )}
      </View>

      <ScrollView
        ref={scrollRef}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onMomentumScrollEnd={handleScroll}
        style={{ flex: 1 }}
      >
        {SLIDES.map((s) => (
          <View key={s.key} style={[styles.slide, { width }]}>
            <View style={[styles.visual, { height: visualH }, s.key === "partilha" && { backgroundColor: "transparent" }]}>
              {s.key === "mapa" ? <VisualMapa /> : s.key === "codigo" ? <VisualCodigo /> : <VisualPartilha h={visualH} />}
            </View>
            <ThemedText style={styles.title}>{s.title}</ThemedText>
            <ThemedText style={styles.body}>{s.body}</ThemedText>
          </View>
        ))}
      </ScrollView>

      <View style={[styles.footer, { paddingBottom: insets.bottom + 18 }]}>
        <Pressable style={({ pressed }) => [styles.button, pressed && { opacity: 0.9 }]} onPress={handleNext}>
          <ThemedText style={styles.buttonText}>{isLast ? "Mostrar a minha morada" : "Continuar"}</ThemedText>
        </Pressable>
        <ThemedText style={[styles.privacy, { opacity: isLast ? 1 : 0 }]}>
          Pedimos a localização só para calcular o teu código.
        </ThemedText>
      </View>
    </View>
  );
}

/** Mapa real do Cazenga com o pin e o código. */
function VisualMapa() {
  return (
    <View style={styles.mapWrap}>
      <Image source={require("../../assets/images/onboarding-cazenga.jpg")} style={StyleSheet.absoluteFill} resizeMode="cover" />
      <View style={styles.mapShade} />
      <View style={styles.pinStack}>
        <View style={styles.pinLabel}>
          <ThemedText style={styles.pinLabelText}>
            <ThemedText style={[styles.pinLabelText, { color: ORANGE_LIGHT }]}>+</ThemedText>C5G Cazenga
          </ThemedText>
        </View>
        <Svg width={40} height={50} viewBox="0 0 32 40">
          <Path d="M16 1C8 1 2 7 2 15c0 10 14 24 14 24s14-14 14-24C30 7 24 1 16 1z" fill={ORANGE} stroke="#FFFFFF" strokeWidth={2} />
          <Circle cx={16} cy={15} r={5} fill="#FFFFFF" />
        </Svg>
      </View>
      <ThemedText style={styles.osm}>© OpenStreetMap</ThemedText>
    </View>
  );
}

/** Como se lê o código: cada parte aproxima mais o ponto. */
function VisualCodigo() {
  const partes = [
    { txt: "6F3M", desc: "Zona de Luanda", tam: "≈ 100 km" },
    { txt: "576Q", desc: "Quarteirão", tam: "≈ 275 m" },
    { txt: "+C5G", desc: "A tua porta", tam: "≈ 3 m" },
  ];
  return (
    <View style={styles.codeWrap}>
      <ThemedText style={styles.codeEyebrow}>CALCULADO NO TELEMÓVEL · SEM DADOS</ThemedText>
      <ThemedText style={styles.codeBig} numberOfLines={1} adjustsFontSizeToFit>
        6F3M576Q<ThemedText style={[styles.codeBig, { color: ORANGE_LIGHT }]}>+</ThemedText>C5G
      </ThemedText>
      <View style={{ gap: 10, marginTop: 22 }}>
        {partes.map((p, i) => (
          <View key={p.txt} style={styles.codeRow}>
            <ThemedText style={[styles.codePart, i === 2 && { color: ORANGE_LIGHT }]}>{p.txt}</ThemedText>
            <ThemedText style={styles.codeDesc}>{p.desc}</ThemedText>
            <ThemedText style={styles.codeTam}>{p.tam}</ThemedText>
          </View>
        ))}
      </View>
    </View>
  );
}

/** O cartão de partilha verdadeiro, em pequeno. */
function VisualPartilha({ h }: { h: number }) {
  const w = Math.min((h - 24) * 0.8, 300);
  return (
    <View style={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
      <View style={styles.cardShadow}>
        <ShareCard
          width={w}
          fullCode="6F3M576Q+C5G"
          eyebrow="A MORADA DE"
          title="Casa"
          words="Cazenga Popular · Cazenga · Luanda"
          referencia="Portão azul, ao lado da escola"
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: NAVY },
  topBar: { flexDirection: "row", alignItems: "center", gap: 16, paddingHorizontal: 24, height: 44 },
  progress: { flex: 1, flexDirection: "row", gap: 6 },
  segment: { flex: 1, height: 3, borderRadius: 2 },
  skip: { color: SUB, fontSize: 15, fontWeight: "600" },

  slide: { paddingHorizontal: 24, paddingTop: 16 },
  visual: { borderRadius: 24, overflow: "hidden", backgroundColor: NAVY_2, marginBottom: 28 },
  title: { color: "#FFFFFF", fontSize: 32, lineHeight: 36, fontWeight: "800", letterSpacing: -0.6 },
  body: { color: SUB, fontSize: 16, lineHeight: 24, marginTop: 12, maxWidth: 360 },

  mapWrap: { flex: 1, alignItems: "center", justifyContent: "center" },
  mapShade: { position: "absolute", top: 0, left: 0, right: 0, bottom: 0, backgroundColor: "rgba(13,26,42,0.12)" },
  pinStack: { alignItems: "center", gap: 6, marginBottom: 50 },
  pinLabel: { backgroundColor: NAVY, borderRadius: 10, paddingHorizontal: 12, paddingVertical: 7 },
  pinLabelText: { fontFamily: MONO, fontWeight: "700", fontSize: 15, color: "#FFFFFF" },
  osm: { position: "absolute", right: 10, bottom: 8, fontSize: 10, color: "#4A5A6E" },

  codeWrap: { flex: 1, justifyContent: "center", paddingHorizontal: 22 },
  codeEyebrow: { fontFamily: MONO, fontSize: 11, letterSpacing: 1.6, color: SUB },
  codeBig: { fontFamily: MONO, fontWeight: "700", fontSize: 34, color: "#FFFFFF", marginTop: 10 },
  codeRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: "rgba(255,255,255,0.14)",
    paddingTop: 10,
  },
  codePart: { fontFamily: MONO, fontWeight: "700", fontSize: 17, color: "#FFFFFF", width: 64 },
  codeDesc: { flex: 1, color: "#FFFFFF", fontSize: 15 },
  codeTam: { fontFamily: MONO, color: SUB, fontSize: 13 },

  cardShadow: { borderRadius: 14, overflow: "hidden", borderWidth: 1, borderColor: "rgba(255,255,255,0.16)" },

  footer: { paddingHorizontal: 24, paddingTop: 12, gap: 12 },
  button: { height: 56, borderRadius: 16, backgroundColor: ORANGE, alignItems: "center", justifyContent: "center" },
  buttonText: { color: "#FFFFFF", fontSize: 17, fontWeight: "700" },
  privacy: { color: "rgba(255,255,255,0.6)", fontSize: 12, textAlign: "center" },
});
