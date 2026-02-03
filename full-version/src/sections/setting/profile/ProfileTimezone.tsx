'use client';

import { useState } from 'react';

// @mui
import Autocomplete from '@mui/material/Autocomplete';
import FormHelperText from '@mui/material/FormHelperText';
import InputLabel from '@mui/material/InputLabel';
import TextField from '@mui/material/TextField';
import Box from '@mui/material/Box';

// @third-party
import { enqueueSnackbar } from 'notistack';

// @project
import SettingCard from '@/components/cards/SettingCard';

interface Props {
  selectedTags?: string;
  setSelectedTags?: (value: string) => void;
  isDisabled?: boolean;
}

const TimeList = [
  '(GMT+05:30) Chennai,Kolkata, Mumbai, New Delhi',
  '(GMT-05:00) Eastern Time (US & Canada) - New York, Washington, D.C.',
  '(GMT-06:00) Central Time (US & Canada) - Chicago, Dallas'
];

/***************************   PROFILE - TIMEZONE  ***************************/

export default function SettingTimezoneCard({ selectedTags, setSelectedTags, isDisabled = false }: Props) {
  const [value, setValue] = useState<string>(selectedTags || '(GMT+05:30) Chennai,Kolkata, Mumbai, New Delhi');

  return (
    <SettingCard title="Timezone" caption="Set your preferred timezone for accurate timekeeping.">
      <Box sx={{ p: { xs: 2, sm: 3 } }}>
        <InputLabel>Timezone</InputLabel>
        <Autocomplete
          options={TimeList}
          value={value}
          onChange={(_event, newValue) => {
            if (typeof newValue === 'string') {
              setValue(newValue);
              if (setSelectedTags) setSelectedTags(newValue);
              enqueueSnackbar(`Timezone updated successfully.`, { variant: 'success' });
            }
          }}
          disabled={isDisabled}
          disableClearable
          renderOption={({ key: optionKey, ...optionProps }, option) => (
            <li key={optionKey} {...optionProps}>
              {option}
            </li>
          )}
          renderInput={(params) => <TextField {...params} slotProps={{ htmlInput: { ...params.inputProps, 'aria-label': 'timezone' } }} />}
          sx={{ width: 1 }}
        />
        <FormHelperText>
          This is the timezone for your account. To set the timezone for your Shopify admin, go to the General section in Settings.
        </FormHelperText>
      </Box>
    </SettingCard>
  );
}
