import { useState } from 'react';
import './Team.css';
import TeamCard from "../../components/Team/TeamCard";
import { Users, Award, Crown, Shield, Search, Filter } from 'lucide-react';

const teamData = [
  // Club Mentors
  {
    name: "Devanjali Reulan",
    role: "Club Mentor",
    description: "Guiding ideas from vision to reality",
    src: "https://associationcomputingmachinery.wordpress.com/wp-content/uploads/2025/09/image-3.png",
    linkedinUrl: "#",
    mailUrl: "mailto:devanjali.reulan@example.com",
  },
  {
    name: "Nishtha Phutela",
    role: "Club Mentor",
    description: "Cultivating excellence through guidance",
    src: "https://associationcomputingmachinery.wordpress.com/wp-content/uploads/2025/09/image-4.png",
    linkedinUrl: "#",
    mailUrl: "mailto:nishta.puthela@example.com",
  },
  // President and Vice-President
  {
    name: "Suvansh Sehgal",
    role: "President",
    description: "His one move feels like the first line of a story you’ll tell later",
    src: "https://associationcomputingmachinery.wordpress.com/wp-content/uploads/2025/09/img_9908.jpg?w=2046",
    linkedinUrl: "#",
    mailUrl: "mailto:suvansh.sehgal@example.com",
  },
  {
    name: "Mehak Bhardwaj",
    role: "Vice-President",
    description: "The Chaos Coordinator",
    src: "https://associationcomputingmachinery.wordpress.com/wp-content/uploads/2025/09/img_9911-1.jpg?w=2046",
    linkedinUrl: "#",
    mailUrl: "mailto:mehak.bhardwaj@example.com",
  },
  // Executive Team
  {
    name: "Tanmay Gupta",
    role: "Treasurer",
    description: "ROI on drama = Zero, so why invest?",
    src: "https://associationcomputingmachinery.wordpress.com/wp-content/uploads/2025/09/img_9941.jpg?w=2046",
    linkedinUrl: "#",
    mailUrl: "mailto:tanmay.gupta@example.com",
  },
  {
    name: "Sejal Gupta",
    role: "Senior Rep",
    description: "Senior rep? Nah, she’s the mic-drop at ACM BMU",
    src: "https://associationcomputingmachinery.wordpress.com/wp-content/uploads/2025/09/image-6.png",
    linkedinUrl: "#",
    mailUrl: "mailto:sejal.gupta@example.com",
  },
  {
    name: "Vanshita Mehta",
    role: "Secretary",
    description: "Minutes of meeting? More like seconds of Jugaad",
    src: "https://associationcomputingmachinery.wordpress.com/wp-content/uploads/2025/09/image-7.png",
    linkedinUrl: "#",
    mailUrl: "mailto:vanshita.mehta@example.com",
  },
  {
    name: "Gaurav Ghosh",
    role: "Webmaster",
    description: "With great power comes great commit history",
    src: "https://associationcomputingmachinery.wordpress.com/wp-content/uploads/2025/09/image-5.png",
    linkedinUrl: "#",
    mailUrl: "mailto:gaurav.ghosh@example.com",
  },
  {
    name: "Namandeep Singh",
    role: "Technical",
    description: "Turning curiosity into algorithms",
    src: "https://associationcomputingmachinery.wordpress.com/wp-content/uploads/2025/09/img_9931.jpg?w=2046",
    linkedinUrl: "#",
    mailUrl: "mailto:namandeep.singh@example.com",
  },
  {
    name: "Mehul Vig",
    role: "Technical",
    description: "Where creativity meets code, that’s where I play.",
    src: "https://associationcomputingmachinery.wordpress.com/wp-content/uploads/2025/09/img_9904.jpg?w=2046",
    linkedinUrl: "#",
    mailUrl: "mailto:mehul.vig@example.com",
  },
  {
    name: "Vedansh Mathur",
    role: "Operations",
    description: "Expectations end here",
    src: "https://associationcomputingmachinery.wordpress.com/wp-content/uploads/2025/09/img_9925.jpg?w=2046",
    linkedinUrl: "#",
    mailUrl: "mailto:vedansh.mathur@example.com",
  },
  {
    name: "Vanshika Singh",
    role: "Operations",
    description: "Where planning meets perfection",
    src: "https://associationcomputingmachinery.wordpress.com/wp-content/uploads/2025/09/img_9918.jpg?w=2046",
    linkedinUrl: "#",
    mailUrl: "mailto:vanshika.singh@example.com",
  },
  {
    name: "Roushan Kumar Singh",
    role: "Operations",
    description: "Precision.Reliability,Results",
    src: "https://associationcomputingmachinery.wordpress.com/wp-content/uploads/2025/09/img_9940.jpg?w=2046",
    linkedinUrl: "#",
    mailUrl: "mailto:roushan.singh@example.com",
  },
  {
    name: "Manasvi Bansal",
    role: "Workshop",
    description: "Bridging minds and mics - making ideas unforgettable.",
    src: "https://associationcomputingmachinery.wordpress.com/wp-content/uploads/2025/09/img_9923.jpg?w=2046",
    linkedinUrl: "#",
    mailUrl: "mailto:manasvi.bansal@example.com",
  },
  {
    name: "Harshul Saini",
    role: "Workshop",
    description: "na",
    src: "https://associationcomputingmachinery.wordpress.com/wp-content/uploads/2025/09/img_9929.jpg?w=2046",
    linkedinUrl: "#",
    mailUrl: "mailto:harshul.saini@example.com",
  },
  {
    name: "Parth Bansal",
    role: "Design",
    description: "Designing ideas into reality.",
    src: "https://associationcomputingmachinery.wordpress.com/wp-content/uploads/2025/09/img_9936-1.jpg?w=2046",
    linkedinUrl: "#",
    mailUrl: "mailto:parth.bansal@example.com",
  },
  {
    name: "Ved Khandelwal",
    role: "Design",
    description: "Creating beyond the obvious.",
    src: "https://associationcomputingmachinery.wordpress.com/wp-content/uploads/2025/09/img_9937.jpg?w=2046",
    linkedinUrl: "#",
    mailUrl: "mailto:ved.khandelwal@example.com",
  },
  {
    name: "Parth Sharma",
    role: "Content",
    description: "na",
    src: "https://associationcomputingmachinery.wordpress.com/wp-content/uploads/2025/09/img_9920.jpg?w=2046",
    linkedinUrl: "#",
    mailUrl: "mailto:parth.sharma@example.com",
  },
  {
    name: "Rishika Bhati",
    role: "Video Editor",
    description: "I turn chaos into cinematic gold",
    src: "https://associationcomputingmachinery.wordpress.com/wp-content/uploads/2025/09/img_9916.jpg?w=2046",
    linkedinUrl: "#",
    mailUrl: "mailto:rishika.bhati@example.com",
  },
  {
    name: "Neha",
    role: "Marketing & Outreach",
    description: "na",
    src: "https://associationcomputingmachinery.wordpress.com/wp-content/uploads/2025/09/img_9943.jpg?w=2046",
    linkedinUrl: "#",
    mailUrl: "mailto:neha@example.com",
  },
  {
    name: "Sneha Gupta",
    role: "Marketing & Outreach",
    description: "Where content meets clarity",
    src: "https://associationcomputingmachinery.wordpress.com/wp-content/uploads/2025/09/img_9946.jpg?w=2046",
    linkedinUrl: "#",
    mailUrl: "mailto:sneha.gupta@example.com",
  },
  {
    name: "Manish Sihag",
    role: "Marketing & Outreach",
    description: "From Scrolls to Strategy",
    src: "https://associationcomputingmachinery.wordpress.com/wp-content/uploads/2025/09/img_9933.jpg?w=2046",
    linkedinUrl: "#",
    mailUrl: "mailto:manish.sihag@example.com",
  },
];

