"use client";
import React from "react";
import { Box, Container, Typography, CssBaseline } from "@mui/material";
import { ThemeProvider, createTheme } from "@mui/material/styles";
import Design1_InlineDropdown from "@/components/Design1_InlineDropdown";
import Design2_ChipInput from "@/components/Design2_ChipInput";
import Design3_SlotFill from "@/components/Design3_SlotFill";
import Design4_MadLibs from "@/components/Design4_MadLibs";
import Design5_CardSelector from "@/components/Design5_CardSelector";
import Design6_StepWizard from "@/components/Design6_StepWizard";
import Design7_TagTemplate from "@/components/Design7_TagTemplate";
import Design8_SidePanel from "@/components/Design8_SidePanel";

const darkTheme = createTheme({
  palette: {
    mode: "dark",
  },
  typography: {
    fontFamily: '"Noto Sans JP", "Roboto", "Helvetica", "Arial", sans-serif',
  },
});

export default function Home() {
  return (
    <ThemeProvider theme={darkTheme}>
      <CssBaseline />
      <Container maxWidth="md" sx={{ py: 4 }}>
        <Typography variant="h4" fontWeight="bold" gutterBottom>
          プロンプトテンプレートUI デザイン案
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
          テンプレート: 「<strong>{"{{地域名}}"}</strong>周辺<strong>{"{{装置名}}"}</strong>で発生している障害について整理して対応内容を教えて」
        </Typography>
        <Typography variant="caption" color="text.secondary" sx={{ mb: 4, display: "block" }}>
          可変値（地域名・装置名）以外を固定し、ユーザーが可変値のみ調整できる8つのUIパターンです。
        </Typography>

        <Box sx={{ display: "flex", flexDirection: "column", gap: 4 }}>
          <Design1_InlineDropdown />
          <Design2_ChipInput />
          <Design3_SlotFill />
          <Design4_MadLibs />
          <Design5_CardSelector />
          <Design6_StepWizard />
          <Design7_TagTemplate />
          <Design8_SidePanel />
        </Box>
      </Container>
    </ThemeProvider>
  );
}
