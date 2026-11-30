import { useState } from 'react';

import Image from 'next/image';
import NextLink from 'next/link';

import ravenPic from "../public/images/raven_icon.png";

import {
  Box,
  Flex,
  Heading,
  HStack,
  Grid,
  GridItem,
  IconButton,
  Spacer
} from "@chakra-ui/react";

function Banner() {
  return (
    <header>
      <Flex
        alignItems='center'
        justifyContent='center'
        minWidth='max-content'
        p='5'
      >
        <Grid
          templateAreas={`"icon title"`}
          gridTemplateColumns={'50px 250px'}
        >
          <GridItem area={'icon'}>
            <Image
              alt="Welcome!"
              src={ravenPic}
              height={50}
              width={50}
            />
          </GridItem>
          <GridItem area={'title'} paddingLeft="4"> 
            <NextLink passHref href={'/'}>
              <Heading
                alt="Home"
                cursor='pointer'
                size='2xl'
              >
                Home 
              </Heading>
            </NextLink>
          </GridItem>
        </Grid>
        <Spacer />
      </Flex>
    </header>
  );
}

export default Banner;
