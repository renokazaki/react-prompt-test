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
  Divider,
  Chip,
} from "@mui/material";
import SendIcon from "@mui/icons-material/Send";
import PlaceIcon from "@mui/icons-material/Place";
import RouterIcon from "@mui/icons-material/Router";
import TuneIcon from "@mui/icons-material/Tune";

const REGIONS = [
  "東京都北区赤羽",
  "東京都新宿区西新宿",
  "大阪府大阪市北区",
  "愛知県名古屋市中区",
];

const DEVICES = ["CS-SW", "CS-RT", "OLT", "BAS", "L2-SW"];

export default function Design8_SidePanel() {
  const [region, setRegion] = useState("東京都北区赤羽");
  const [device, setDevice] = useState("CS-SW");
  const [snackOpen, setSnackOpen] = useState(false);

  const prompt = `${region}周辺${device}で発生している障害について整理して対応内容を教えて`;

  return (
    <Paper elevation={3} sx={{ p: 3 }}>
      <Typography variant="subtitle2" color="text.secondary" gutterBottom>
        案8: サイドパネル（左右分割）
      </Typography>
      <Typography variant="caption" color="text.secondary" sx={{ mb: 2, display: "block" }}>
        左にパラメータ設定、右にプロンプトプレビュー。設定変更と結果確認を同時に行えます。
      </Typography>

      <Box sx={{ display: "flex", gap: 2, minHeight: 200 }}>
        {/* Left panel - parameters */}
        <Box
          sx={{
            flex: "0 0 220px",
            p: 2,
            bgcolor: "grey.50",
            borderRadius: 1,
            border: "1px solid",
            borderColor: "grey.200",
          }}
        >
          <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 2 }}>
            <TuneIcon fontSize="small" color="action" />
            <Typography variant="body2" fontWeight="bold">パラメータ</Typography>
          </Box>

          <Box sx={{ mb: 2 }}>
            <Box sx={{ display: "flex", alignItems: "center", gap: 0.5, mb: 0.5 }}>
              <PlaceIcon sx={{ fontSize: 14, color: "error.main" }} />
              <Typography variant="caption" fontWeight="bold">地域名</Typography>
            </Box>
            <Autocomplete
              freeSolo
              options={REGIONS}
              value={region}
              onInputChange={(_, v) => setRegion(v)}
              renderInput={(params) => (
                <TextField {...params} size="small" placeholder="地域を入力" />
              )}
              size="small"
            />
          </Box>

          <Box>
            <Box sx={{ display: "flex", alignItems: "center", gap: 0.5, mb: 0.5 }}>
              <RouterIcon sx={{ fontSize: 14, color: "primary.main" }} />
              <Typography variant="caption" fontWeight="bold">装置名</Typography>
            </Box>
            <Autocomplete
              freeSolo
              options={DEVICES}
              value={device}
              onInputChange={(_, v) => setDevice(v)}
              renderInput={(params) => (
                <TextField {...params} size="small" placeholder="装置を入力" />
              )}
              size="small"
            />
          </Box>
        </Box>

        <Divider orientation="vertical" flexItem />

        {/* Right panel - preview */}
        <Box sx={{ flex: 1, display: "flex", flexDirection: "column" }}>
          <Typography variant="caption" color="text.secondary" sx={{ mb: 1 }}>
            プロンプトプレビュー
          </Typography>
          <Box
            sx={{
              flex: 1,
              p: 2,
              bgcolor: "#f5f5f5",
              borderRadius: 1,
              border: "1px solid",
              borderColor: "grey.200",
              fontSize: 14,
              lineHeight: 1.8,
            }}
          >
            <Chip label={region} size="small" color="error" variant="outlined" sx={{ mr: 0.5 }} />
            <Typography component="span" sx={{ fontSize: 14 }}>周辺</Typography>
            <Chip label={device} size="small" color="primary" variant="outlined" sx={{ mx: 0.5 }} />
            <Typography component="span" sx={{ fontSize: 14 }}>
              で発生している障害について整理して対応内容を教えて
            </Typography>
          </Box>

          <Box sx={{ mt: 2, display: "flex", justifyContent: "flex-end" }}>
            <Button variant="contained" endIcon={<SendIcon />} onClick={() => setSnackOpen(true)} size="small">
              解析実行
            </Button>
          </Box>
        </Box>
      </Box>

      <Snackbar open={snackOpen} autoHideDuration={2000} onClose={() => setSnackOpen(false)}>
        <Alert severity="success" onClose={() => setSnackOpen(false)}>送信: {prompt}</Alert>
      </Snackbar>
    </Paper>
  );
}
