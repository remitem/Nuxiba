import React from 'react';
import { Box, Container, Typography, Grid, Paper, Button } from '@mui/material';

const Contact = () => {
  const contactInfo = [
    {
      icon: '📧',
      title: 'Email',
      value: 'tuemail@ejemplo.com',
      link: 'mailto:tuemail@ejemplo.com',
    },
    {
      icon: '💼',
      title: 'LinkedIn',
      value: 'linkedin.com/in/tuusuario',
      link: 'https://linkedin.com/in/tuusuario',
    },
    {
      icon: '🐙',
      title: 'GitHub',
      value: 'github.com/tuusuario',
      link: 'https://github.com/tuusuario',
    },
    {
      icon: '🐦',
      title: 'Twitter',
      value: '@tuusuario',
      link: 'https://twitter.com/tuusuario',
    },
  ];

  return (
    <Box
      id="contact"
      sx={{
        py: 10,
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        color: 'white',
      }}
    >
      <Container maxWidth="lg">
        <Typography
          variant="h2"
          sx={{
            textAlign: 'center',
            mb: 2,
            fontWeight: 700,
          }}
        >
          Contacto
        </Typography>
        <Typography
          variant="body1"
          sx={{
            textAlign: 'center',
            mb: 6,
            fontSize: '1.1rem',
            opacity: 0.9,
          }}
        >
          ¿Tienes un proyecto en mente? ¡Hablemos!
        </Typography>

        <Grid container spacing={3} sx={{ mb: 6 }}>
          {contactInfo.map((info, index) => (
            <Grid item xs={12} sm={6} md={3} key={index}>
              <Paper
                elevation={3}
                sx={{
                  p: 3,
                  textAlign: 'center',
                  bgcolor: 'rgba(255, 255, 255, 0.95)',
                  transition: 'all 0.3s ease',
                  '&:hover': {
                    transform: 'translateY(-5px)',
                    boxShadow: '0 12px 24px rgba(0,0,0,0.2)',
                  },
                }}
              >
                <Typography variant="h3" sx={{ mb: 1 }}>
                  {info.icon}
                </Typography>
                <Typography
                  variant="h6"
                  sx={{
                    mb: 1,
                    fontWeight: 600,
                    color: '#667eea',
                  }}
                >
                  {info.title}
                </Typography>
                <Typography
                  variant="body2"
                  sx={{
                    color: '#666',
                    wordBreak: 'break-word',
                  }}
                >
                  <a
                    href={info.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      color: '#666',
                      textDecoration: 'none',
                    }}
                  >
                    {info.value}
                  </a>
                </Typography>
              </Paper>
            </Grid>
          ))}
        </Grid>

        <Box sx={{ textAlign: 'center' }}>
          <Typography
            variant="h5"
            sx={{
              mb: 3,
              fontWeight: 600,
            }}
          >
            ¿Listo para trabajar juntos?
          </Typography>
          <Button
            variant="contained"
            size="large"
            sx={{
              bgcolor: 'white',
              color: '#667eea',
              px: 4,
              py: 1.5,
              fontSize: '1.1rem',
              '&:hover': {
                bgcolor: '#f0f0f0',
                transform: 'translateY(-2px)',
                boxShadow: '0 8px 16px rgba(0,0,0,0.2)',
              },
              transition: 'all 0.3s ease',
            }}
            href="mailto:tuemail@ejemplo.com"
          >
            Enviar Mensaje
          </Button>
        </Box>

        <Box
          sx={{
            mt: 8,
            pt: 4,
            borderTop: '1px solid rgba(255,255,255,0.2)',
            textAlign: 'center',
          }}
        >
          <Typography variant="body2" sx={{ opacity: 0.8 }}>
            © {new Date().getFullYear()} Tu Nombre. Todos los derechos reservados.
          </Typography>
          <Typography variant="body2" sx={{ opacity: 0.8, mt: 1 }}>
            Hecho con ❤️ usando React y Material-UI
          </Typography>
        </Box>
      </Container>
    </Box>
  );
};

export default Contact;
