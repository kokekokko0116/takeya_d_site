'use client';

import { useState } from 'react';
import {
  Container,
  Typography,
  Box,
  Grid,
  Paper,
  TextField,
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
  phone: string;
  email: string;
  property_address: string;
  property_type: string;
  property_size: string;
  contract_type: string;
  message: string;
  agreedToPolicy: boolean;
}

const initialFormData: FormData = {
  name: '',
  phone: '',
  email: '',
  property_address: '',
  property_type: '',
  property_size: '',
  contract_type: '',
  message: '',
  agreedToPolicy: false,
};

export default function PropertyForm() {
  const [formData, setFormData] = useState<FormData>(initialFormData);
  const [errors, setErrors] = useState<Partial<Record<keyof FormData, string>>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === 'agreedToPolicy' ? !prev.agreedToPolicy : value,
    }));
    if (errors[name as keyof FormData]) {
      setErrors((prev) => {
        const newErrors = { ...prev };
        delete newErrors[name as keyof FormData];
        return newErrors;
      });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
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
              mb: 4,
            }}
          >
            応募フォーム
          </Typography>
        </FadeIn>

        <Paper elevation={3} sx={{ p: { xs: 3, md: 4 } }}>
          <form onSubmit={handleSubmit}>
            <Grid container spacing={3}>
              <Grid size={{ xs: 12, sm: 6 }}>
                <TextField
                  required
                  fullWidth
                  label="お名前"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  variant="outlined"
                />
              </Grid>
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
                />
              </Grid>
              <Grid size={{ xs: 12 }}>
                <TextField
                  required
                  fullWidth
                  label="メールアドレス"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  variant="outlined"
                />
              </Grid>
              <Grid size={{ xs: 12 }}>
                <TextField
                  required
                  fullWidth
                  label="物件所在地"
                  name="property_address"
                  value={formData.property_address}
                  onChange={handleChange}
                  variant="outlined"
                />
              </Grid>
              <Grid size={{ xs: 12, sm: 6 }}>
                <TextField
                  required
                  fullWidth
                  label="物件種別"
                  name="property_type"
                  value={formData.property_type}
                  onChange={handleChange}
                  variant="outlined"
                />
              </Grid>
              <Grid size={{ xs: 12, sm: 6 }}>
                <TextField
                  required
                  fullWidth
                  label="物件面積"
                  name="property_size"
                  value={formData.property_size}
                  onChange={handleChange}
                  variant="outlined"
                />
              </Grid>
              <Grid size={{ xs: 12 }}>
                <TextField
                  required
                  fullWidth
                  label="契約形態"
                  name="contract_type"
                  value={formData.contract_type}
                  onChange={handleChange}
                  variant="outlined"
                />
              </Grid>
              <Grid size={{ xs: 12 }}>
                <TextField
                  fullWidth
                  label="備考"
                  name="message"
                  multiline
                  rows={4}
                  value={formData.message}
                  onChange={handleChange}
                  variant="outlined"
                />
              </Grid>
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
              </Grid>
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
      </Container>
    </Box>
  );
}

