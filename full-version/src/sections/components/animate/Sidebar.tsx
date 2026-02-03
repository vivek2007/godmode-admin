import { useState } from 'react';

// @mui
import { useTheme } from '@mui/material/styles';
import Grid from '@mui/material/Grid';
import Tab from '@mui/material/Tab';
import Tabs from '@mui/material/Tabs';

// @project
import { applyBorderWithRadius, groupedAnimations } from './animations';
import { AnimationType } from '@/components/third-party/motion/animate/animate';

type SidebarProps = {
  onAnimationChange: (animation: AnimationType) => void;
};

/***************************  SIDEBAR - MAIN  ***************************/

export default function Sidebar({ onAnimationChange }: SidebarProps) {
  const theme = useTheme();
  const categoryNames = Object.keys(groupedAnimations);
  const [activeTab, setActiveTab] = useState(0);
  const [activeAnimation, setActiveAnimation] = useState<AnimationType>(
    groupedAnimations[categoryNames[0] as keyof typeof groupedAnimations][0] as AnimationType
  );

  const handleTabChange = (event: React.SyntheticEvent, newValue: number) => {
    setActiveTab(newValue);
    const selectedCategory = categoryNames[newValue];
    const firstAnimation = groupedAnimations[selectedCategory as keyof typeof groupedAnimations][0];
    setActiveAnimation(firstAnimation as AnimationType);
    onAnimationChange(firstAnimation as AnimationType);
  };

  const handleClick = (type: AnimationType) => {
    setActiveAnimation(type);
    onAnimationChange(type);
  };

  const selectedCategory = categoryNames[activeTab];
  const animations = groupedAnimations[selectedCategory as keyof typeof groupedAnimations];

  return (
    <Grid container sx={{ ...applyBorderWithRadius(1, theme), border: 'none', height: 1 }}>
      <Grid size={6} sx={{ pt: 1.5 }}>
        <Tabs
          value={activeTab}
          onChange={handleTabChange}
          variant="scrollable"
          scrollButtons="auto"
          orientation="vertical"
          textColor="primary"
          indicatorColor="primary"
        >
          {categoryNames.map((category) => (
            <Tab
              label={category}
              key={category}
              sx={{
                fontSize: 16,
                lineHeight: 1.25,
                mt: 0.5,
                minHeight: 36,
                height: 36,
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
                mt: 0.5,
                minHeight: 36,
                height: 36,
                alignItems: 'flex-start',
                lineHeight: 1,
                fontSize: 16,
                '&:hover': { color: 'primary.main' }
              }}
            />
          ))}
        </Tabs>
      </Grid>
    </Grid>
  );
}
