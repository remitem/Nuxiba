import React from 'react';
import { Box, Container, Typography, Grid, Paper, LinearProgress } from '@mui/material';

const Skills = () => {
  const skills = [
    { name: 'JavaScript / React', level: 90 },
    { name: 'HTML & CSS', level: 95 },
    { name: 'Node.js', level: 85 },
    { name: 'Python', level: 80 },
    { name: 'Git & GitHub', level: 88 },
    { name: 'SQL / Bases de Datos', level: 82 },
  ];

  const tools = [
    'React', 'Redux', 'Material-UI', 'Express.js',
    'MongoDB', 'PostgreSQL', 'Git', 'VS Code',
    'Docker', 'REST APIs', 'Webpack', 'npm/yarn'
  ];

  return (
    <Box
      id="skills"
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
            mb: 6,
            fontWeight: 700,
            color: '#333',
          }}
        >
          Habilidades
        </Typography>
        
        <Grid container spacing={4}>
          <Grid item xs={12} md={6}>
            <Typography
              variant="h5"
              sx={{
                mb: 3,
                fontWeight: 600,
                color: '#667eea',
              }}
            >
              Tecnologías Principales
            </Typography>
            {skills.map((skill, index) => (
              <Box key={index} sx={{ mb: 3 }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                  <Typography variant="body1" sx={{ fontWeight: 500, color: '#333' }}>
                    {skill.name}
                  </Typography>
                  <Typography variant="body2" sx={{ color: '#666' }}>
                    {skill.level}%
                  </Typography>
                </Box>
                <LinearProgress
                  variant="determinate"
                  value={skill.level}
                  sx={{
                    height: 8,
                    borderRadius: 4,
                    bgcolor: '#e0e0e0',
                    '& .MuiLinearProgress-bar': {
                      bgcolor: '#667eea',
                      borderRadius: 4,
                    },
                  }}
                />
              </Box>
            ))}
          </Grid>

          <Grid item xs={12} md={6}>
            <Typography
              variant="h5"
              sx={{
                mb: 3,
                fontWeight: 600,
                color: '#667eea',
              }}
            >
              Herramientas & Frameworks
            </Typography>
            <Grid container spacing={2}>
              {tools.map((tool, index) => (
                <Grid item xs={6} sm={4} key={index}>
                  <Paper
                    elevation={2}
                    sx={{
                      p: 2,
                      textAlign: 'center',
                      bgcolor: '#f8f9fa',
                      transition: 'all 0.3s ease',
                      '&:hover': {
                        transform: 'translateY(-5px)',
                        boxShadow: '0 8px 16px rgba(102, 126, 234, 0.2)',
                        bgcolor: '#667eea',
                        color: 'white',
                      },
                    }}
                  >
                    <Typography variant="body2" sx={{ fontWeight: 500 }}>
                      {tool}
                    </Typography>
                  </Paper>
                </Grid>
              ))}
            </Grid>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default Skills;
