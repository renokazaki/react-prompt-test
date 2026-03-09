"use client";
import React, { useState } from "react";
import {
  Box,
  Typography,
  Select,
  MenuItem,
  Button,
  Paper,
  Snackbar,
  Alert,
} from "@mui/material";
import SendIcon from "@mui/icons-material/Send";

const REGIONS = [
  "東京都北区赤羽",
  "東京都新宿区西新宿",
  "大阪府大阪市北区",
  "愛知県名古屋市中区",
  "福岡県福岡市博多区",
];

const DEVICES = ["CS-SW", "CS-RT", "OLT", "BAS", "L2-SW"];

export default function Design1_InlineDropdown() {
  const [region, setRegion] = useState(REGIONS[0]);
  const [device, setDevice] = useState(DEVICES[0]);
  const [open, setOpen] = useState(false);

  const prompt = `${region}周辺${device}で発生している障害について整理して対応内容を教えて`;

  return (
    <Paper elevation={3} sx={{ p: 3 }}>
      <Typography variant="subtitle2" color="text.secondary" gutterBottom>
        案1: インラインドロップダウン
      </Typography>
      <Typography variant="caption" color="text.secondary" sx={{ mb: 2, display: "block" }}>
        テンプレート文中にドロップダウンを埋め込み、文章の流れを保ったまま可変値を選択できます。
      </Typography>

      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          flexWrap: "wrap",
          gap: 0.5,
          p: 2,
          bgcolor: "grey.50",
          borderRadius: 1,
          border: "1px solid",
          borderColor: "grey.300",
          lineHeight: 2.5,
        }}
      >
        <Select
          size="small"
          value={region}
          onChange={(e) => setRegion(e.target.value)}
          sx={{
            minWidth: 180,
            bgcolor: "white",
            "& .MuiSelect-select": { py: 0.5 },
          }}
        >
          {REGIONS.map((r) => (
            <MenuItem key={r} value={r}>{r}</MenuItem>
          ))}
        </Select>
        <Typography component="span">周辺</Typography>
        <Select
          size="small"
          value={device}
          onChange={(e) => setDevice(e.target.value)}
          sx={{
            minWidth: 100,
            bgcolor: "white",
            "& .MuiSelect-select": { py: 0.5 },
          }}
        >
          {DEVICES.map((d) => (
            <MenuItem key={d} value={d}>{d}</MenuItem>
          ))}
        </Select>
        <Typography component="span">
          で発生している障害について整理して対応内容を教えて
        </Typography>
      </Box>

      <Box sx={{ mt: 2, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <Typography variant="caption" color="text.secondary" sx={{ fontFamily: "monospace", flex: 1 }}>
          生成: {prompt}
        </Typography>
        <Button
          variant="contained"
          endIcon={<SendIcon />}
          onClick={() => setOpen(true)}
          size="small"
        >
          解析実行
        </Button>
      </Box>
      <Snackbar open={open} autoHideDuration={2000} onClose={() => setOpen(false)}>
        <Alert severity="success" onClose={() => setOpen(false)}>
          送信: {prompt}
        </Alert>
      </Snackbar>
    </Paper>
  );
}
