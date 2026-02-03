'use client';

// @next
import { useRouter } from 'next/navigation';

// @mui
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';

// @project
import { Translate } from '@/sections/setting/internationalization/translate';

// @assets
import { IconArrowLeft } from '@tabler/icons-react';
import { handlerBreadcrumbs } from '@/states/breadcrumbs';
import { useEffect } from 'react';

/***************************  I18N - TRANSLATE  ***************************/

export default function TranslateI18N({ language }: { language: string }) {
  const router = useRouter();

  const handleButtonClick = () => {
    router.back();
  };

  useEffect(() => {
    handlerBreadcrumbs(`/setting/internationalization/translate/${language}`, [
      { title: 'setting' },
      { title: 'internationalization', url: '/setting/internationalization' },
      { title: 'brand' }
    ]);
    // eslint-disable-next-line
  }, []);

  return (
    <Stack sx={{ gap: { xs: 3, md: 4 } }}>
      <Stack direction="row" sx={{ justifyContent: 'space-between' }}>
        <Stack direction="row" sx={{ gap: 1.5, alignItems: 'center' }}>
          <IconButton onClick={handleButtonClick} color="secondary" variant="outlined">
            <IconArrowLeft />
          </IconButton>
          <Typography variant="h6" sx={{ textTransform: 'capitalize' }}>
            {language}
          </Typography>
        </Stack>
        <Stack direction={'row'} sx={{ gap: 1.5, alignItems: 'center' }}>
          <Button variant="contained" sx={{ borderColor: 'text.Divider' }}>
            Save
          </Button>
        </Stack>
      </Stack>

      <Translate language={language} />
    </Stack>
  );
}
