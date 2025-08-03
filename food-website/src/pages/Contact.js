import React from 'react'
import Layout from '../components/layout/Layout';
import {Box, Typography, TableContainer, Table, TableHead, TableRow, TableCell, TableBody, Paper } from '@mui/material';
import SupportAgentIcon from '@mui/icons-material/SupportAgent';
import EmailIcon from '@mui/icons-material/Email';
import PhoneIcon from '@mui/icons-material/Phone';

const Contact = () => {
  return (
    <Layout>
      <Box sx={{
        my:10, ml:10, '& h4':{
          fontWeight:'bold',
          mb:2
        },
        '@media(max-width:600px)':{'& h4':{
          fontSize:'1.5rem'
        }}
      }}>
        <Typography variant='h4'>
           Contact My Food Website
        </Typography>
        <p>
         Lorem ipsum dolor sit amet consectetur adipisicing elit. Commodi perspiciatis rerum saepe voluptatibus corrupti odit et aliquid, quasi excepturi atque non distinctio, pariatur quaerat culpa delectus alias nesciunt magni? Voluptates, consequuntur corporis alias, ea quaerat exercitationem tempore ullam vitae dignissimos aut nisi, facilis esse sit necessitatibus aspernatur perspiciatis explicabo culpa. Eligendi possimus excepturi magnam, voluptatum ab, quibusdam recusandae libero doloremque harum iure, repellendus nam sunt expedita? Pariatur ipsam incidunt ut officia ipsum vitae eum, assumenda reprehenderit cupiditate magni fugiat sed aliquam! Autem magni officiis voluptatum incidunt dicta nesciunt explicabo deserunt eos non rerum. Voluptatum quae tempora, aut minus laudantium tenetur?
        </p>


      </Box>
      <Box sx={{
        m:3,width:'600px', ml:10,'@media(max-width:600px)':{
          width:'300px',
          mb:20
        }
      }}>
        <TableContainer component={Paper}>
          <Table aria-label='contact table'>
            <TableHead>
              <TableRow>
                <TableCell sx={{bgcolor:'black',color:'white'}} align='center'>
                  Contact Details
                </TableCell>
              </TableRow>
            </TableHead>

            <TableBody>
              <TableRow>
                <TableCell>
                  <SupportAgentIcon sx={{color:'red',pt:1}}/>
                  1800-000-00(trollfree)
                </TableCell>
              </TableRow>

              <TableRow>
                <TableCell>
                  <EmailIcon sx={{color:'blue',pt:1}}/>
                  cloudsnepalweb@gmail.com
                </TableCell>
              </TableRow>

              <TableRow>
                <TableCell>
                  <PhoneIcon sx={{color:'green',pt:1}}/>
                  +9779810684545
                </TableCell>
              </TableRow>
            </TableBody>
          </Table>

        </TableContainer>
      </Box>
    </Layout>      

  );
}

export default Contact;
