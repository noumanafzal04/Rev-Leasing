import React, { useState, useEffect, useRef } from 'react';
import { Box, Slider } from '@mui/material';

export default function SliderBar({ value: initialValue, directCompetitors, benchmarkAverage }) {
    const [value] = useState(initialValue);
    const [sliderWidth, setSliderWidth] = useState(0);
    const sliderRef = useRef(null);

    const marks = [
        {
            value: directCompetitors,
            backgroundColor: '#FFB700',
            width: 16,
            height: 16,
            borderRadius: '50%',
        },
        {
            value: benchmarkAverage,
            backgroundColor: '#16A34A',
            width: 25,
            height: 15,
        },
    ];

    // Measure slider width and update on resize
    useEffect(() => {
        function updateWidth() {
            if (sliderRef.current) {
                setSliderWidth(sliderRef.current.offsetWidth);
            }
        }

        updateWidth();
        window.addEventListener('resize', updateWidth);
        return () => window.removeEventListener('resize', updateWidth);
    }, []);

    // Function to calculate left position in px for each mark
    const getLeftPosition = (markValue) => {
        // Ensure value between 0-100
        const clampedValue = Math.min(100, Math.max(0, markValue));
        // Calculate pixel position relative to slider width minus thumb width offset (~44px / 2)
        // We subtract some padding for the thumb width so the mark aligns properly on the track
        const thumbOffset = 22; // half thumb width, adjust if thumb size changes
        return (clampedValue / 100) * (sliderWidth - thumbOffset * 2) + thumbOffset;
    };

    return (
        <Box sx={{ width: '100%', position: 'relative' }}>
            <h3 className="text-black font-semibold text-5xl mb-1">
                {value}
                <span className="text-black/50 font-normal text-xl">%</span>
            </h3>

            <Box sx={{ position: 'relative', height: 40 }} ref={sliderRef}>
                <Slider
                    value={value}
                    disabled
                    aria-label="Default"
                    valueLabelDisplay="on"
                    valueLabelFormat={() => `${value}%`}
                    sx={{
                        height: 10,
                        '& .MuiSlider-track': {
                            height: 10,
                            borderRadius: 5,
                            backgroundColor: '#3B82F6',
                        },
                        '& .MuiSlider-rail': {
                            height: 10,
                            borderRadius: 5,
                            backgroundColor: '#0000001F',
                        },
                        '& .MuiSlider-thumb': {
                            height: 26,
                            width: 44,
                            backgroundColor: '#3B82F6',
                            border: '1px solid #00000033',
                            borderRadius: 15,
                            '&:hover, &:focus, &:active': {
                                boxShadow: 'none',
                                outline: 'none',
                            },
                            '& .MuiSlider-valueLabel': {
                                top: '50%',
                                left: '50%',
                                transform: 'translate(-50%, -50%)',
                                backgroundColor: 'transparent',
                                color: '#fff',
                                fontSize: 14,
                                fontWeight: 400,
                                paddingTop: '4px',
                            },
                        },
                        '& .MuiSlider-mark, & .MuiSlider-markLabel': {
                            display: 'none',
                        },
                    }}
                />

                {/* Render custom mark indicators absolutely with responsive left */}
                {sliderWidth > 0 && marks.map((mark, index) => (
                    <Box
                        key={index}
                        sx={{
                            position: 'absolute',
                            left: getLeftPosition(mark.value),
                            top: '50%',
                            transform: 'translate(-50%, -60%)',
                            width: mark.width,
                            height: mark.height,
                            backgroundColor: mark.backgroundColor,
                            borderRadius: mark.borderRadius || 1,
                            border: '1px solid #00000033',
                        }}
                    />
                ))}
            </Box>
        </Box>
    );
}
