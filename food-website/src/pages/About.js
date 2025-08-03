import React from 'react'
import Layout from '../components/layout/Layout';
import { Box, Typography } from '@mui/material';
const About = () => {
  return (
    <Layout>
     <Box sx={{
      my: 15,
      textAlign: 'center',
      '& h4':{
        fontWeight:'bold',
        my:2,
        fontSize: '2rem',
      },
       '& p ': {
        textAlign:'justify'
      },
      '@media (max-width:600px)':{
        mt:0,
        '& h4':{
          fontSize:'1.3rem',
        }
      }
     }

     }>
     <Typography variant='h4'>
      Welcome to Food Website
     </Typography>
     <p>
      Lorem ipsum dolor sit amet consectetur adipisicing elit. Commodi perspiciatis rerum saepe voluptatibus corrupti odit et aliquid, quasi excepturi atque non distinctio, pariatur quaerat culpa delectus alias nesciunt magni? Voluptates, consequuntur corporis alias, ea quaerat exercitationem tempore ullam vitae dignissimos aut nisi, facilis esse sit necessitatibus aspernatur perspiciatis explicabo culpa. Eligendi possimus excepturi magnam, voluptatum ab, quibusdam recusandae libero doloremque harum iure, repellendus nam sunt expedita? Pariatur ipsam incidunt ut officia ipsum vitae eum, assumenda reprehenderit cupiditate magni fugiat sed aliquam! Autem magni officiis voluptatum incidunt dicta nesciunt explicabo deserunt eos non rerum. Voluptatum quae tempora, aut minus laudantium tenetur?
     </p>
     <br></br>
     <p>
      Lorem ipsum dolor sit amet consectetur adipisicing elit. Commodi perspiciatis rerum saepe voluptatibus corrupti odit et aliquid, quasi excepturi atque non distinctio, pariatur quaerat culpa delectus alias nesciunt magni? Voluptates, consequuntur corporis alias, ea quaerat exercitationem tempore ullam vitae dignissimos aut nisi, facilis esse sit necessitatibus aspernatur perspiciatis explicabo culpa. Eligendi possimus excepturi magnam, voluptatum ab, quibusdam recusandae libero doloremque harum iure, repellendus nam sunt expedita? Pariatur ipsam incidunt ut officia ipsum vitae eum, assumenda reprehenderit cupiditate magni fugiat sed aliquam! Autem magni officiis voluptatum incidunt dicta nesciunt explicabo deserunt eos non rerum. Voluptatum quae tempora, aut minus laudantium tenetur?
     </p>
     </Box>
    </Layout>
  )
}

export default About
