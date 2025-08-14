import React from "react";
import Problem from "./problem";
import { Box, Grid, Heading } from "@chakra-ui/react";

const problemsData = [
  {
    title: "Problem 1: Hamburger Menu",
    description: "Create a Hamburger Menu for Mobile",
    image: "..\public\images\image1.png",
  },
  {
    title: "Problem 2: UI",
    description: "Improve the user interface of this page as best as you can.",
    image: "",
  },
  {
    title: "Problem 3: Scaling",
    description:
      "Make use of different techniques to make the structure of this page scalable i.e using flexboxes and grids",
    image: "",
  },
  {
    title: "Problem 4: Git",
    description: "Create your own repository with Git and commit the project.",
    image: "",
  },
];

const ProblemsList = () => {
  return (
    <Box id="attach_work" className="p-10 md:p-24 bg-neutral-50">
      <div className="flex flex-col items-center"><Heading mb={10}>Attach Your Work</Heading></div>
      <Grid className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {problemsData.map((problem, index, image) => (
          <Problem className="grid gap-20 items-center"
            key={index}
            image={problem.image}
            title={problem.title}
            description={problem.description}
          />
        ))}
</Grid>
      
    </Box>
  );
};

export default ProblemsList;
