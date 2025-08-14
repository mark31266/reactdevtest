import React from "react";
import { Box, Flex, Heading, Link, Spacer, HStack } from "@chakra-ui/react";


const Header = () => {
  return (
    <Box className=" text-teal-900 p-4 shadow-lg">
      
      <Flex className="px-4 py-6">
        <Heading size="md">Developer Test</Heading>
        <Spacer />
        <div className="hidden md:flex gap-8">
          <Link href="#home" color="black">
            Home
          </Link>
          <Link href="#attach_work" color="black">
            Attach Work
          </Link>
          <Link href="#test_questions" color="black">
            Test Questions
          </Link>
        </div>

        
      </Flex>
    </Box>
  );
};

export default Header;
