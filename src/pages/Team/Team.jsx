import React, { useState, useEffect } from 'react';
import { Search, Users, Mail, Linkedin, Award, Trophy, Star, Crown } from 'lucide-react';
import TeamCard from '../../components/Team/TeamCard';

const teamData = [
  // Club Mentors
  {
    name: "Devanjali Relan",
    role: "Club Mentor",
    description: "Guiding ideas from vision to reality",
    src: "https://associationcomputingmachinery.wordpress.com/wp-content/uploads/2025/09/image-3.png",
    linkedinUrl: "#",
    mailUrl: "mailto:devanjali.relan@bmu.edu.in",
    level: "mentor",
    department: "Faculty"
  },
  {
    name: "Nishta Puthela",
    role: "Club Mentor",
    description: "Cultivating excellence through guidance",
    src: "https://associationcomputingmachinery.wordpress.com/wp-content/uploads/2025/09/image-4.png",
    linkedinUrl: "#",
    mailUrl: "mailto:nishta.puthela@bmu.edu.in",
    level: "mentor",
    department: "Faculty"
  },
  // President and Vice-President
  {
    name: "Suvansh Sehgal",
    role: "President",
    description: "His one move feels like the first line of a story you'll tell later",
    src: "https://associationcomputingmachinery.wordpress.com/wp-content/uploads/2025/09/img_9908.jpg?w=2046",
    linkedinUrl: "#",
    mailUrl: "mailto:suvansh.sehgal.23cse@bmu.edu.in",
    level: "leadership",
    department: "Leadership"
  },
  {
    name: "Mehak Bhardwaj",
    role: "Vice-President",
    description: "The Chaos Coordinator",
    src: "https://associationcomputingmachinery.wordpress.com/wp-content/uploads/2025/09/img_9911-1.jpg?w=2046",
    linkedinUrl: "#",
    mailUrl: "mailto:mehak.bhardwaj.24cse@bmu.edu.in",
    level: "leadership",
    department: "Leadership"
  },
  // Executive Team
  {
    name: "Tanmay Gupta",
    role: "Treasurer",
    description: "ROI on drama = Zero, so why invest?",
    src: "https://associationcomputingmachinery.wordpress.com/wp-content/uploads/2025/09/img_9941.jpg?w=2046",
    linkedinUrl: "#",
    mailUrl: "mailto:tanmay.gupta.23cse@bmu.edu.in",
    level: "OG",
    department: "Treasurer"
  },
  {
    name: "Sejal Gupta",
    role: "Senior Rep",
    description: "Senior rep? Nah, she's the mic-drop at ACM BMU",
    src: "https://associationcomputingmachinery.wordpress.com/wp-content/uploads/2025/09/image-6.png",
    linkedinUrl: "#",
    mailUrl: "mailto:sejal.gupta.23cse@bmu.edu.in",
    level: "OG",
    department: "Membership Chair"
  },
  {
    name: "Vanshita Mehta",
    role: "Secretary",
    description: "Minutes of meeting? More like seconds of Jugaad",
    src: "https://associationcomputingmachinery.wordpress.com/wp-content/uploads/2025/09/image-7.png",
    linkedinUrl: "#",
    mailUrl: "mailto:vanshita.mehta.23cse@bmu.edu.in",
    level: "OG",
    department: "Club Secretary"
  },
  {
    name: "Gaurav Ghosh",
    role: "Webmaster",
    description: "With great power comes great commit history",
    src: "https://associationcomputingmachinery.wordpress.com/wp-content/uploads/2025/09/image-5.png",
    linkedinUrl: "#",
    mailUrl: "mailto:gaurav.ghosh.23cse@bmu.edu.in",
    level: "OG",
    department: "Webmaster"
  },
  {
    name: "Namandeep Singh",
    role: "Technical",
    description: "Turning curiosity into algorithms",
    src: "https://associationcomputingmachinery.wordpress.com/wp-content/uploads/2025/09/img_9931.jpg?w=2046",
    linkedinUrl: "#",
    mailUrl: "mailto:namandeep.singh.24cse@bmu.edu.in",
    level: "executive",
    department: "Technical"
  },
  {
    name: "Mehul Vig",
    role: "Technical",
    description: "Where creativity meets code, that's where I play.",
    src: "https://associationcomputingmachinery.wordpress.com/wp-content/uploads/2025/09/img_9904.jpg?w=2046",
    linkedinUrl: "#",
    mailUrl: "mailto:mehul.vig.24cse@bmu.edu.in",
    level: "executive",
    department: "Technical"
  },
  {
    name: "Vedansh Mathur",
    role: "Operations",
    description: "Expectations end here",
    src: "https://associationcomputingmachinery.wordpress.com/wp-content/uploads/2025/09/img_9925.jpg?w=2046",
    linkedinUrl: "#",
    mailUrl: "mailto:vedansh.mathur.24cse@bmu.edu.in",
    level: "executive",
    department: "Operations"
  },
  {
    name: "Vanshika Singh",
    role: "Operations",
    description: "Where planning meets perfection",
    src: "https://associationcomputingmachinery.wordpress.com/wp-content/uploads/2025/09/img_9918.jpg?w=2046",
    linkedinUrl: "#",
    mailUrl: "mailto:vanshika.singh.24cse@bmu.edu.in",
    level: "executive",
    department: "Operations"
  },
  {
    name: "Roushan Kumar Singh",
    role: "Operations",
    description: "Precision.Reliability,Results",
    src: "https://associationcomputingmachinery.wordpress.com/wp-content/uploads/2025/09/img_9940.jpg?w=2046",
    linkedinUrl: "#",
    mailUrl: "mailto:roushan.singh.24cse@bmu.edu.in",
    level: "executive",
    department: "Operations"
  },
  {
    name: "Manasvi Bansal",
    role: "Workshop",
    description: "Bridging minds and mics - making ideas unforgettable.",
    src: "https://associationcomputingmachinery.wordpress.com/wp-content/uploads/2025/09/img_9923.jpg?w=2046",
    linkedinUrl: "#",
    mailUrl: "mailto:manasvi.bansal.24cse@bmu.edu.in",
    level: "executive",
    department: "Education"
  },
  {
    name: "Harshul Saini",
    role: "Workshop",
    description: "Crafting knowledge through hands-on experiences",
    src: "https://associationcomputingmachinery.wordpress.com/wp-content/uploads/2025/09/img_9929.jpg?w=2046",
    linkedinUrl: "#",
    mailUrl: "mailto:harshul.saini.24cse@bmu.edu.in",
    level: "executive",
    department: "Education"
  },
  {
    name: "Parth Bansal",
    role: "Design",
    description: "Designing ideas into reality.",
    src: "https://associationcomputingmachinery.wordpress.com/wp-content/uploads/2025/09/img_9936-1.jpg?w=2046",
    linkedinUrl: "#",
    mailUrl: "mailto:parth.bansal.24cse@bmu.edu.in",
    level: "executive",
    department: "Creative"
  },
  {
    name: "Ved Khandelwal",
    role: "Design",
    description: "Creating beyond the obvious.",
    src: "https://associationcomputingmachinery.wordpress.com/wp-content/uploads/2025/09/img_9937.jpg?w=2046",
    linkedinUrl: "#",
    mailUrl: "mailto:ved.khandelwal.24cse@bmu.edu.in",
    level: "executive",
    department: "Creative"
  },
  {
    name: "Parth Sharma",
    role: "Content",
    description: "Crafting stories that resonate and inspire",
    src: "https://associationcomputingmachinery.wordpress.com/wp-content/uploads/2025/09/img_9920.jpg?w=2046",
    linkedinUrl: "#",
    mailUrl: "mailto:parth.sharma.24cse@bmu.edu.in",
    level: "executive",
    department: "Creative"
  },
  {
    name: "Rishika Bhati",
    role: "Video Editor",
    description: "I turn chaos into cinematic gold",
    src: "https://associationcomputingmachinery.wordpress.com/wp-content/uploads/2025/09/img_9916.jpg?w=2046",
    linkedinUrl: "#",
    mailUrl: "mailto:rishika.bhati.24cse@bmu.edu.in",
    level: "executive",
    department: "Creative"
  },
  {
    name: "Neha",
    role: "Marketing & Outreach",
    description: "Building bridges between innovation and impact",
    src: "https://associationcomputingmachinery.wordpress.com/wp-content/uploads/2025/09/img_9943.jpg?w=2046",
    linkedinUrl: "#",
    mailUrl: "mailto:neha.24cse@bmu.edu.in",
    level: "executive",
    department: "Marketing"
  },
  {
    name: "Sneha Gupta",
    role: "Marketing & Outreach",
    description: "Where content meets clarity",
    src: "https://associationcomputingmachinery.wordpress.com/wp-content/uploads/2025/09/img_9946.jpg?w=2046",
    linkedinUrl: "#",
    mailUrl: "mailto:sneha.gupta.24cse@bmu.edu.in",
    level: "executive",
    department: "Marketing"
  },
  {
    name: "Manish Sihag",
    role: "Marketing & Outreach",
    description: "From Scrolls to Strategy",
    src: "https://associationcomputingmachinery.wordpress.com/wp-content/uploads/2025/09/img_9933.jpg?w=2046",
    linkedinUrl: "#",
    mailUrl: "mailto:manish.sihag.24cse@bmu.edu.in",
    level: "executive",
    department: "Marketing"
  },
];

