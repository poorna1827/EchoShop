import { Box, Typography, useMediaQuery, useTheme } from "@mui/material";
import Slider from 'react-slick';


export default function HomePage() {
    const theme = useTheme();
    const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

    const settings = {
        dots: true,
        infinite: true,
        autoplay: true,
        autoplaySpeed: 1500,
        speed: 500,
        slidesToShow: 1,
        slidesToScroll: 1
    };

    return (
        <>
            <Box
                display='flex'
                flexDirection={isMobile ? 'column' : 'row'}
                justifyContent='center'
                alignItems='center'
                sx={{ p: { xs: 2, md: 1 }, textAlign: isMobile ? 'center' : 'left' }}
            >
                <Box sx={{ pr: isMobile ? 0 : 1, mb: isMobile ? 2 : 0 }}>
                    <Typography variant={isMobile ? 'h5' : 'h4'}>
                        Where premium quality meets effortless shopping
                    </Typography>
                </Box>

                <img
                    src="/images/favicon.ico"
                    alt="hero"
                    style={{
                        width: isMobile ? '10%' : '5%',
                        maxHeight: 100,
                        paddingTop: 0
                    }}
                />


            </Box>
            <Slider {...settings}>
                <div>
                    <img src="/images/home1.png" alt="hero" style={{ display: 'block', width: '100%', maxHeight: 500, objectFit: 'cover' }} />
                </div>
                <div>
                    <img src="/images/home2.png" alt="hero" style={{ display: 'block', width: '100%', maxHeight: 500, objectFit: 'contain', margin: '0 auto' }} />
                </div>
                <div>
                    <img src="/images/home3.png" alt="hero" style={{ display: 'block', width: '100%', maxHeight: 500, objectFit: 'cover' }} />
                </div>
            </Slider>

        </>
    )
}
