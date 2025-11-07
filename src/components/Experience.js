import React from 'react';
import { Box, Container, Typography, Paper, Grid } from '@mui/material';

const Experience = () => {
  const experiences = [
    {
      year: '2023 - Presente',
      title: 'Desarrollador Full Stack Senior',
      company: 'Tech Company Inc.',
      description: 'Desarrollo de aplicaciones web escalables usando React, Node.js y MongoDB. Liderazgo de equipo de 5 desarrolladores.',
      type: 'work',
    },
    {
      year: '2021 - 2023',
      title: 'Desarrollador Frontend',
      company: 'Digital Solutions Ltd.',
      description: 'Creación de interfaces de usuario modernas y responsivas. Implementación de mejores prácticas de UX/UI.',
      type: 'work',
    },
    {
      year: '2019 - 2021',
      title: 'Desarrollador Junior',
      company: 'StartUp Innovadora',
      description: 'Desarrollo de features para aplicaciones web. Colaboración en proyectos ágiles con metodología Scrum.',
      type: 'work',
    },
    {
      year: '2015 - 2019',
      title: 'Ingeniería en Sistemas',
      company: 'Universidad Tecnológica',
      description: 'Licenciatura en Ingeniería de Sistemas con especialización en desarrollo web y bases de datos.',
      type: 'education',
    },
  ];

  return (
    <Box
      id="experience"
      sx={{
        py: 10,
        bgcolor: 'white',
      }}
    >
      <Container maxWidth="lg">
        <Typography
          variant="h2"
          sx={{
            textAlign: 'center',
            mb: 2,
            fontWeight: 700,
            color: '#333',
          }}
        >
          Experiencia & Educación
        </Typography>
        <Typography
          variant="body1"
          sx={{
            textAlign: 'center',
            mb: 6,
            color: '#666',
            fontSize: '1.1rem',
          }}
        >
          Mi trayectoria profesional y académica
        </Typography>

        <Box sx={{ position: 'relative' }}>
          {/* Timeline line */}
          <Box
            sx={{
              position: 'absolute',
              left: { xs: '20px', md: '50%' },
              top: 0,
              bottom: 0,
              width: '2px',
              bgcolor: '#667eea',
              transform: { md: 'translateX(-50%)' },
            }}
          />

          {experiences.map((exp, index) => (
            <Box
              key={index}
              sx={{
                position: 'relative',
                mb: 4,
                pl: { xs: '60px', md: 0 },
              }}
            >
              <Grid container spacing={2}>
                <Grid
                  item
                  xs={12}
                  md={6}
                  sx={{
                    textAlign: { md: index % 2 === 0 ? 'right' : 'left' },
                    order: { md: index % 2 === 0 ? 1 : 2 },
                  }}
                >
                  <Paper
                    elevation={3}
                    sx={{
                      p: 3,
                      bgcolor: exp.type === 'work' ? '#f8f9ff' : '#fff8f0',
                      border: `2px solid ${exp.type === 'work' ? '#667eea' : '#ff9800'}`,
                      transition: 'all 0.3s ease',
                      '&:hover': {
                        transform: 'translateY(-5px)',
                        boxShadow: '0 12px 24px rgba(0,0,0,0.15)',
                      },
                    }}
                  >
                    <Typography
                      variant="caption"
                      sx={{
                        color: exp.type === 'work' ? '#667eea' : '#ff9800',
                        fontWeight: 700,
                        fontSize: '0.9rem',
                        display: 'block',
                        mb: 1,
                      }}
                    >
                      {exp.year}
                    </Typography>
                    <Typography
                      variant="h6"
                      sx={{
                        fontWeight: 600,
                        color: '#333',
                        mb: 0.5,
                      }}
                    >
                      {exp.title}
                    </Typography>
                    <Typography
                      variant="subtitle1"
                      sx={{
                        color: exp.type === 'work' ? '#667eea' : '#ff9800',
                        fontWeight: 500,
                        mb: 1.5,
                      }}
                    >
                      {exp.company}
                    </Typography>
                    <Typography
                      variant="body2"
                      sx={{
                        color: '#666',
                        lineHeight: 1.6,
                      }}
                    >
                      {exp.description}
                    </Typography>
                  </Paper>
                </Grid>
                <Grid
                  item
                  xs={12}
                  md={6}
                  sx={{
                    order: { md: index % 2 === 0 ? 2 : 1 },
                  }}
                />
              </Grid>

              {/* Timeline dot */}
              <Box
                sx={{
                  position: 'absolute',
                  left: { xs: '11px', md: '50%' },
                  top: '20px',
                  width: '20px',
                  height: '20px',
                  borderRadius: '50%',
                  bgcolor: exp.type === 'work' ? '#667eea' : '#ff9800',
                  border: '3px solid white',
                  boxShadow: '0 0 0 3px rgba(102, 126, 234, 0.2)',
                  transform: { md: 'translateX(-50%)' },
                  zIndex: 1,
                }}
              />
            </Box>
          ))}
        </Box>
      </Container>
    </Box>
  );
};

export default Experience;
