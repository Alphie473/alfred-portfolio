import React from 'react';

const Skills = () => {
  const technicalSkills = [
    "React", "Tailwind CSS", "JavaScript", "Firebase", 
    "PHP", "SQL Workbench", "HTML & CSS", "Git & GitHub"
  ];

  return (
    
      
        <div className="p-10 text-white">
        
          
            <h2>Technical Skills</h2>
          
          
        
        
        
          {technicalSkills.map((skill, index) => (
            
          {skill}
            
          ))}
        

      
        </div>
  );
};

export default Skills;