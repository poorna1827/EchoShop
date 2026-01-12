import {
  Typography,
  Grid,
  Paper,
  Card,
  CardContent,
  CardMedia,
  Box,
  Container,
} from "@mui/material";
import { styled } from "@mui/material/styles";

// Updated background to a cleaner, more modern grey for a tech/store vibe
const Background = styled(Box)(({ theme }) => ({
  backgroundColor: "#f4f6f8",
  padding: theme.spacing(8, 0),
  minHeight: "100vh",
}));

// Added a reusable style for the section headers
const SectionHeader = styled(Typography)(({ theme }) => ({
  fontWeight: "bold",
  color: "#2c3e50",
  marginBottom: theme.spacing(2),
}));

export default function AboutPage() {
  return (
    <Background>
      <Container maxWidth="lg">
        {/* HERO SECTION */}
        <Box sx={{ marginBottom: 6, textAlign: "center" }}>
          <Typography variant="h3" component="h1" gutterBottom sx={{ fontWeight: 700 }}>
            Welcome to EcoShop
          </Typography>
          <Typography variant="h6" color="text.secondary" sx={{ maxWidth: 700, margin: "0 auto" }}>
            From top-tier tech to timeless style, find your perfect pick for every moment of your life.
          </Typography>
        </Box>

        <Grid container spacing={4} alignItems="center">
          {/* WHO WE ARE */}
          <Grid item xs={12} md={6}>
            <Paper elevation={0} sx={{ padding: 4, height: '100%', backgroundColor: 'transparent' }}>
              <SectionHeader variant="h4">
                Who We Are
              </SectionHeader>
              <Typography variant="body1" paragraph style={{ fontSize: '1.1rem', lineHeight: 1.7 }}>
                At EcoShop, we are more than just an online store; we are a bridge connecting you to the world's best products. 
                Founded by a diverse team of tech enthusiasts and trendsetters, our mission is to simplify your shopping experience 
                by curating a catalog that balances quality, innovation, and value.
              </Typography>
              <Typography variant="body1" style={{ fontSize: '1.1rem', lineHeight: 1.7 }}>
                Whether you are upgrading your home office, looking for the perfect gift, or refreshing your wardrobe, 
                we ensure that every item listed on our platform meets our rigorous standards.
              </Typography>
            </Paper>
          </Grid>

          {/* HERO IMAGE */}
          <Grid item xs={12} md={6}>
            <Card elevation={4} sx={{ borderRadius: 4 }}>
              <CardMedia
                component="img"
                height="350"
                // Image: A modern shopping/warehouse concept
                image="https://www.thedailyupside.com/wp-content/uploads/2024/05/amazon-warehouse-sorting-packages_05-23-24_amazon-press-center.png"
                alt="EcoShop Warehouse"
              />
            </Card>
          </Grid>

          {/* VALUE PROPS */}
          <Grid item xs={12} sx={{ mt: 4, mb: 2 }}>
            <Typography variant="h4" align="center" gutterBottom sx={{ fontWeight: "bold" }}>
              Why Shop With Us?
            </Typography>
          </Grid>

          {/* CARD 1: Premium Quality */}
          <Grid item xs={12} md={4}>
            <Card elevation={2} sx={{ height: '100%', borderRadius: 2 }}>
              <CardMedia
                component="img"
                height="200"
                // Image: High-end tech/watch
                image="https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=500&q=60"
                alt="Premium Quality"
              />
              <CardContent>
                <Typography variant="h6" gutterBottom fontWeight="bold">
                  Premium Selection
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  We partner with top global brands like Apple, Sony, and Nike to ensure 
                  you receive only authentic, high-quality products.
                </Typography>
              </CardContent>
            </Card>
          </Grid>

          {/* CARD 2: Global Variety */}
          <Grid item xs={12} md={4}>
            <Card elevation={2} sx={{ height: '100%', borderRadius: 2 }}>
              <CardMedia
                component="img"
                height="200"
                // Image: Clothing rack/variety
                image="https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=500&q=60"
                alt="Endless Variety"
              />
              <CardContent>
                <Typography variant="h6" gutterBottom fontWeight="bold">
                  Endless Variety
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Our catalog spans across 5 major categories including Electronics, Fashion, 
                  and Home & Living, giving you thousands of choices in one place.
                </Typography>
              </CardContent>
            </Card>
          </Grid>

          {/* CARD 3: Fast Shipping */}
          <Grid item xs={12} md={4}>
            <Card elevation={2} sx={{ height: '100%', borderRadius: 2 }}>
              <CardMedia
                component="img"
                height="200"
                // Image: Delivery boxes
                image="https://static.vecteezy.com/system/resources/previews/004/995/210/non_2x/fast-delivery-truck-with-lightning-inside-free-vector.jpg"
                alt="Fast Delivery"
              />
              <CardContent>
                <Typography variant="h6" gutterBottom fontWeight="bold">
                  Lightning Fast Delivery
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  With our optimized logistics network, your favorite items are shipped 
                  immediately and arrive at your doorstep safe and sound.
                </Typography>
              </CardContent>
            </Card>
          </Grid>

          {/* OUR STORY SECTION */}
          <Grid item xs={12} sx={{ marginTop: 6 }}>
            <Paper elevation={3} sx={{ padding: 6, borderRadius: 2, textAlign: 'center' }}>
              <SectionHeader variant="h4">
                Our Story
              </SectionHeader>
              <Typography variant="body1" sx={{ maxWidth: 800, margin: '0 auto', fontSize: '1.1rem' }}>
                Launched in 2024, EcoShop began with a simple idea: that shopping online should be 
                intuitive, reliable, and inspiring. What started as a small project in a garage has 
                quickly grown into a trusted marketplace serving thousands of customers daily. 
                We believe that commerce is about more than just transactions—it's about trust.
              </Typography>
            </Paper>
          </Grid>

          {/* TEAM SECTION */}
          <Grid item xs={12}>
            <Box sx={{ textAlign: "center", marginTop: 4, marginBottom: 4 }}>
              <Typography variant="h5" gutterBottom fontWeight="bold">
                Meet The Team
              </Typography>
              <Typography variant="body1" color="text.secondary" sx={{ maxWidth: 600, margin: "0 auto" }}>
                Behind EcoShop is a dedicated team of 50+ developers, logistics experts, and customer 
                success agents working around the clock to make your shopping experience seamless.
              </Typography>
            </Box>
          </Grid>
        </Grid>
      </Container>
    </Background>
  );
}