const TeamMemberCard = ({ member, index }) => {
  return (
    <div
      className="group bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 p-6 border border-slate-200 hover:border-slate-300 transform hover:-translate-y-1"
      style={{
        animationDelay: `${index * 0.1}s`,
        animation: "fadeInUp 0.6s ease-out forwards",
      }}
    >
      <div className="relative mb-4">
        <img
          src={member.src}
          alt={member.name}
          className="w-32 h-32 rounded-full mx-auto object-cover border-4 border-white shadow-lg group-hover:border-blue-100 transition-all duration-300"
        />
      </div>

      <div className="text-center space-y-2">
        <h3 className="text-lg font-bold text-slate-800">{member.name}</h3>
        <p className="text-blue-600 font-semibold text-sm">{member.role}</p>
        <p className="text-slate-600 text-sm leading-relaxed">
          {member.description}
        </p>
        <div className="bg-slate-100 text-slate-700 text-xs px-3 py-1 rounded-full inline-block">
          {member.department}
        </div>
      </div>

      <div className="flex justify-center space-x-3 mt-4 pt-4 border-t border-slate-100">
        <a
          href={member.mailUrl}
          className="p-2 bg-slate-100 hover:bg-red-100 text-slate-600 hover:text-red-600 rounded-lg transition-all duration-200"
        >
          <Mail size={16} />
        </a>
        <a
          href={member.linkedinUrl}
          className="p-2 bg-slate-100 hover:bg-blue-100 text-slate-600 hover:text-blue-600 rounded-lg transition-all duration-200"
        >
          <Linkedin size={16} />
        </a>
      </div>
    </div>
  )
}

