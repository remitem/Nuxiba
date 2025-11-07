import React from 'react';
import { Box, Container, Typography, Button } from '@mui/material';

const Hero = () => {
  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        color: 'white',
      }}
    >
      <Container maxWidth="lg">
        <Box sx={{ textAlign: 'center' }}>
          <Typography
            variant="h1"
            sx={{
              fontSize: { xs: '2.5rem', md: '4rem' },
              fontWeight: 700,
              mb: 2,
              animation: 'fadeInUp 1s ease-out',
            }}
          >
            ¡Hola! Soy Tu Nombre
          </Typography>
          <Typography
            variant="h4"
            sx={{
              fontSize: { xs: '1.2rem', md: '2rem' },
              mb: 4,
              opacity: 0.9,
              animation: 'fadeInUp 1s ease-out 0.2s backwards',
            }}
          >
            Desarrollador Full Stack | Creador de Soluciones Digitales
          </Typography>
          <Typography
            variant="body1"
            sx={{
              fontSize: { xs: '1rem', md: '1.2rem' },
              mb: 4,
              maxWidth: '600px',
              margin: '0 auto 2rem',
              opacity: 0.85,
              animation: 'fadeInUp 1s ease-out 0.4s backwards',
            }}
          >
            Apasionado por crear experiencias web increíbles y resolver problemas complejos con código elegante
          </Typography>
          <Box sx={{ animation: 'fadeInUp 1s ease-out 0.6s backwards' }}>
            <Button
              variant="contained"
              size="large"
              sx={{
                mr: 2,
                mb: { xs: 2, sm: 0 },
                bgcolor: 'white',
                color: '#667eea',
                '&:hover': {
                  bgcolor: '#f0f0f0',
                  transform: 'translateY(-2px)',
                  boxShadow: '0 8px 16px rgba(0,0,0,0.2)',
                },
                transition: 'all 0.3s ease',
              }}
              href="#projects"
            >
              Ver Proyectos
            </Button>
            <Button
              variant="outlined"
              size="large"
              sx={{
                borderColor: 'white',
                color: 'white',
                '&:hover': {
                  borderColor: 'white',
                  bgcolor: 'rgba(255,255,255,0.1)',
                  transform: 'translateY(-2px)',
                },
                transition: 'all 0.3s ease',
              }}
              href="#contact"
            >
              Contactar
            </Button>
          </Box>
        </Box>
      </Container>
    </Box>
  );
};

export default Hero;
