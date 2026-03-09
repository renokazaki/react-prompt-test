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
  Stepper,
  Step,
  StepLabel,
  StepContent,
  Autocomplete,
} from "@mui/material";
import SendIcon from "@mui/icons-material/Send";

const REGIONS = [
  "東京都北区赤羽",
  "東京都新宿区西新宿",
  "大阪府大阪市北区",
  "愛知県名古屋市中区",
];

const DEVICES = ["CS-SW", "CS-RT", "OLT", "BAS", "L2-SW"];

export default function Design6_StepWizard() {
  const [activeStep, setActiveStep] = useState(0);
  const [region, setRegion] = useState("東京都北区赤羽");
  const [device, setDevice] = useState("CS-SW");
  const [snackOpen, setSnackOpen] = useState(false);

  const prompt = `${region}周辺${device}で発生している障害について整理して対応内容を教えて`;

  return (
    <Paper elevation={3} sx={{ p: 3 }}>
      <Typography variant="subtitle2" color="text.secondary" gutterBottom>
        案6: ステップウィザード
      </Typography>
      <Typography variant="caption" color="text.secondary" sx={{ mb: 2, display: "block" }}>
        ステッパーで順番に値を入力。初心者でも迷わずプロンプトを組み立てられます。
      </Typography>

      <Stepper activeStep={activeStep} orientation="vertical">
        <Step>
          <StepLabel>地域を選択</StepLabel>
          <StepContent>
            <Autocomplete
              freeSolo
              options={REGIONS}
              value={region}
              onInputChange={(_, v) => setRegion(v)}
              renderInput={(params) => (
                <TextField {...params} label="地域名" size="small" sx={{ mt: 1 }} />
              )}
              sx={{ maxWidth: 300 }}
            />
            <Box sx={{ mt: 1 }}>
              <Button
                variant="contained"
                size="small"
                onClick={() => setActiveStep(1)}
                disabled={!region}
              >
                次へ
              </Button>
            </Box>
          </StepContent>
        </Step>

        <Step>
          <StepLabel>装置を選択</StepLabel>
          <StepContent>
            <Autocomplete
              freeSolo
              options={DEVICES}
              value={device}
              onInputChange={(_, v) => setDevice(v)}
              renderInput={(params) => (
                <TextField {...params} label="装置名" size="small" sx={{ mt: 1 }} />
              )}
              sx={{ maxWidth: 300 }}
            />
            <Box sx={{ mt: 1, display: "flex", gap: 1 }}>
              <Button size="small" onClick={() => setActiveStep(0)}>
                戻る
              </Button>
              <Button
                variant="contained"
                size="small"
                onClick={() => setActiveStep(2)}
                disabled={!device}
              >
                次へ
              </Button>
            </Box>
          </StepContent>
        </Step>

        <Step>
          <StepLabel>確認＆送信</StepLabel>
          <StepContent>
            <Box
              sx={{
                p: 2,
                bgcolor: "grey.50",
                borderRadius: 1,
                border: "1px solid",
                borderColor: "grey.200",
                mt: 1,
              }}
            >
              <Typography variant="body2">{prompt}</Typography>
            </Box>
            <Box sx={{ mt: 1, display: "flex", gap: 1 }}>
              <Button size="small" onClick={() => setActiveStep(1)}>
                戻る
              </Button>
              <Button
                variant="contained"
                endIcon={<SendIcon />}
                size="small"
                onClick={() => {
                  setSnackOpen(true);
                  setActiveStep(0);
                }}
              >
                解析実行
              </Button>
            </Box>
          </StepContent>
        </Step>
      </Stepper>

      <Snackbar open={snackOpen} autoHideDuration={2000} onClose={() => setSnackOpen(false)}>
        <Alert severity="success" onClose={() => setSnackOpen(false)}>送信: {prompt}</Alert>
      </Snackbar>
    </Paper>
  );
}
