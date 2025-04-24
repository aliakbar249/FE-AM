import { useEffect, useRef, useState } from 'react';
import { Box, Typography, Stack } from '@mui/material';

import firstImage from '../../../src/assets/first.jpg';
import secondImage from '../../../src/assets/second.png';
import thirdImage from '../../../src/assets/third.png';

const slides = [
  {
    title: 'Track Performance Easily',
    text: 'View real-time charts and analytics to make data-driven decisions quickly and effectively.',
    image: firstImage
  },
  {
    title: 'Check Your Project Progress',
    text: 'Lorem ipsum dolore sit amet tristique urna, lorem sed pellentesque doloremque .',
    image: secondImage
  },
  {
    title: 'Collaborate with Teams',
    text: 'Work together with your team and monitor task completion all in one place.',
    image: thirdImage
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

  const { title, text, image } = slides[activeIndex];

  return (
    <Box
      sx={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        bgcolor: 'white',
        paddingInline: 4,
        bgcolor: 'rgb(255, 255, 255)',
        gap: '20px'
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
          height: 240,
          objectFit: 'cover',
          // borderRadius: '%',
          mb: 4,
          width: '100%',
          opacity: fade ? 1 : 0,
          transition: 'opacity 0.4s ease-in-out'
        }}
      />

      {/* Text Content */}
      <Stack spacing={2} alignItems="center" textAlign="center"
      sx={{
        opacity: fade ? 1 : 0,
        transition: 'opacity 0.4s ease-in-out',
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
                width: activeIndex === index ? 12 : 12,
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
