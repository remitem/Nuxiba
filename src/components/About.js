import React from 'react';
import { Box, Container, Typography, Grid, Paper } from '@mui/material';

const About = () => {
  return (
    <Box
      id="about"
      sx={{
        py: 10,
        bgcolor: '#f5f5f5',
      }}
    >
      <Container maxWidth="lg">
        <Typography
          variant="h2"
          sx={{
            textAlign: 'center',
            mb: 6,
            fontWeight: 700,
            color: '#333',
          }}
        >
          Sobre Mí
        </Typography>
        <Grid container spacing={4}>
          <Grid item xs={12} md={6}>
            <Typography
              variant="body1"
              sx={{
                fontSize: '1.1rem',
                lineHeight: 1.8,
                color: '#555',
                mb: 3,
              }}
            >
              Soy un desarrollador apasionado por la tecnología y la innovación. 
              Me encanta crear aplicaciones web que no solo funcionen bien, sino que 
              también ofrezcan una experiencia de usuario excepcional.
            </Typography>
            <Typography
              variant="body1"
              sx={{
                fontSize: '1.1rem',
                lineHeight: 1.8,
                color: '#555',
              }}
            >
              Con experiencia en desarrollo full stack, disfruto trabajando tanto en 
              el frontend como en el backend, siempre buscando las mejores soluciones 
              para cada proyecto.
            </Typography>
          </Grid>
          <Grid item xs={12} md={6}>
            <Paper
              elevation={3}
              sx={{
                p: 4,
                bgcolor: 'white',
                borderRadius: 2,
              }}
            >
              <Typography variant="h5" sx={{ mb: 3, fontWeight: 600, color: '#667eea' }}>
                Datos Rápidos
              </Typography>
              <Box sx={{ mb: 2 }}>
                <Typography variant="body1" sx={{ fontWeight: 600, color: '#333' }}>
                  📍 Ubicación:
                </Typography>
                <Typography variant="body1" sx={{ color: '#666', ml: 3 }}>
                  Tu Ciudad, País
                </Typography>
              </Box>
              <Box sx={{ mb: 2 }}>
                <Typography variant="body1" sx={{ fontWeight: 600, color: '#333' }}>
                  💼 Experiencia:
                </Typography>
                <Typography variant="body1" sx={{ color: '#666', ml: 3 }}>
                  X años en desarrollo web
                </Typography>
              </Box>
              <Box sx={{ mb: 2 }}>
                <Typography variant="body1" sx={{ fontWeight: 600, color: '#333' }}>
                  🎓 Educación:
                </Typography>
                <Typography variant="body1" sx={{ color: '#666', ml: 3 }}>
                  Tu título / Universidad
                </Typography>
              </Box>
              <Box>
                <Typography variant="body1" sx={{ fontWeight: 600, color: '#333' }}>
                  ⚡ Intereses:
                </Typography>
                <Typography variant="body1" sx={{ color: '#666', ml: 3 }}>
                  Desarrollo web, Open Source, Aprendizaje continuo
                </Typography>
              </Box>
            </Paper>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default About;
