"use client";
import React, { useState, useRef } from "react";
import {
  Box,
  Typography,
  Button,
  Paper,
  Snackbar,
  Alert,
  TextField,
  Tooltip,
  IconButton,
} from "@mui/material";
import SendIcon from "@mui/icons-material/Send";
import ContentCopyIcon from "@mui/icons-material/ContentCopy";

export default function Design7_TagTemplate() {
  const [region, setRegion] = useState("東京都北区赤羽");
  const [device, setDevice] = useState("CS-SW");
  const [editingField, setEditingField] = useState<"region" | "device" | null>(null);
  const [snackOpen, setSnackOpen] = useState(false);
  const [copySnack, setCopySnack] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const prompt = `${region}周辺${device}で発生している障害について整理して対応内容を教えて`;

  const handleDoubleClick = (field: "region" | "device") => {
    setEditingField(field);
    setTimeout(() => inputRef.current?.focus(), 50);
  };

  const handleBlur = () => setEditingField(null);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") setEditingField(null);
  };

  const renderVariable = (
    value: string,
    field: "region" | "device",
    color: string,
    label: string,
    setter: (v: string) => void
  ) => {
    if (editingField === field) {
      return (
        <TextField
          inputRef={inputRef}
          size="small"
          value={value}
          onChange={(e) => setter(e.target.value)}
          onBlur={handleBlur}
          onKeyDown={handleKeyDown}
          variant="outlined"
          sx={{
            display: "inline-flex",
            width: field === "region" ? 180 : 100,
            "& .MuiOutlinedInput-root": { fontSize: 14, height: 32 },
          }}
        />
      );
    }
    return (
      <Tooltip title={`ダブルクリックで「${label}」を編集`} arrow>
        <Box
          component="span"
          onDoubleClick={() => handleDoubleClick(field)}
          sx={{
            display: "inline-block",
            px: 1,
            py: 0.25,
            borderRadius: 0.5,
            bgcolor: color,
            color: "white",
            fontWeight: "bold",
            cursor: "pointer",
            fontSize: 14,
            transition: "all 0.2s",
            "&:hover": { opacity: 0.85, transform: "scale(1.02)" },
          }}
        >
          {"{{"}
          {value}
          {"}}"}
        </Box>
      </Tooltip>
    );
  };

  return (
    <Paper elevation={3} sx={{ p: 3 }}>
      <Typography variant="subtitle2" color="text.secondary" gutterBottom>
        案7: テンプレートタグ表示
      </Typography>
      <Typography variant="caption" color="text.secondary" sx={{ mb: 2, display: "block" }}>
        可変値を{" {{"}タグ{"}} "}形式で色分け表示。ダブルクリックでインライン編集。テンプレート構造が視覚的に明確です。
      </Typography>

      <Box
        sx={{
          p: 2,
          bgcolor: "grey.50",
          borderRadius: 1,
          border: "1px solid",
          borderColor: "grey.300",
          display: "flex",
          alignItems: "center",
          flexWrap: "wrap",
          gap: 0.5,
          lineHeight: 2.8,
          fontSize: 14,
        }}
      >
        {renderVariable(region, "region", "#1976d2", "地域名", setRegion)}
        <Typography component="span" sx={{ fontSize: 14 }}>周辺</Typography>
        {renderVariable(device, "device", "#9c27b0", "装置名", setDevice)}
        <Typography component="span" sx={{ fontSize: 14 }}>
          で発生している障害について整理して対応内容を教えて
        </Typography>
      </Box>

      <Box sx={{ mt: 2, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
          <Typography variant="caption" color="text.secondary">
            ダブルクリックで編集
          </Typography>
          <Tooltip title="プロンプトをコピー">
            <IconButton
              size="small"
              onClick={() => {
                navigator.clipboard.writeText(prompt);
                setCopySnack(true);
              }}
            >
              <ContentCopyIcon fontSize="small" />
            </IconButton>
          </Tooltip>
        </Box>
        <Button variant="contained" endIcon={<SendIcon />} onClick={() => setSnackOpen(true)} size="small">
          解析実行
        </Button>
      </Box>

      <Snackbar open={snackOpen} autoHideDuration={2000} onClose={() => setSnackOpen(false)}>
        <Alert severity="success" onClose={() => setSnackOpen(false)}>送信: {prompt}</Alert>
      </Snackbar>
      <Snackbar open={copySnack} autoHideDuration={1500} onClose={() => setCopySnack(false)}>
        <Alert severity="info" onClose={() => setCopySnack(false)}>コピーしました</Alert>
      </Snackbar>
    </Paper>
  );
}
