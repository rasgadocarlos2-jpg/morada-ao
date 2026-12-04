import React, { forwardRef } from "react";
import { View, Text } from "react-native";
import QRCode from "react-native-qrcode-svg";

import { Fonts } from "@/constants/theme";

export interface ShareCardProps {
  fullCode: string;
  /** Nome do sítio: "Casa do Carlos", "Loja da Ana"… */
  title: string;
  /** "A MORADA DE" quando o sítio foi guardado com nome; "A MINHA MORADA" nos outros casos. */
  eyebrow: string;
  /** Bairro · município · província */
  words?: string;
  /** O que se vê da rua (opcional). */
  referencia?: string;
  /** Largura em pixels; a imagem enviada usa 1080 (formato 4:5). */
  width?: number;
}

export const SHARE_CARD_WIDTH = 1080;

const NAVY = "#0D1A2A";
const NAVY_2 = "#15283C";
const ORANGE = "#EA5D1E";
const ORANGE_LIGHT = "#FF7A3C";
const SUB = "rgba(255,255,255,0.72)";

export function mapsUrl(fullCode: string) {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(fullCode)}`;
}

export const ShareCard = forwardRef<any, ShareCardProps>(function ShareCard(
  { fullCode, title, eyebrow, words, referencia, width = SHARE_CARD_WIDTH },
  ref
) {
  const s = width / SHARE_CARD_WIDTH;
  const mono = (Fonts as any)?.mono || "monospace";
  const [antes, depois] = fullCode.split("+");

  return (
    <View
      ref={ref}
      collapsable={false}
      style={{
        width,
        height: width * 1.25,
        backgroundColor: NAVY,
        paddingHorizontal: 84 * s,
        paddingTop: 84 * s,
        paddingBottom: 72 * s,
        overflow: "hidden",
      }}
    >

      <Text style={{ color: "#FFFFFF", fontWeight: "700", fontSize: 30 * s, letterSpacing: 5 * s }}>
        MORADA<Text style={{ color: ORANGE }}>·</Text>AO
      </Text>

      <Text style={{ fontFamily: mono, color: SUB, fontSize: 26 * s, letterSpacing: 5 * s, marginTop: 110 * s }}>
        {eyebrow}
      </Text>
      <Text
        numberOfLines={2}
        adjustsFontSizeToFit
        style={{ color: "#FFFFFF", fontWeight: "800", fontSize: 92 * s, lineHeight: 98 * s, letterSpacing: -2 * s, marginTop: 18 * s }}
      >
        {title}
      </Text>
      {words ? (
        <Text numberOfLines={1} style={{ color: SUB, fontSize: 36 * s, marginTop: 22 * s }}>
          {words}
        </Text>
      ) : null}
      {referencia ? (
        <View style={{ flexDirection: "row", alignItems: "center", gap: 16 * s, marginTop: 34 * s }}>
          <View style={{ width: 14 * s, height: 14 * s, borderRadius: 7 * s, backgroundColor: ORANGE }} />
          <Text numberOfLines={2} style={{ flex: 1, color: "#FFFFFF", fontSize: 32 * s, fontWeight: "600" }}>
            {referencia}
          </Text>
        </View>
      ) : null}

      <View style={{ flex: 1 }} />

      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          gap: 40 * s,
          backgroundColor: NAVY_2,
          borderRadius: 36 * s,
          padding: 40 * s,
        }}
      >
        <View style={{ flex: 1 }}>
          <Text style={{ fontFamily: mono, color: SUB, fontSize: 22 * s, letterSpacing: 4 * s }}>
            CÓDIGO DA PORTA
          </Text>
          <Text
            numberOfLines={1}
            adjustsFontSizeToFit
            style={{ fontFamily: mono, color: "#FFFFFF", fontWeight: "700", fontSize: 62 * s, marginTop: 14 * s }}
          >
            {antes}
            <Text style={{ color: ORANGE_LIGHT }}>+</Text>
            {depois}
          </Text>
          <Text style={{ color: SUB, fontSize: 26 * s, lineHeight: 36 * s, marginTop: 16 * s }}>
            Aponta a câmara ao QR ou cola o código no Google Maps.
          </Text>
        </View>
        <View style={{ backgroundColor: "#FFFFFF", borderRadius: 24 * s, padding: 16 * s }}>
          <QRCode value={mapsUrl(fullCode)} size={204 * s} color={NAVY} backgroundColor="#FFFFFF" ecl="M" />
        </View>
      </View>

      <View style={{ flexDirection: "row", justifyContent: "space-between", marginTop: 40 * s }}>
        <Text style={{ color: SUB, fontSize: 24 * s }}>Funciona mesmo sem nome de rua</Text>
        <Text style={{ color: SUB, fontSize: 24 * s }}>moradaao.com</Text>
      </View>
    </View>
  );
});
