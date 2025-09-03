import { Box, Container, Typography, Link, Grid } from "@mui/material";

const Footer = () => {
  return (
    <Box
      component="footer"
      sx={{
        py: 3,
        px: 2,
        mt: "auto",
        backgroundColor: (theme) => theme.palette.primary.main,
        color: "white",
      }}
    >
      <Container maxWidth="lg">
        <Grid container spacing={3}>
          <Grid item xs={12} md={4}>
            <Typography variant="h6" gutterBottom>
              Porompora
            </Typography>
            <Typography variant="body2">
              Preserving family heritage across generations.
            </Typography>
          </Grid>
          <Grid item xs={12} md={4}>
            <Typography variant="h6" gutterBottom>
              Quick Links
            </Typography>
            <Typography variant="body2">
              <Link href="/" color="inherit">
                Home
              </Link>
            </Typography>
            <Typography variant="body2">
              <Link href="/about" color="inherit">
                About
              </Link>
            </Typography>
            <Typography variant="body2">
              <Link href="/contact" color="inherit">
                Contact
              </Link>
            </Typography>
          </Grid>
          <Grid item xs={12} md={4}>
            <Typography variant="h6" gutterBottom>
              Legal
            </Typography>
            <Typography variant="body2">
              <Link href="/privacy" color="inherit">
                Privacy Policy
              </Link>
            </Typography>
            <Typography variant="body2">
              <Link href="/terms" color="inherit">
                Terms of Service
              </Link>
            </Typography>
          </Grid>
        </Grid>
        <Typography variant="body2" align="center" sx={{ pt: 4 }}>
          {"© "}
          {new Date().getFullYear()}
          {" Porompora. All rights reserved."}
        </Typography>
      </Container>
    </Box>
  );
};

export default Footer;
