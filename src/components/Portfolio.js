import React from 'react';
import { Box, Container, Typography, Grid, Card, CardContent, CardActions, Button, Chip } from '@mui/material';

const Portfolio = () => {
  const projects = [
    {
      title: 'E-Commerce Platform',
      description: 'Plataforma de comercio electrónico completa con carrito de compras, pasarela de pagos y panel de administración.',
      technologies: ['React', 'Node.js', 'MongoDB', 'Stripe'],
      github: 'https://github.com/tuusuario/proyecto1',
      demo: 'https://demo-proyecto1.com',
    },
    {
      title: 'Task Management App',
      description: 'Aplicación de gestión de tareas con funcionalidades de colaboración en tiempo real y notificaciones.',
      technologies: ['React', 'Redux', 'Firebase', 'Material-UI'],
      github: 'https://github.com/tuusuario/proyecto2',
      demo: 'https://demo-proyecto2.com',
    },
    {
      title: 'Weather Dashboard',
      description: 'Dashboard del clima con pronósticos detallados, mapas interactivos y alertas meteorológicas.',
      technologies: ['JavaScript', 'API REST', 'Chart.js', 'CSS3'],
      github: 'https://github.com/tuusuario/proyecto3',
      demo: 'https://demo-proyecto3.com',
    },
    {
      title: 'Blog Personal',
      description: 'Blog con sistema de comentarios, categorías, búsqueda avanzada y editor de contenido enriquecido.',
      technologies: ['React', 'Express', 'PostgreSQL', 'JWT'],
      github: 'https://github.com/tuusuario/proyecto4',
      demo: 'https://demo-proyecto4.com',
    },
    {
      title: 'Portfolio Generator',
      description: 'Herramienta para crear portafolios personalizados con plantillas prediseñadas y exportación a HTML.',
      technologies: ['React', 'TypeScript', 'Tailwind CSS'],
      github: 'https://github.com/tuusuario/proyecto5',
      demo: 'https://demo-proyecto5.com',
    },
    {
      title: 'Chat Application',
      description: 'Aplicación de chat en tiempo real con salas privadas, emojis y compartir archivos.',
      technologies: ['React', 'Socket.io', 'Node.js', 'Redis'],
      github: 'https://github.com/tuusuario/proyecto6',
      demo: 'https://demo-proyecto6.com',
    },
  ];

  return (
    <Box
      id="projects"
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
            mb: 2,
            fontWeight: 700,
            color: '#333',
          }}
        >
          Proyectos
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
          Algunos de mis trabajos recientes
        </Typography>

        <Grid container spacing={4}>
          {projects.map((project, index) => (
            <Grid item xs={12} sm={6} md={4} key={index}>
              <Card
                sx={{
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  transition: 'all 0.3s ease',
                  '&:hover': {
                    transform: 'translateY(-10px)',
                    boxShadow: '0 12px 24px rgba(0,0,0,0.15)',
                  },
                }}
              >
                <CardContent sx={{ flexGrow: 1 }}>
                  <Typography
                    variant="h5"
                    sx={{
                      mb: 2,
                      fontWeight: 600,
                      color: '#667eea',
                    }}
                  >
                    {project.title}
                  </Typography>
                  <Typography
                    variant="body2"
                    sx={{
                      mb: 2,
                      color: '#666',
                      lineHeight: 1.6,
                    }}
                  >
                    {project.description}
                  </Typography>
                  <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                    {project.technologies.map((tech, techIndex) => (
                      <Chip
                        key={techIndex}
                        label={tech}
                        size="small"
                        sx={{
                          bgcolor: '#e8eaf6',
                          color: '#667eea',
                          fontWeight: 500,
                        }}
                      />
                    ))}
                  </Box>
                </CardContent>
                <CardActions sx={{ p: 2, pt: 0 }}>
                  <Button
                    size="small"
                    sx={{
                      color: '#667eea',
                      '&:hover': {
                        bgcolor: '#e8eaf6',
                      },
                    }}
                    href={project.github}
                    target="_blank"
                  >
                    GitHub
                  </Button>
                  <Button
                    size="small"
                    sx={{
                      color: '#667eea',
                      '&:hover': {
                        bgcolor: '#e8eaf6',
                      },
                    }}
                    href={project.demo}
                    target="_blank"
                  >
                    Demo
                  </Button>
                </CardActions>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
};

export default Portfolio;