const Team = () => {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedDepartment, setSelectedDepartment] = useState("All")
  const [filteredMembers, setFilteredMembers] = useState(teamData)

  useEffect(() => {
    let filtered = teamData

    if (searchTerm) {
      filtered = filtered.filter(
        (member) =>
          member.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          member.role.toLowerCase().includes(searchTerm.toLowerCase()) ||
          member.description.toLowerCase().includes(searchTerm.toLowerCase())
      )
    }

    if (selectedDepartment !== "All") {
      filtered = filtered.filter(
        (member) => member.department === selectedDepartment
      )
    }

    setFilteredMembers(filtered)
  }, [searchTerm, selectedDepartment])

  const mentors = filteredMembers.filter((member) => member.level === "mentor")
  const leadership = filteredMembers.filter(
    (member) => member.level === "leadership"
  )
  const ogs = filteredMembers.filter((member) => member.level === "OG")
  const executives = filteredMembers.filter(
    (member) => member.level === "executive"
  )

  return (
    <div className="min-h-screen bg-white mt-8">
      {/* Hero Section */}
      <div className="mb-8">
        <h2 className="text-3xl md:text-4xl font-bold text-slate-800 text-center mb-2">
          Meet the Crew
        </h2>
        <p className="text-slate-600 text-center">
          Meet the passionate individuals driving innovation and excellence at
          ACM BMU
        </p>
      </div>

      <div className="container mx-auto px-6 py-12">
        {/* <AboutTeam /> */}

        {/* <TeamSearch 
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
          selectedDepartment={selectedDepartment}
          setSelectedDepartment={setSelectedDepartment}
        /> */}

        {/* Faculty Mentors */}
        {mentors.length > 0 && (
          <div className="mb-12">
            <h2 className="text-3xl font-bold text-slate-800 mb-8 text-center">
              Faculty Mentors
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {mentors.map((member, index) => (
                <TeamMemberCard
                  key={member.name}
                  member={member}
                  index={index}
                />
              ))}
            </div>
          </div>
        )}

        {/* Leadership */}
        {leadership.length > 0 && (
          <div className="mb-12">
            <h2 className="text-3xl font-bold text-slate-800 mb-8 text-center">
              Leadership Team
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {leadership.map((member, index) => (
                <TeamMemberCard
                  key={member.name}
                  member={member}
                  index={index}
                />
              ))}
            </div>
          </div>
        )}

        {/* OGs (Original Members) */}
        {ogs.length > 0 && (
          <div className="mb-12">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold text-slate-800 mb-4">
                The OGs
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {ogs.map((member, index) => (
                <TeamMemberCard
                  key={member.name}
                  member={member}
                  index={index}
                />
              ))}
            </div>
          </div>
        )}

        {/* Executive Team */}
        {executives.length > 0 && (
          <div className="mb-12">
            <h2 className="text-3xl font-bold text-slate-800 mb-8 text-center">
              Executive Team
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {executives.map((member, index) => (
                <TeamMemberCard
                  key={member.name}
                  member={member}
                  index={index}
                />
              ))}
            </div>
          </div>
        )}
      </div>

      <style jsx>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </div>
  )
}

export default Team;