import React, { useState } from 'react';
import { 
  Container, Wrapper, Title, Desc, CardContainer, 
  ToggleButtonGroup, ToggleButton, Divider 
} from './ProjectsStyle';
import ProjectCard from '../Cards/ProjectCards';
import { projects } from '../../data/constants';

const Projects = ({ openModal, setOpenModal }) => {
  const [toggle, setToggle] = useState('all');

  // Filter projects based on the selected category
  const filteredProjects = toggle === 'all' 
    ? projects 
    : projects.filter((item) => item.category === toggle);

  return (
    <Container id="projects">
      <Wrapper>
        <Title>Projects</Title>
        <Desc>
          I have worked on diverse data science, machine learning, deep learning, and GenAI projects across different domains.
        </Desc>

        <CardContainer>
          {filteredProjects.map((project) => (
            <ProjectCard
              key={project.id} // Add a unique key to avoid React warnings
              project={project}
              openModal={openModal}
              setOpenModal={setOpenModal}
            />
          ))}
        </CardContainer>
      </Wrapper>
    </Container>
  );
};

export default Projects;
