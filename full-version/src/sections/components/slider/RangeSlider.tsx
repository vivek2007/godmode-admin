'use client';

import { useState } from 'react';

// @mui
import Slider, { SliderProps } from '@mui/material/Slider';

/***************************  SLIDER - VALUETEXT  ***************************/

function valueLabelFormat(value: number) {
  return `${value}°C`;
}

/***************************  SLIDER - BASIC  ***************************/

export default function RangeSlider({ defaultValue, ...rest }: SliderProps & { defaultValue?: number[] }) {
  const [value, setValue] = useState<number[]>(defaultValue || [20, 37]);

  const handleChange = (event: Event, newValue: number | number[]) => {
    setValue(newValue as number[]);
  };

  return (
    <>
      <Slider
        getAriaLabel={() => 'Temperature range'}
        value={value}
        onChange={handleChange}
        valueLabelDisplay="auto"
        getAriaValueText={valueLabelFormat}
        valueLabelFormat={valueLabelFormat}
        {...rest}
      />
    </>
  );
}
