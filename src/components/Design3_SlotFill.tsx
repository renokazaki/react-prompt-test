"use client";
import React, { useState } from "react";
import {
  Box,
  Typography,
  TextField,
  Button,
  Paper,
  Snackbar,
  Alert,
  Autocomplete,
  InputAdornment,
} from "@mui/material";
import PlaceIcon from "@mui/icons-material/Place";
import RouterIcon from "@mui/icons-material/Router";
import SendIcon from "@mui/icons-material/Send";

const REGIONS = [
  "東京都北区赤羽",
  "東京都新宿区西新宿",
  "大阪府大阪市北区",
  "愛知県名古屋市中区",
  "福岡県福岡市博多区",
];

const DEVICES = ["CS-SW", "CS-RT", "OLT", "BAS", "L2-SW"];

export default function Design3_SlotFill() {
  const [region, setRegion] = useState("東京都北区赤羽");
  const [device, setDevice] = useState("CS-SW");
  const [snackOpen, setSnackOpen] = useState(false);

  const prompt = `${region}周辺${device}で発生している障害について整理して対応内容を教えて`;

  return (
    <Paper elevation={3} sx={{ p: 3 }}>
      <Typography variant="subtitle2" color="text.secondary" gutterBottom>
        案3: スロットフィル型（フォーム＋プレビュー）
      </Typography>
      <Typography variant="caption" color="text.secondary" sx={{ mb: 2, display: "block" }}>
        上部にフォームで可変値を入力し、下部でリアルタイムにプロンプトのプレビューを確認できます。
      </Typography>

      <Box sx={{ display: "flex", gap: 2, mb: 2 }}>
        <Autocomplete
          freeSolo
          options={REGIONS}
          value={region}
          onInputChange={(_, v) => setRegion(v)}
          renderInput={(params) => (
            <TextField
              {...params}
              label="地域名"
              size="small"
              InputProps={{
                ...params.InputProps,
                startAdornment: (
                  <InputAdornment position="start">
                    <PlaceIcon color="error" fontSize="small" />
                  </InputAdornment>
                ),
              }}
            />
          )}
          sx={{ flex: 2 }}
        />
        <Autocomplete
          freeSolo
          options={DEVICES}
          value={device}
          onInputChange={(_, v) => setDevice(v)}
          renderInput={(params) => (
            <TextField
              {...params}
              label="装置名"
              size="small"
              InputProps={{
                ...params.InputProps,
                startAdornment: (
                  <InputAdornment position="start">
                    <RouterIcon color="primary" fontSize="small" />
                  </InputAdornment>
                ),
              }}
            />
          )}
          sx={{ flex: 1 }}
        />
      </Box>

      <Box
        sx={{
          p: 2,
          bgcolor: "grey.900",
          color: "grey.100",
          borderRadius: 1,
          fontFamily: "monospace",
          fontSize: 14,
          whiteSpace: "pre-wrap",
        }}
      >
        <Typography component="span" sx={{ color: "grey.500", fontFamily: "monospace", fontSize: 14 }}>
          プレビュー:{" "}
        </Typography>
        <Typography component="span" sx={{ color: "#90caf9", fontFamily: "monospace", fontSize: 14, fontWeight: "bold" }}>
          {region}
        </Typography>
        <Typography component="span" sx={{ color: "grey.100", fontFamily: "monospace", fontSize: 14 }}>
          周辺
        </Typography>
        <Typography component="span" sx={{ color: "#ce93d8", fontFamily: "monospace", fontSize: 14, fontWeight: "bold" }}>
          {device}
        </Typography>
        <Typography component="span" sx={{ color: "grey.100", fontFamily: "monospace", fontSize: 14 }}>
          で発生している障害について整理して対応内容を教えて
        </Typography>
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
