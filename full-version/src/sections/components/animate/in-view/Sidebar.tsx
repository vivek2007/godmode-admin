import { useState } from 'react';

// @mui
import { useTheme } from '@mui/material/styles';
import Tab from '@mui/material/Tab';
import Tabs from '@mui/material/Tabs';
import Grid from '@mui/material/Grid';

// @project
import { AnimationType } from '@/components/third-party/motion/animate/animate';
import { applyBorderWithRadius, inViewAnimations } from '../animations';

type SidebarProps = {
  onAnimationChange: (animation: AnimationType) => void;
};

/***************************  SIDEBAR - MAIN  ***************************/

export default function Sidebar({ onAnimationChange }: SidebarProps) {
  const theme = useTheme();
  const categoryNames = Object.keys(inViewAnimations);
  const [activeTab, setActiveTab] = useState(0);
  const [activeAnimation, setActiveAnimation] = useState<AnimationType>(
    inViewAnimations[categoryNames[0] as keyof typeof inViewAnimations][0] as AnimationType
  );

  const handleTabChange = (event: React.SyntheticEvent, newValue: number) => {
    setActiveTab(newValue);
    const selectedCategory = categoryNames[newValue];
    const firstAnimation = inViewAnimations[selectedCategory as keyof typeof inViewAnimations][0];
    setActiveAnimation(firstAnimation as AnimationType);
    onAnimationChange(firstAnimation as AnimationType);
  };

  const handleClick = (type: AnimationType) => {
    setActiveAnimation(type);
    onAnimationChange(type);
  };

  const selectedCategory = categoryNames[activeTab];
  const animations = inViewAnimations[selectedCategory as keyof typeof inViewAnimations];

  return (
    <Grid container sx={{ ...applyBorderWithRadius(1, theme), border: 'none', height: 1 }}>
      <Grid size={6} sx={{ pt: 1.5 }}>
        <Tabs
          value={activeTab}
          onChange={handleTabChange}
          variant="scrollable"
          scrollButtons="auto"
          aria-label="animation category tabs"
          orientation="vertical"
          textColor="primary"
          indicatorColor="primary"
        >
          {categoryNames.map((category, i) => (
            <Tab
              key={category}
              label={category}
              sx={{
                mt: 0.5,
                minHeight: 36,
                height: 36,
                fontSize: 16,
                '&.Mui-selected': { backgroundColor: 'grey.100' },
                '&:hover': { color: 'primary.main' }
              }}
            />
          ))}
        </Tabs>
      </Grid>

      <Grid size={6} sx={{ pt: 1.5 }}>
        <Tabs
          textColor="primary"
          value={activeAnimation}
          onChange={(e, newValue) => handleClick(newValue)}
          orientation="vertical"
          slotProps={{ indicator: { sx: { backgroundColor: 'transparent' } } }}
        >
          {animations.map((animation) => (
            <Tab
              key={animation}
              value={animation}
              label={animation}
              sx={{
                fontSize: 16,
                lineHeight: 1,
                minHeight: 36,
                height: 36,
                mt: 0.5,
                alignItems: 'flex-start',
                '&:hover': { color: 'primary.main' }
              }}
            />
          ))}
        </Tabs>
      </Grid>
    </Grid>
  );
}
