"use client";
import React, { useState } from "react";
import {
  Box,
  Typography,
  Button,
  Paper,
  Snackbar,
  Alert,
  ToggleButton,
  ToggleButtonGroup,
  Divider,
} from "@mui/material";
import SendIcon from "@mui/icons-material/Send";
import PlaceIcon from "@mui/icons-material/Place";
import RouterIcon from "@mui/icons-material/Router";

const REGIONS = [
  "東京都北区赤羽",
  "東京都新宿区西新宿",
  "大阪府大阪市北区",
  "愛知県名古屋市中区",
];

const DEVICES = ["CS-SW", "CS-RT", "OLT", "BAS", "L2-SW"];

export default function Design5_CardSelector() {
  const [region, setRegion] = useState(REGIONS[0]);
  const [device, setDevice] = useState(DEVICES[0]);
  const [snackOpen, setSnackOpen] = useState(false);

  const prompt = `${region}周辺${device}で発生している障害について整理して対応内容を教えて`;

  return (
    <Paper elevation={3} sx={{ p: 3 }}>
      <Typography variant="subtitle2" color="text.secondary" gutterBottom>
        案5: カードセレクター
      </Typography>
      <Typography variant="caption" color="text.secondary" sx={{ mb: 2, display: "block" }}>
        トグルボタンのグループで地域・装置を選択。ワンクリックで素早く切り替えられます。
      </Typography>

      <Box sx={{ mb: 2 }}>
        <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 1 }}>
          <PlaceIcon color="error" fontSize="small" />
          <Typography variant="body2" fontWeight="bold">地域</Typography>
        </Box>
        <ToggleButtonGroup
          value={region}
          exclusive
          onChange={(_, v) => v && setRegion(v)}
          size="small"
          sx={{ flexWrap: "wrap", gap: 0.5 }}
        >
          {REGIONS.map((r) => (
            <ToggleButton
              key={r}
              value={r}
              sx={{
                textTransform: "none",
                borderRadius: "20px !important",
                border: "1px solid rgba(0,0,0,0.12) !important",
                px: 2,
              }}
            >
              {r}
            </ToggleButton>
          ))}
        </ToggleButtonGroup>
      </Box>

      <Box sx={{ mb: 2 }}>
        <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 1 }}>
          <RouterIcon color="primary" fontSize="small" />
          <Typography variant="body2" fontWeight="bold">装置</Typography>
        </Box>
        <ToggleButtonGroup
          value={device}
          exclusive
          onChange={(_, v) => v && setDevice(v)}
          size="small"
          sx={{ flexWrap: "wrap", gap: 0.5 }}
        >
          {DEVICES.map((d) => (
            <ToggleButton
              key={d}
              value={d}
              sx={{
                textTransform: "none",
                borderRadius: "20px !important",
                border: "1px solid rgba(0,0,0,0.12) !important",
                px: 2,
              }}
            >
              {d}
            </ToggleButton>
          ))}
        </ToggleButtonGroup>
      </Box>

      <Divider sx={{ my: 2 }} />

      <Box
        sx={{
          p: 2,
          bgcolor: "grey.50",
          borderRadius: 1,
          border: "1px solid",
          borderColor: "grey.200",
        }}
      >
        <Typography variant="body2">{prompt}</Typography>
      </Box>

      <Box sx={{ mt: 2, display: "flex", justifyContent: "flex-end" }}>
        <Button variant="contained" endIcon={<SendIcon />} onClick={() => setSnackOpen(true)} size="small">
          解析実行
        </Button>
      </Box>
      <Snackbar open={snackOpen} autoHideDuration={2000} onClose={() => setSnackOpen(false)}>
        <Alert severity="success" onClose={() => setSnackOpen(false)}>送信: {prompt}</Alert>
      </Snackbar>
    </Paper>
  );
}
