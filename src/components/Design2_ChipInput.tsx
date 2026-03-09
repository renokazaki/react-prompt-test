"use client";
import React, { useState } from "react";
import {
  Box,
  Typography,
  Chip,
  Button,
  Paper,
  Snackbar,
  Alert,
  Popover,
  List,
  ListItemButton,
  ListItemText,
  TextField,
} from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";
import SendIcon from "@mui/icons-material/Send";

const REGION_SUGGESTIONS = [
  "東京都北区赤羽",
  "東京都新宿区西新宿",
  "大阪府大阪市北区",
  "愛知県名古屋市中区",
  "福岡県福岡市博多区",
];

const DEVICE_SUGGESTIONS = ["CS-SW", "CS-RT", "OLT", "BAS", "L2-SW"];

export default function Design2_ChipInput() {
  const [region, setRegion] = useState("東京都北区赤羽");
  const [device, setDevice] = useState("CS-SW");
  const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);
  const [editTarget, setEditTarget] = useState<"region" | "device" | null>(null);
  const [customInput, setCustomInput] = useState("");
  const [snackOpen, setSnackOpen] = useState(false);

  const handleChipClick = (
    event: React.MouseEvent<HTMLElement>,
    target: "region" | "device"
  ) => {
    setAnchorEl(event.currentTarget);
    setEditTarget(target);
    setCustomInput(target === "region" ? region : device);
  };

  const handleSelect = (value: string) => {
    if (editTarget === "region") setRegion(value);
    else setDevice(value);
    setAnchorEl(null);
    setEditTarget(null);
  };

  const suggestions = editTarget === "region" ? REGION_SUGGESTIONS : DEVICE_SUGGESTIONS;
  const prompt = `${region}周辺${device}で発生している障害について整理して対応内容を教えて`;

  return (
    <Paper elevation={3} sx={{ p: 3 }}>
      <Typography variant="subtitle2" color="text.secondary" gutterBottom>
        案2: クリック編集チップ
      </Typography>
      <Typography variant="caption" color="text.secondary" sx={{ mb: 2, display: "block" }}>
        可変値をチップ（バッジ）で表示し、クリックするとポップオーバーで候補選択＋自由入力ができます。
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
          lineHeight: 2.5,
        }}
      >
        <Chip
          label={region}
          color="primary"
          icon={<EditIcon sx={{ fontSize: 16 }} />}
          onClick={(e) => handleChipClick(e, "region")}
          sx={{ cursor: "pointer", fontWeight: "bold" }}
        />
        <Typography component="span">周辺</Typography>
        <Chip
          label={device}
          color="secondary"
          icon={<EditIcon sx={{ fontSize: 16 }} />}
          onClick={(e) => handleChipClick(e, "device")}
          sx={{ cursor: "pointer", fontWeight: "bold" }}
        />
        <Typography component="span">
          で発生している障害について整理して対応内容を教えて
        </Typography>
      </Box>

      <Popover
        open={Boolean(anchorEl)}
        anchorEl={anchorEl}
        onClose={() => setAnchorEl(null)}
        anchorOrigin={{ vertical: "bottom", horizontal: "left" }}
      >
        <Box sx={{ p: 1, minWidth: 250 }}>
          <TextField
            size="small"
            fullWidth
            placeholder="カスタム値を入力..."
            value={customInput}
            onChange={(e) => setCustomInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && customInput) handleSelect(customInput);
            }}
            sx={{ mb: 1 }}
          />
          <List dense>
            {suggestions.map((s) => (
              <ListItemButton key={s} onClick={() => handleSelect(s)}>
                <ListItemText primary={s} />
              </ListItemButton>
            ))}
          </List>
        </Box>
      </Popover>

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
