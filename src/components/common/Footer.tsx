'use client';

import {
  Box,
  Container,
  Grid,
  Typography,
  Link as MuiLink,
  Divider,
} from '@mui/material';
import Link from 'next/link';
import PhoneIcon from '@mui/icons-material/Phone';
import EmailIcon from '@mui/icons-material/Email';
import LocationOnIcon from '@mui/icons-material/LocationOn';

const footerLinks = {
  services: [
    { label: 'これがタケヤデンキ', path: '/services/about' },
    { label: 'タケヤデンキの挑戦', path: '/services/challenge' },
    { label: '独自サービス', path: '/services/unique' },
  ],
  stores: [
    { label: '屋島店', path: '/stores/yashima' },
    { label: '高松扇町店', path: '/stores/ougimachi' },
    { label: 'さぬき志度店', path: '/stores/shido' },
    { label: 'さぬき三木店', path: '/stores/miki' },
  ],
  company: [
    { label: '会社概要', path: '/company/outline' },
    { label: '企業理念', path: '/company/vision' },
    { label: '経営戦略', path: '/company/strategy' },
  ],
  recruit: [
    { label: '採用メッセージ', path: '/recruit' },
    { label: '正社員募集', path: '/recruit/fulltime' },
    { label: 'パート・アルバイト募集', path: '/recruit/parttime' },
  ],
};

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <Box
      component="footer"
      sx={{
        backgroundColor: '#1A1A1A',
        color: '#FFFFFF',
        pt: { xs: 4, md: 6 },
        pb: { xs: 3, md: 4 },
        mt: 'auto',
      }}
    >
      <Container maxWidth="lg">
        <Grid container spacing={4}>
          {/* 会社情報 */}
          <Grid size={{ xs: 12, md: 4 }}>
            <Typography
              variant="h5"
              component="div"
              sx={{
                fontWeight: 700,
                mb: 2,
                color: 'primary.light',
              }}
            >
              タケヤ電機株式会社
            </Typography>
            <Typography variant="body2" sx={{ mb: 2, lineHeight: 1.8 }}>
              1949年の創業以来、地域の皆様と共に歩んできました。
              <br />
              お客様一人ひとりに最適な「運命の1台」をお届けします。
            </Typography>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <PhoneIcon sx={{ fontSize: '1.2rem' }} />
                <MuiLink
                  href="tel:087-843-7744"
                  sx={{
                    color: 'inherit',
                    textDecoration: 'none',
                    '&:hover': { textDecoration: 'underline' },
                  }}
                >
                  087-843-7744
                </MuiLink>
              </Box>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <LocationOnIcon sx={{ fontSize: '1.2rem' }} />
                <Typography variant="body2">
                  香川県高松市春日町
                </Typography>
              </Box>
            </Box>
          </Grid>

          {/* リンクセクション */}
          <Grid size={{ xs: 6, sm: 3, md: 2 }}>
            <Typography
              variant="h6"
              component="h3"
              sx={{ fontWeight: 600, mb: 2, fontSize: '1rem' }}
            >
              サービス
            </Typography>
            <Box component="ul" sx={{ listStyle: 'none', p: 0, m: 0 }}>
              {footerLinks.services.map((link) => (
                <Box component="li" key={link.path} sx={{ mb: 1 }}>
                  <MuiLink
                    component={Link}
                    href={link.path}
                    sx={{
                      color: 'rgba(255, 255, 255, 0.7)',
                      textDecoration: 'none',
                      fontSize: '0.875rem',
                      '&:hover': {
                        color: 'secondary.main',
                        textDecoration: 'underline',
                      },
                    }}
                  >
                    {link.label}
                  </MuiLink>
                </Box>
              ))}
            </Box>
          </Grid>

          <Grid size={{ xs: 6, sm: 3, md: 2 }}>
            <Typography
              variant="h6"
              component="h3"
              sx={{ fontWeight: 600, mb: 2, fontSize: '1rem' }}
            >
              店舗情報
            </Typography>
            <Box component="ul" sx={{ listStyle: 'none', p: 0, m: 0 }}>
              {footerLinks.stores.map((link) => (
                <Box component="li" key={link.path} sx={{ mb: 1 }}>
                  <MuiLink
                    component={Link}
                    href={link.path}
                    sx={{
                      color: 'rgba(255, 255, 255, 0.7)',
                      textDecoration: 'none',
                      fontSize: '0.875rem',
                      '&:hover': {
                        color: 'secondary.main',
                        textDecoration: 'underline',
                      },
                    }}
                  >
                    {link.label}
                  </MuiLink>
                </Box>
              ))}
            </Box>
          </Grid>

          <Grid size={{ xs: 6, sm: 3, md: 2 }}>
            <Typography
              variant="h6"
              component="h3"
              sx={{ fontWeight: 600, mb: 2, fontSize: '1rem' }}
            >
              会社案内
            </Typography>
            <Box component="ul" sx={{ listStyle: 'none', p: 0, m: 0 }}>
              {footerLinks.company.map((link) => (
                <Box component="li" key={link.path} sx={{ mb: 1 }}>
                  <MuiLink
                    component={Link}
                    href={link.path}
                    sx={{
                      color: 'rgba(255, 255, 255, 0.7)',
                      textDecoration: 'none',
                      fontSize: '0.875rem',
                      '&:hover': {
                        color: 'secondary.main',
                        textDecoration: 'underline',
                      },
                    }}
                  >
                    {link.label}
                  </MuiLink>
                </Box>
              ))}
            </Box>
          </Grid>

          <Grid size={{ xs: 6, sm: 3, md: 2 }}>
            <Typography
              variant="h6"
              component="h3"
              sx={{ fontWeight: 600, mb: 2, fontSize: '1rem' }}
            >
              採用情報
            </Typography>
            <Box component="ul" sx={{ listStyle: 'none', p: 0, m: 0 }}>
              {footerLinks.recruit.map((link) => (
                <Box component="li" key={link.path} sx={{ mb: 1 }}>
                  <MuiLink
                    component={Link}
                    href={link.path}
                    sx={{
                      color: 'rgba(255, 255, 255, 0.7)',
                      textDecoration: 'none',
                      fontSize: '0.875rem',
                      '&:hover': {
                        color: 'secondary.main',
                        textDecoration: 'underline',
                      },
                    }}
                  >
                    {link.label}
                  </MuiLink>
                </Box>
              ))}
            </Box>
          </Grid>
        </Grid>

        <Divider sx={{ my: 4, borderColor: 'rgba(255, 255, 255, 0.2)' }} />

        {/* コピーライト */}
        <Box
          sx={{
            display: 'flex',
            flexDirection: { xs: 'column', md: 'row' },
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: 2,
          }}
        >
          <Typography variant="body2" sx={{ color: 'rgba(255, 255, 255, 0.6)' }}>
            © {currentYear} タケヤ電機株式会社. All rights reserved.
          </Typography>
          <Box sx={{ display: 'flex', gap: 3 }}>
            <MuiLink
              component={Link}
              href="/contact"
              sx={{
                color: 'rgba(255, 255, 255, 0.7)',
                textDecoration: 'none',
                fontSize: '0.875rem',
                '&:hover': {
                  color: 'secondary.main',
                  textDecoration: 'underline',
                },
              }}
            >
              お問い合わせ
            </MuiLink>
            <MuiLink
              component={Link}
              href="/stores"
              sx={{
                color: 'rgba(255, 255, 255, 0.7)',
                textDecoration: 'none',
                fontSize: '0.875rem',
                '&:hover': {
                  color: 'secondary.main',
                  textDecoration: 'underline',
                },
              }}
            >
              店舗を探す
            </MuiLink>
          </Box>
        </Box>
      </Container>
    </Box>
  );
}

