import Box from "@mui/material/Box"
import Button from "@mui/material/Button";
import {useTheme} from "@mui/material/styles";
import Typography from "@mui/material/Typography";

import {varAlpha, bgGradient} from "src/theme/styles";
import {SeoIllustration} from "src/assets/illustrations";

import {CONFIG} from "../../config-global";


export default function DevelopmentWidget(){
    const theme = useTheme();
    return(
        <Box
          sx={{
            ...bgGradient({
              color: `to right, ${varAlpha(theme.vars.palette.grey['900Channel'], 0.88)} 0%, ${theme.vars.palette.grey[900]} 75%`,
              imgUrl: `${CONFIG.site.basePath}/assets/background/background-5.webp`,
            }),
            pt: 5,
            pb: 5,
            pr: 3,
            gap: 5,
            borderRadius: 2,
            display: 'flex',
            height: { md: 1 },
            position: 'relative',
            pl: { xs: 3, md: 5 },
            alignItems: 'center',
            color: 'common.white',
            textAlign: { xs: 'center', md: 'left' },
            flexDirection: { xs: 'column', md: 'row' },
            border: `solid 1px ${theme.vars.palette.grey[800]}`,
          }}
        >
            <Box
              sx={{
                display: 'flex',
                flex: '1 1 auto',
                flexDirection: 'column',
                alignItems: { xs: 'center', md: 'flex-start' },
              }}
            >
                <Typography variant='h4'>Welcome back, Marvergil!</Typography>
                <Typography variant='body2'>Development: Solitaire</Typography>
                <Typography variant='body2' sx={{ whiteSpace: 'pre-line', mb: 3 }}> Location: KSA </Typography>

                <Button variant="contained" color="primary">
                  Development Info
                </Button>
            </Box>

            <Box sx={{ maxWidth: 260 }}>
              <SeoIllustration/>
            </Box>
        </Box>
    )
}
