import {Box, Typography } from '@mui/material';
import InstagramIcon from '@mui/icons-material/Instagram';
import FacebookIcon from '@mui/icons-material/Facebook';
import TwitterIcon from '@mui/icons-material/Twitter';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';

const Footer = () => {
  return (
    <>
     <Box sx={{textAlign:'center', bgcolor:'#1A1A19', color:'white', p:3}}>
        <Box sx={{my:3, '& svg':{
            fontSize: '40px',
            cursor: 'pointer',
            mr : 2,
        },
        '& svg:hover':{
            color: 'goldenrod',
            transform: 'translateX(5px)',
            transition:'all 400ms',
        }
        }}>
         {/*Icons*/}
           <a href='https://www.instagram.com' title='view instagram'> <InstagramIcon/></a>
           <a href='https://www.facebook.com' title='view facebook'><FacebookIcon/></a>
           <a href='https://www.twitter.com' title='view twitter'><TwitterIcon/></a>
           <a href='https://www.whatsapp.com' title='view whatsapp'><WhatsAppIcon/></a>
        </Box>
        <Typography variant='h5' sx={{
            '@media(max-width:600px)':{
                fontSize: '1rem',
            }
        }}>
            All Rights Reserved &copy; CloudsNepalweb
        </Typography>
    </Box> 
    </>
  )
}

export default Footer
