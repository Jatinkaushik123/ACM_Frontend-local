import React, { useState, useEffect } from 'react';
import { Search, Users, Mail, Linkedin, Award, Trophy, Star, Crown } from 'lucide-react';
import TeamCard from '../../components/Team/TeamCard';

// Team photos are in the public "team-photos" bucket in Supabase Storage
const TEAM_PHOTOS_URL = 'https://oppkbosnakfudulvxuwm.supabase.co/storage/v1/object/public/team-photos';

const teamData = [
  // Club Mentors
  {
    name: "Nishtha Phutela",
    role: "Club Mentor",
    description: "Cultivating excellence through guidance",
    src: "https://associationcomputingmachinery.wordpress.com/wp-content/uploads/2025/09/image-4.png",
    linkedinUrl: "https://www.linkedin.com/in/nishtha-phutela-9a1a8a36/",
    mailUrl: "mailto:nishtha.phutela@bmu.edu.in",
    level: "mentor",
    department: "Faculty"
  },
  {
    name: "Shilpa Mahajan",
    role: "Club Mentor",
    description: "Guiding ideas from vision to reality",
    src: `${TEAM_PHOTOS_URL}/shilpa-mahajan.jpg`,
    linkedinUrl: "https://www.linkedin.com/in/shilpa-mahajan-a56745140/",
    mailUrl: "mailto:shilpa.mahajan@bmu.edu.in",
    level: "mentor",
    department: "Faculty"
  },
  // President and Vice-President
  {
    name: "Namandeep Singh",
    role: "President",
    description: "Captain of the Ship!",
    src: `${TEAM_PHOTOS_URL}/namandeep-singh.jpg`,
    linkedinUrl: "https://www.linkedin.com/in/namandeepsingh0044/",
    mailUrl: "mailto:namandeep.singh.24cse@bmu.edu.in",
    level: "leadership",
    department: "Leadership"
  },
  {
    name: "Ashish Agrawal",
    role: "Vice-President",
    description: "Mera tension level isliye high hai, kyunki baaki team ka chill level Pro Max hai!",
    src: `${TEAM_PHOTOS_URL}/ashish-agrawal.jpg`,
    linkedinUrl: "https://www.linkedin.com/in/ashishagrawal815/",
    mailUrl: "mailto:ashish.agrawal.25cse@bmu.edu.in",
    level: "leadership",
    department: "Leadership"
  },
  // Executive Team
  {
    name: "Jatin Kaushik",
    role: "Technical",
    description: "Knows everything. Does nothing. Sleeps like it's a full-time job!",
    src: `${TEAM_PHOTOS_URL}/jatin-kaushik.jpg`,
    linkedinUrl: "https://www.linkedin.com/in/jatin-kaushik-bmu/",
    mailUrl: "mailto:jatin.kaushik.25cse@bmu.edu.in",
    level: "executive",
    department: "Technical"
  },
  {
    name: "Manas Sharma",
    role: "Technical",
    description: "Talent itna hai ki mera khudka CPU overheat ho jata hai.",
    src: `${TEAM_PHOTOS_URL}/manas-sharma.jpg`,
    linkedinUrl: "https://www.linkedin.com/in/manas-sharma--/",
    mailUrl: "mailto:manas.sharma.25cse@bmu.edu.in",
    level: "executive",
    department: "Technical"
  },
  {
    name: "Avi Shukla",
    role: "Operations",
    description: "Biceps ka size aur Code ka logic—dono ekdam Solid & Unbreakable hain.",
    src: `${TEAM_PHOTOS_URL}/avi-shukla.jpg`,
    linkedinUrl: "https://www.linkedin.com/in/avi-shukla-ba24a6213/",
    mailUrl: "mailto:avi.shukla.25cse@bmu.edu.in",
    level: "executive",
    department: "Operations"
  },
  {
    name: "Mahi Goyal",
    role: "Operations",
    description: "Problem kitni bhi badi ho, Operations execution ek chutki me sorted!",
    src: `${TEAM_PHOTOS_URL}/mahi-goyal.jpg`,
    linkedinUrl: "#",
    mailUrl: "mailto:mahi.goyal.25ece@bmu.edu.in",
    level: "executive",
    department: "Operations"
  },
  {
    name: "Khush Raghav",
    role: "Operations",
    description: "Think clear. Take charge. Deliver 100%",
    src: `${TEAM_PHOTOS_URL}/khush-raghav.jpg`,
    linkedinUrl: "https://www.linkedin.com/in/khush-raghav-146910363/",
    mailUrl: "mailto:khush.raghav.25cse@bmu.edu.in",
    level: "executive",
    department: "Operations"
  },
  {
    name: "Krishnanshu Singh",
    role: "Design",
    description: "Day Scholar bas ID card pe likha hai, baaki life toh Hostel me hi kat-ti hai!",
    src: `${TEAM_PHOTOS_URL}/krishnanshu-singh.jpg`,
    linkedinUrl: "https://www.linkedin.com/in/krishnanshu-singh-foujdar/",
    mailUrl: "mailto:krishnanshu.singh.25cse@bmu.edu.in",
    level: "executive",
    department: "Creative"
  },
  {
    name: "Arzoo Dahiya",
    role: "Content",
    description: "Problem laao, 5 minute me content, ideas, aur solution teeno hand-to-hand ready!",
    src: `${TEAM_PHOTOS_URL}/arzoo-dahiya.jpg`,
    linkedinUrl: "https://www.linkedin.com/in/arzoo-dahiya/",
    mailUrl: "mailto:arzoo.dahiya.25cse@bmu.edu.in",
    level: "executive",
    department: "Creative"
  },
  {
    name: "Devanshi Gambhir",
    role: "Workshop & PR",
    description: "VIP Speakers se leke top Judges tak sabka jugad hai... bas camera meri taraf mat ghumaana!!",
    src: `${TEAM_PHOTOS_URL}/devanshi-gambhir.jpg`,
    linkedinUrl: "https://www.linkedin.com/in/devanshi-gambhir-22a325391/",
    mailUrl: "mailto:devanshi.gambhir.25cse@bmu.edu.in",
    level: "executive",
    department: "Education"
  },
  {
    name: "Shriya Kukreja",
    role: "Workshop & PR",
    description: "Offline meeting? Error 404: Attendance not found!",
    src: `${TEAM_PHOTOS_URL}/shriya-kukreja.jpg`,
    linkedinUrl: "https://www.linkedin.com/in/shriya-kukreja/",
    mailUrl: "mailto:shriya.kukreja.25cse@bmu.edu.in",
    level: "executive",
    department: "Education"
  },
  {
    name: "Akshat Goyal",
    role: "Treasurer",
    description: "Code ka logic ho ya Club ka Budget... dono me mera full control hai!!",
    src: `${TEAM_PHOTOS_URL}/akshat-goyal.jpg`,
    linkedinUrl: "https://www.linkedin.com/in/akshat-goyal-761069353/",
    mailUrl: "mailto:akshat.goyal.25cse@bmu.edu.in",
    level: "executive",
    department: "Treasurer"
  },
  {
    name: "Shreya Chaudhary",
    role: "Marketing & Outreach",
    description: "Subah reel dekho, shaam ko reel banao, raat ko existential crisis face karo!!",
    src: `${TEAM_PHOTOS_URL}/shreya-chaudhary.jpg`,
    linkedinUrl: "https://www.linkedin.com/in/shreya-chaudhary-140a15365/",
    mailUrl: "mailto:shreya.chaudhary.25cse@bmu.edu.in",
    level: "executive",
    department: "Marketing"
  },
  {
    name: "Shambhavi Tandon",
    role: "Marketing & Outreach",
    description: "Pehle ye decide kro camera kiska use hoga — ashish ka ya mera!",
    src: `${TEAM_PHOTOS_URL}/shambhavi-tandon.jpg`,
    linkedinUrl: "https://www.linkedin.com/in/shambhavi-tandon-042022438/",
    mailUrl: "mailto:shambhavi.tandon.25cse@bmu.edu.in",
    level: "executive",
    department: "Marketing"
  },
  {
    name: "Ansh Garg",
    role: "Marketing & Outreach",
    description: "Part time marketer, but full time hype officer!",
    src: `${TEAM_PHOTOS_URL}/ansh-garg.jpg`,
    linkedinUrl: "https://www.linkedin.com/in/ansh-garg-tech/",
    mailUrl: "mailto:ansh.garg.25cse@bmu.edu.in",
    level: "executive",
    department: "Marketing"
  },
  {
    name: "Harnoor Kaur",
    role: "Marketing & Outreach",
    description: "Team me nayi hoon, par vibe already Pro level hai!",
    src: `${TEAM_PHOTOS_URL}/harnoor-kaur.jpg`,
    linkedinUrl: "https://www.linkedin.com/in/harnoor-kaur-1663673b3/",
    mailUrl: "mailto:harnoor.kaur.26cse@bmu.edu.in",
    level: "executive",
    department: "Marketing"
  },
  {
    name: "Aparna",
    role: "Video Editing",
    description: "Bulane ke baad aati hoon, par bolne ke baad sabko silent mode pe daal deti hoon.",
    src: `${TEAM_PHOTOS_URL}/aparna.jpg`,
    linkedinUrl: "https://www.linkedin.com/in/aparna-bhardwaj-412a54392/",
    mailUrl: "mailto:aparna.25cse@bmu.edu.in",
    level: "executive",
    department: "Creative"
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