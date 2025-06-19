'use client';

import type { Theme, SxProps, Breakpoint } from '@mui/material/styles';
import { useTheme } from '@mui/material/styles';
import { Box } from '@mui/material';
import { useState, useEffect } from 'react';

import Alert from '@mui/material/Alert';

import { paths } from 'src/routes/paths';

import { useBoolean } from 'src/hooks/use-boolean';

import { CONFIG } from 'src/config-global';

import { Section } from './section';
import Solitaire from 'src/assets/illustrations/solitaire-bg';
import { Main, Content } from './main';
import { HeaderBase } from '../core/header-base';
import { LayoutSection } from '../core/layout-section';

// ----------------------------------------------------------------------

export type AuthSplitLayoutProps = {
  sx?: SxProps<Theme>;
  children: React.ReactNode;
  section?: {
    title?: string;
    imgUrl?: string;
    subtitle?: string;
  };
};

export function AuthSplitLayout({ sx, section, children }: AuthSplitLayoutProps) {
  const mobileNavOpen = useBoolean();
  const theme = useTheme();
  const layoutQuery: Breakpoint = 'md';

  // Array of background images to cycle through
  const backgroundImages = [
    `${CONFIG.site.basePath}/assets/illustrations/Solitaire/1-scaled.webp`,
    `${CONFIG.site.basePath}/assets/illustrations/Solitaire/Solitaire_Interior_1.jpg`,
    `${CONFIG.site.basePath}/assets/illustrations/Solitaire/Solitaire_Interior_2.jpg`,
    `${CONFIG.site.basePath}/assets/illustrations/Solitaire/Solitaire_Interior_3.jpg`,
    `${CONFIG.site.basePath}/assets/illustrations/Solitaire/Solitaire_Interior_4.jpg`,
  ];

  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);

  // Cycle through images every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setIsTransitioning(true);
      setTimeout(() => {
        setCurrentImageIndex((prev) => (prev + 1) % backgroundImages.length);
        setIsTransitioning(false);
      }, 1000); // 1 second for fade transition
    }, 5000);

    return () => clearInterval(interval);
  }, [backgroundImages.length]);

  // Get the next image index for crossfade
  const nextImageIndex = (currentImageIndex + 1) % backgroundImages.length;

  return (
    <LayoutSection
      headerSection={null}
      /** **************************************
       * Footer
       *************************************** */
      footerSection={null}
      /** **************************************
       * Style
       *************************************** */
      sx={sx}
      cssVars={{
        '--layout-auth-content-width': '470px',
      }}
    >
      <Main layoutQuery={layoutQuery}>
        {/*<Section
          title={section?.title}
          layoutQuery={layoutQuery}
          imgUrl={section?.imgUrl}
          method={CONFIG.auth.method}
          subtitle={section?.subtitle}
          methods={[
            {
              label: 'Jwt',
              path: paths.auth.jwt.signIn,
              icon: `${CONFIG.site.basePath}/assets/icons/platforms/ic-jwt.svg`,
            },
            {
              label: 'Firebase',
              path: paths.auth.firebase.signIn,
              icon: `${CONFIG.site.basePath}/assets/icons/platforms/ic-firebase.svg`,
            },
            {
              label: 'Amplify',
              path: paths.auth.amplify.signIn,
              icon: `${CONFIG.site.basePath}/assets/icons/platforms/ic-amplify.svg`,
            },
            {
              label: 'Auth0',
              path: paths.auth.auth0.signIn,
              icon: `${CONFIG.site.basePath}/assets/icons/platforms/ic-auth0.svg`,
            },
            {
              label: 'Supabase',
              path: paths.auth.supabase.signIn,
              icon: `${CONFIG.site.basePath}/assets/icons/platforms/ic-supabase.svg`,
            },
          ]}
        />*/}
        <Box
          sx={{
            position: 'relative',
            px: 3,
            pb: 3,
            width: 1,
            maxWidth: '33.33%',
            display: 'none',
            pt: 'var(--layout-header-desktop-height)',
            [theme.breakpoints.up(layoutQuery)]: {
              gap: 8,
              display: 'flex',
              alignItems: 'center',
              flexDirection: 'column',
              justifyContent: 'center',
            },
            ...sx,
          }}
        >
          {/* Current Image */}
          <Box
            sx={{
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              backgroundImage: `url(${backgroundImages[currentImageIndex]})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              opacity: 1,
              transition: 'opacity 1s ease-in-out',
              zIndex: 1,
            }}
          />

          {/* Next Image (for crossfade) - only visible during transition */}
          {isTransitioning && (
            <Box
              sx={{
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                backgroundImage: `url(${backgroundImages[nextImageIndex]})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                opacity: 0,
                animation: 'fadeIn 1s ease-in-out forwards',
                zIndex: 2,
                '@keyframes fadeIn': {
                  '0%': {
                    opacity: 0,
                  },
                  '100%': {
                    opacity: 1,
                  },
                },
              }}
            />
          )}
        </Box>
        <Content layoutQuery={layoutQuery}>{children}</Content>
      </Main>
    </LayoutSection>
  );
}
