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
} from "@mui/material";
import SendIcon from "@mui/icons-material/Send";

export default function Design4_MadLibs() {
  const [region, setRegion] = useState("東京都北区赤羽");
  const [device, setDevice] = useState("CS-SW");
  const [snackOpen, setSnackOpen] = useState(false);

  const prompt = `${region}周辺${device}で発生している障害について整理して対応内容を教えて`;

  return (
    <Paper elevation={3} sx={{ p: 3 }}>
      <Typography variant="subtitle2" color="text.secondary" gutterBottom>
        案4: 穴埋め（Mad Libs）スタイル
      </Typography>
      <Typography variant="caption" color="text.secondary" sx={{ mb: 2, display: "block" }}>
        文章中の可変部分を下線付きテキストフィールドとして表示。手書きフォーム感覚で直感的に入力できます。
      </Typography>

      <Box
        sx={{
          p: 3,
          bgcolor: "#fffde7",
          borderRadius: 1,
          border: "2px dashed",
          borderColor: "warning.main",
          display: "flex",
          alignItems: "baseline",
          flexWrap: "wrap",
          gap: 0.5,
          lineHeight: 3,
          fontSize: 16,
        }}
      >
        <TextField
          variant="standard"
          value={region}
          onChange={(e) => setRegion(e.target.value)}
          sx={{
            minWidth: 160,
            "& .MuiInput-root": { fontSize: 16, fontWeight: "bold", color: "primary.main" },
            "& .MuiInput-underline:before": { borderBottomStyle: "dashed" },
          }}
          placeholder="地域名"
        />
        <Typography component="span" sx={{ fontSize: 16 }}>
          周辺
        </Typography>
        <TextField
          variant="standard"
          value={device}
          onChange={(e) => setDevice(e.target.value)}
          sx={{
            minWidth: 80,
            "& .MuiInput-root": { fontSize: 16, fontWeight: "bold", color: "secondary.main" },
            "& .MuiInput-underline:before": { borderBottomStyle: "dashed" },
          }}
          placeholder="装置名"
        />
        <Typography component="span" sx={{ fontSize: 16 }}>
          で発生している障害について整理して対応内容を教えて
        </Typography>
      </Box>

      <Box sx={{ mt: 2, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <Typography variant="caption" color="text.secondary" sx={{ fontFamily: "monospace", flex: 1 }}>
          生成: {prompt}
        </Typography>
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