export default function Team() {
  const clubMentors = teamData.filter(member => member.role === "Club Mentor");
  const president = teamData.find(member => member.role === "President");
  const vicePresident = teamData.find(member => member.role === "Vice-President");
  const executiveTeam = teamData.filter(member => 
    member.role !== "Club Mentor" && 
    member.role !== "President" && 
    member.role !== "Vice-President"
  );

  return (
    <>
      <div className="text-center text-7xl font-bold my-8">Team</div>
      
      <div className="p-10 m-10 flex flex-wrap gap-8 justify-center">
        {clubMentors.map((member, idx) => (
          <TeamCard
            key={idx}
            name={member.name}
            description={member.description}
            role={member.role}
            linkedinUrl={member.linkedinUrl}
            mailUrl={member.mailUrl}
            src={member.src}
          />
        ))}
      </div>

      <div className="p-10 m-10 flex flex-wrap gap-8 justify-center">
        {president && (
          <TeamCard
            name={president.name}
            description={president.description}
            role={president.role}
            linkedinUrl={president.linkedinUrl}
            mailUrl={president.mailUrl}
            src={president.src}
          />
        )}
        {vicePresident && (
          <TeamCard
            name={vicePresident.name}
            description={vicePresident.description}
            role={vicePresident.role}
            linkedinUrl={vicePresident.linkedinUrl}
            mailUrl={vicePresident.mailUrl}
            src={vicePresident.src}
          />
        )}
      </div>

      <div className="text-center text-4xl font-semibold my-6">Executive Team</div>
      <div className="p-10 m-10 flex flex-wrap gap-8 justify-center">
        {executiveTeam.map((member, idx) => (
          <TeamCard
            key={idx}
            name={member.name}
            description={member.description}
            role={member.role}
            linkedinUrl={member.linkedinUrl}
            mailUrl={member.mailUrl}
            src={member.src}
          />
        ))}
      </div>
    </>
  );
}

