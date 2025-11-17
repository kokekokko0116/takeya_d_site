'use client';

import { useState } from 'react';
import {
  Container,
  Typography,
  Box,
  Grid,
  Paper,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Button,
  FormControlLabel,
  Checkbox,
  Alert,
  AlertTitle,
  CircularProgress,
} from '@mui/material';
import Link from 'next/link';
import FormSuccess from './FormSuccess';
import FadeIn from '@/components/animations/FadeIn';

interface FormData {
  name: string;
  furigana: string;
  phone: string;
  email: string;
  category: string;
  message: string;
  agreedToPolicy: boolean;
}

const initialFormData: FormData = {
  name: '',
  furigana: '',
  phone: '',
  email: '',
  category: '',
  message: '',
  agreedToPolicy: false,
};

export default function ContactForm() {
  const [formData, setFormData] = useState<FormData>(initialFormData);
  const [errors, setErrors] = useState<Partial<Record<keyof FormData, string>>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement> | { target: { name: string; value: any } }
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === 'agreedToPolicy' ? !prev.agreedToPolicy : value,
    }));
    // エラーをクリア
    if (errors[name as keyof FormData]) {
      setErrors((prev) => {
        const newErrors = { ...prev };
        delete newErrors[name as keyof FormData];
        return newErrors;
      });
    }
  };

  const validateForm = (): boolean => {
    const newErrors: Partial<Record<keyof FormData, string>> = {};

    if (!formData.name.trim()) {
      newErrors.name = 'お名前を入力してください';
    }

    if (!formData.furigana.trim()) {
      newErrors.furigana = 'フリガナを入力してください';
    }

    const phoneRegex = /^0\d{1,4}-\d{1,4}-\d{4}$/;
    if (!formData.phone.trim()) {
      newErrors.phone = '電話番号を入力してください';
    } else if (!phoneRegex.test(formData.phone)) {
      newErrors.phone = '正しい電話番号を入力してください（例: 090-1234-5678）';
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim()) {
      newErrors.email = 'メールアドレスを入力してください';
    } else if (!emailRegex.test(formData.email)) {
      newErrors.email = '正しいメールアドレスを入力してください';
    }

    if (!formData.category) {
      newErrors.category = 'お問い合わせ種別を選択してください';
    }

    if (!formData.message.trim()) {
      newErrors.message = 'お問い合わせ内容を入力してください';
    } else if (formData.message.length < 10) {
      newErrors.message = '10文字以上入力してください';
    }

    if (!formData.agreedToPolicy) {
      newErrors.agreedToPolicy = 'プライバシーポリシーに同意してください';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);

    // 実際の実装では、ここでAPIを呼び出します
    // 今回はシミュレーション
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      setFormData(initialFormData);
    }, 2000);
  };

  if (isSuccess) {
    return <FormSuccess onReset={() => setIsSuccess(false)} />;
  }

  return (
    <Box
      component="section"
      sx={{
        py: { xs: 6, md: 8 },
        backgroundColor: '#FFFFFF',
      }}
    >
      <Container maxWidth="md">
        <FadeIn delay={0.1}>
          <Typography
            variant="h2"
            component="h2"
            align="center"
            sx={{
              fontSize: { xs: '2rem', md: '2.5rem' },
              fontWeight: 700,
              mb: 2,
            }}
          >
            メールでのお問い合わせ
          </Typography>
        </FadeIn>
        <FadeIn delay={0.2} direction="up">
          <Typography
            variant="body1"
            align="center"
            sx={{
              color: 'text.secondary',
              mb: 4,
              fontSize: { xs: '1rem', md: '1.125rem' },
            }}
          >
            以下のフォームからお問い合わせください
          </Typography>
        </FadeIn>

        <Paper elevation={3} sx={{ p: { xs: 3, md: 4 } }}>
          <form onSubmit={handleSubmit}>
            <Grid container spacing={3}>
              {/* お名前 */}
              <Grid size={{ xs: 12, sm: 6 }}>
                <TextField
                  required
                  fullWidth
                  label="お名前"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  variant="outlined"
                  error={!!errors.name}
                  helperText={errors.name}
                />
              </Grid>

              {/* フリガナ */}
              <Grid size={{ xs: 12, sm: 6 }}>
                <TextField
                  required
                  fullWidth
                  label="フリガナ"
                  name="furigana"
                  value={formData.furigana}
                  onChange={handleChange}
                  variant="outlined"
                  error={!!errors.furigana}
                  helperText={errors.furigana}
                />
              </Grid>

              {/* 電話番号 */}
              <Grid size={{ xs: 12, sm: 6 }}>
                <TextField
                  required
                  fullWidth
                  label="電話番号"
                  name="phone"
                  type="tel"
                  value={formData.phone}
                  onChange={handleChange}
                  variant="outlined"
                  placeholder="090-1234-5678"
                  error={!!errors.phone}
                  helperText={errors.phone}
                />
              </Grid>

              {/* メールアドレス */}
              <Grid size={{ xs: 12, sm: 6 }}>
                <TextField
                  required
                  fullWidth
                  label="メールアドレス"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  variant="outlined"
                  error={!!errors.email}
                  helperText={errors.email}
                />
              </Grid>

              {/* お問い合わせ種別 */}
              <Grid size={{ xs: 12 }}>
                <FormControl fullWidth error={!!errors.category}>
                  <InputLabel>お問い合わせ種別</InputLabel>
                  <Select
                    value={formData.category}
                    label="お問い合わせ種別"
                    name="category"
                    onChange={(e) =>
                      handleChange({
                        target: { name: 'category', value: e.target.value },
                      } as any)
                    }
                  >
                    <MenuItem value="商品について">商品について</MenuItem>
                    <MenuItem value="修理・点検">修理・点検</MenuItem>
                    <MenuItem value="リフォーム">リフォーム</MenuItem>
                    <MenuItem value="その他">その他</MenuItem>
                  </Select>
                  {errors.category && (
                    <Typography variant="caption" color="error" sx={{ mt: 0.5, ml: 1.75 }}>
                      {errors.category}
                    </Typography>
                  )}
                </FormControl>
              </Grid>

              {/* お問い合わせ内容 */}
              <Grid size={{ xs: 12 }}>
                <TextField
                  required
                  fullWidth
                  label="お問い合わせ内容"
                  name="message"
                  multiline
                  rows={6}
                  value={formData.message}
                  onChange={handleChange}
                  variant="outlined"
                  placeholder="お問い合わせ内容を詳しくご記入ください"
                  error={!!errors.message}
                  helperText={errors.message}
                />
              </Grid>

              {/* プライバシーポリシー */}
              <Grid size={{ xs: 12 }}>
                <FormControlLabel
                  control={
                    <Checkbox
                      checked={formData.agreedToPolicy}
                      onChange={handleChange}
                      name="agreedToPolicy"
                      color="primary"
                    />
                  }
                  label={
                    <Typography variant="body2">
                      <Link href="/privacy" underline="hover" style={{ color: 'inherit' }}>
                        プライバシーポリシー
                      </Link>
                      に同意する
                    </Typography>
                  }
                />
                {errors.agreedToPolicy && (
                  <Typography variant="caption" color="error" sx={{ display: 'block', mt: 0.5, ml: 2 }}>
                    {errors.agreedToPolicy}
                  </Typography>
                )}
              </Grid>

              {/* 送信ボタン */}
              <Grid size={{ xs: 12 }}>
                <Button
                  type="submit"
                  variant="contained"
                  color="primary"
                  size="large"
                  fullWidth
                  disabled={!formData.agreedToPolicy || isSubmitting}
                  sx={{ py: 1.5 }}
                >
                  {isSubmitting ? (
                    <CircularProgress size={24} color="inherit" />
                  ) : (
                    '送信する'
                  )}
                </Button>
              </Grid>
            </Grid>
          </form>
        </Paper>

        {/* 注意事項 */}
        <Alert severity="info" sx={{ mt: 3 }}>
          <AlertTitle>ご注意</AlertTitle>
          • 回答までに2〜3営業日いただく場合がございます。
          <br />
          • お急ぎの場合は、お電話でのお問い合わせをお願いいたします。
        </Alert>
      </Container>
    </Box>
  );
}

