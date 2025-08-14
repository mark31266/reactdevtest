import React from "react";
import { Box, Heading, Text, Image } from "@chakra-ui/react";

const Problem = ({ title, description, image }) => {
  return (
    <Box className="bg-white shadow-md p-6 rounded-lg mb-4"> 
      <Image src={image} className="h-36 mb-8 bg-neutral-100 rounded-md"/>
      <Heading size="md">{title}</Heading>
      <Text mt={2}>{description}</Text>
     
    </Box>
  );
};

export default Problem;
