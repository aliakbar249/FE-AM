import { useEffect, useRef, useState } from 'react';
import { Box, Typography, Stack } from '@mui/material';

import firstImage from '../../../src/assets/first.jpg';
import secondImage from '../../../src/assets/second.png';
import thirdImage from '../../../src/assets/third.png';

const slides = [
  {
    title: 'Track Assets with Confidence',
    text: 'Stay on top of your equipment, tools, and facilities. Facilify keeps your assets organized and accessible across locations.',
    image: secondImage,
    color: '#DFE8F7'
  },
  {
    title: 'Simplify Work Orders & Maintenance',
    text: 'From reactive tasks to preventive maintenance, Facilify helps you manage and monitor all your work orders in one place.',
    image: thirdImage,
    color: '#F1F0E7'
  },

  {
    title: 'Your Operations at a Glance',
    text: 'Get a bird’s-eye view of your operations with our smart dashboard. Visualize performance, spot issues, and make faster decisions.',
    image: firstImage,
    color: '#ECF4FF'
  }
];

export default function Feature() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [fade, setFade] = useState(true);
  const intervalRef = useRef(null);

  useEffect(() => {
    startAutoSlide();
    return () => stopAutoSlide();
  }, []);

  const startAutoSlide = () => {
    intervalRef.current = setInterval(() => {
      triggerSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
  };

  const stopAutoSlide = () => {
    if (intervalRef.current) clearInterval(intervalRef.current);
  };

  const triggerSlide = (index) => {
    setFade(false); // fade out
    setTimeout(() => {
      setActiveIndex(index);
      setFade(true); // fade in
    }, 200);
  };

  const { title, text, image, color } = slides[activeIndex];

  return (
    <Box
      sx={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'space-between',
        bgcolor: 'white',
        paddingY: 0,
        // paddingInline: 4,
        paddingBlockEnd: 4,
        bgcolor: color
        // gap: '-80px',
      }}
      onMouseEnter={stopAutoSlide}
      onMouseLeave={startAutoSlide}
    >
      {/* Dynamic Illustration Box */}
      <Box
        component="img"
        src={image}
        alt={title}
        sx={{
          // width: 240,
          height: 520,
          objectFit: 'cover',
          // borderRadius: '%',
          mb: 3,
          width: '100%',
          opacity: fade ? 1 : 0,
          transition: 'opacity 0.4s ease-in-out'
        }}
      />

      {/* Text Content */}
      <Stack
        spacing={1}
        alignItems="center"
        textAlign="center"
        sx={{
          opacity: fade ? 1 : 0,
          transition: 'opacity 0.4s ease-in-out'
        }}
      >
        <Typography variant="h6" fontWeight="bold">
          {title}
        </Typography>
        <Typography variant="body2" color="text.secondary" maxWidth={300}>
          {text}
        </Typography>

        {/* Pagination Dots */}
        <Box display="flex" gap={1} mt={2}>
          {slides.map((_, index) => (
            <Box
              key={index}
              onClick={() => {
                stopAutoSlide();
                triggerSlide(index);
                startAutoSlide();
              }}
              sx={{
                cursor: 'pointer',
                transition: 'all 0.3s',
                width: 12,
                height: 12,
                bgcolor: activeIndex === index ? '#4b6fff' : '#ccc',
                borderRadius: '50%'
              }}
            />
          ))}
        </Box>
      </Stack>
    </Box>
  );
}
