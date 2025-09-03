import { useState } from "react";
import {
  Box,
  Typography,
  Container,
  Button,
  Grid,
  Card,
  CardContent,
  CardMedia,
} from "@mui/material";
import { Link as RouterLink } from "react-router-dom";
import FamilyRestroomIcon from "@mui/icons-material/FamilyRestroom";
import HistoryEduIcon from "@mui/icons-material/HistoryEdu";
import PhotoLibraryIcon from "@mui/icons-material/PhotoLibrary";

const HomePage = () => {
  return (
    <Box>
      {/* Hero section */}
      <Box
        sx={{
          bgcolor: "primary.main",
          color: "white",
          py: 8,
          borderRadius: 2,
          mb: 6,
          position: "relative",
          overflow: "hidden",
        }}
      >
        <Container maxWidth="lg">
          <Grid container spacing={4} alignItems="center">
            <Grid item xs={12} md={6}>
              <Typography
                component="h1"
                variant="h2"
                color="inherit"
                gutterBottom
                sx={{ fontWeight: "bold" }}
              >
                Preserve Your Family Heritage
              </Typography>
              <Typography variant="h5" color="inherit" paragraph>
                Connect with family members, build your family tree, and
                preserve memories across generations with Porompora.
              </Typography>
              <Button
                component={RouterLink}
                to="/register"
                variant="contained"
                size="large"
                sx={{
                  mt: 2,
                  bgcolor: "secondary.main",
                  "&:hover": {
                    bgcolor: "secondary.dark",
                  },
                }}
              >
                Get Started
              </Button>
            </Grid>
            <Grid item xs={12} md={6} sx={{ textAlign: "center" }}>
              <FamilyRestroomIcon sx={{ fontSize: 200, opacity: 0.8 }} />
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* Features section */}
      <Container maxWidth="lg" sx={{ mb: 6 }}>
        <Typography variant="h3" component="h2" align="center" gutterBottom>
          Features
        </Typography>
        <Typography
          variant="h5"
          align="center"
          color="text.secondary"
          paragraph
        >
          Everything you need to document and celebrate your family history
        </Typography>
        <Grid container spacing={4} sx={{ mt: 4 }}>
          <Grid item xs={12} md={4}>
            <Card sx={{ height: "100%" }} elevation={2}>
              <Box sx={{ p: 3, textAlign: "center" }}>
                <FamilyRestroomIcon color="primary" sx={{ fontSize: 60 }} />
              </Box>
              <CardContent>
                <Typography gutterBottom variant="h5" component="h3">
                  Interactive Family Tree
                </Typography>
                <Typography>
                  Create an interactive family tree that automatically updates
                  as new members join. Visualize your heritage and trace
                  relationships across generations.
                </Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} md={4}>
            <Card sx={{ height: "100%" }} elevation={2}>
              <Box sx={{ p: 3, textAlign: "center" }}>
                <HistoryEduIcon color="primary" sx={{ fontSize: 60 }} />
              </Box>
              <CardContent>
                <Typography gutterBottom variant="h5" component="h3">
                  Preserve Stories
                </Typography>
                <Typography>
                  Document important life events and stories. Keep the memory of
                  your ancestors alive through recorded anecdotes and
                  experiences.
                </Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} md={4}>
            <Card sx={{ height: "100%" }} elevation={2}>
              <Box sx={{ p: 3, textAlign: "center" }}>
                <PhotoLibraryIcon color="primary" sx={{ fontSize: 60 }} />
              </Box>
              <CardContent>
                <Typography gutterBottom variant="h5" component="h3">
                  Photo Galleries
                </Typography>
                <Typography>
                  Upload and organize family photos. Create galleries for
                  important events and milestones to preserve visual memories
                  for future generations.
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </Container>

      {/* Call to action */}
      <Container maxWidth="md" sx={{ mb: 8 }}>
        <Box
          sx={{
            bgcolor: "secondary.light",
            p: 6,
            borderRadius: 2,
            textAlign: "center",
          }}
        >
          <Typography variant="h4" component="h2" gutterBottom>
            Ready to start your family tree?
          </Typography>
          <Typography variant="h6" paragraph>
            Join Porompora today and connect with your family members.
          </Typography>
          <Button
            component={RouterLink}
            to="/register"
            variant="contained"
            size="large"
            sx={{
              bgcolor: "primary.main",
              "&:hover": {
                bgcolor: "primary.dark",
              },
            }}
          >
            Sign Up for Free
          </Button>
        </Box>
      </Container>
    </Box>
  );
};

export default HomePage;
