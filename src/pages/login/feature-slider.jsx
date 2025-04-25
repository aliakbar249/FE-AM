import { useEffect, useRef, useState } from 'react';
import { Box, Typography, Stack } from '@mui/material';

import firstImage from '../../../src/assets/first.png';
import secondImage from '../../../src/assets/second.png';
import thirdImage from '../../../src/assets/third.png';

const slides = [
  {
    title: 'Track Assets with Confidence',
    text: 'Stay on top of your equipment, tools, and facilities. Facilify keeps your assets organized and accessible across locations.',
    image: secondImage,
    color: '#1668B2'
  },
  {
    title: 'Simplify Work Orders & Maintenance',
    text: 'From reactive tasks to preventive maintenance, Facilify helps you manage and monitor all your work orders in one place.',
    image: thirdImage,
    color: '#1668B2'

  },

  {
    title: 'Your Operations at a Glance',
    text: 'Get a bird’s-eye view of your operations with our smart dashboard. Visualize performance, spot issues, and make faster decisions.',
    image: firstImage,
    color: '#1668B2'

  }
];

export default function Feature() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [fade, setFade] = useState(true);
  const [isPaused, setIsPaused] = useState(false);
  const timeoutRef = useRef(null);
  // const intervalRef = useRef(null);

  const clearExistingTimeout = () => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
  };

  const startSlideTimer = () => {
    clearExistingTimeout();
    timeoutRef.current = setTimeout(() => {
      fadeOutAndNextSlide();
    }, 5000);
  };


  const fadeOutAndNextSlide = () => {
    setFade(false);
    setTimeout(() => {
      setActiveIndex((prev) => (prev + 1) % slides.length);
      setFade(true);
    }, 300);
  };

  useEffect(() => {
    if (!isPaused) {
      startSlideTimer();
    }

    return clearExistingTimeout;
  }, [activeIndex, isPaused]);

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
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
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
        <Typography variant="h6" fontWeight="bold" color='white'>
          {title}
        </Typography>
        <Typography variant="body2" color='white' maxWidth={300}>
          {text}
        </Typography>

        {/* Pagination Dots */}
        <Box display="flex" gap={1} mt={2}>
          {slides.map((_, index) => (
            <Box
              key={index}
              onClick={() => {
                setIsPaused(true);
                setFade(false);
                setTimeout(() => {
                  setActiveIndex(index);
                  setFade(true);
                  setIsPaused(false);
                }, 300);
              }}
              sx={{
                cursor: 'pointer',
                transition: 'all 0.3s',
                width: 10,
                height: 10,
                bgcolor: activeIndex === index ? 'white' : '#999',
                borderRadius: '50%',
                marginTop: 1,
              }}
            />
          ))}
        </Box>
      </Stack>
    </Box>
  );
}
