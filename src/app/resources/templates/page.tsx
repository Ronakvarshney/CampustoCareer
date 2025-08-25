import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { FileText, Mail, Sparkles, Brain, Notebook } from "lucide-react";
import Sidebar from "@/components/Sidebar";


export const resources = [
  {
    id: 1,
    title: "Resume Templates",
    description:
      "Professional and ATS-friendly resume templates for job applications.",
    content:
      "Download our professionally designed, ATS-friendly resume template along with a comprehensive guide on how to optimize your resume for applicant tracking systems.",
    whatsIncluded: [
      "Professional resume template (Word and PDF formats)",
      "ATS optimization guide",
      "Action verb list for strong bullet points",
      "Industry-specific resume examples",
      "Common resume mistakes to avoid",
    ],
    howToUse: [
      "Download the template file (choose your preferred format)",
      "Replace the placeholder text with your information",
      "Follow the ATS optimization tips",
      "Save as PDF before submitting applications",
      "Customize for different job applications",
    ],
    icon: <FileText className="h-6 w-6 text-blue-500" />,
    link: "/resources/templates/1",
  },
  {
    id: 2,
    title: "Cold Email Templates",
    description:
      "Proven cold email templates to get responses from recruiters & companies.",
    content:
      "Get tried-and-tested cold email templates to reach out to recruiters, hiring managers, and potential collaborators with maximum response rates.",
    whatsIncluded: [
      "5 recruiter-focused cold email templates",
      "Follow-up email sequences",
      "Subject line suggestions",
      "Do's and Don'ts for cold emailing",
      "Examples of successful cold emails",
    ],
    howToUse: [
      "Select the template suitable for your purpose",
      "Personalize with the recipient's name and company details",
      "Keep the email concise and to the point",
      "Use a professional signature",
      "Follow up after 3-5 days if no response",
    ],
    icon: <Mail className="h-6 w-6 text-green-500" />,
    link: "/resources/templates/2",
  },
  {
    id: 3,
    title: "AI Resume Prompts",
    description:
      "Best ChatGPT & AI prompts to craft the perfect resume summary & experience.",
    content:
      "Use these AI-powered prompts to generate professional summaries, optimized job descriptions, and impactful bullet points for your resume.",
    whatsIncluded: [
      "10 AI prompts for crafting strong resume summaries",
      "Prompts for converting job descriptions into ATS-friendly bullet points",
      "Examples of optimized experience sections",
      "Tips to refine AI-generated text",
      "Common mistakes to avoid while using AI for resumes",
    ],
    howToUse: [
      "Copy the AI prompt into ChatGPT or Gemini",
      "Paste your job role and responsibilities as input",
      "Generate multiple variations and choose the best",
      "Review and humanize the AI-generated content",
      "Tailor it for each job application",
    ],
    icon: <Sparkles className="h-6 w-6 text-purple-500" />,
    link: "/resources/templates/3",
  },
  {
    id: 4,
    title: "AI Project Prompts",
    description:
      "Creative AI prompts to build amazing projects & boost your portfolio.",
    content:
      "Get a list of creative and practical AI prompts to help you generate unique project ideas, build portfolio-ready apps, and showcase your skills.",
    whatsIncluded: [
      "20 AI prompts for web & app project ideas",
      "Prompts to generate project documentation",
      "Prompts for writing GitHub README files",
      "Tips to make projects interview-ready",
      "Best practices for presenting AI-generated projects",
    ],
    howToUse: [
      "Use AI prompts to brainstorm unique project ideas",
      "Pick 1-2 feasible projects to build",
      "Ask AI to generate documentation and feature lists",
      "Implement core features and push to GitHub",
      "Add a detailed README for recruiters",
    ],
    icon: <Brain className="h-6 w-6 text-orange-500" />,
    link: "/resources/templates/4",
  },
  {
    id: 5,
    title: "Web Development Stuff Notes",
    description:
      "Beautifully crafted handwritten notes covering all fundamental and advanced web development concepts, perfect for quick revision and reference.",
    content:
      "Comprehensive handwritten notes covering HTML, CSS, JavaScript, React, Node.js, Express, and MongoDB, designed for quick revision before interviews and exams.",
    whatsIncluded: [
      "HTML & CSS fundamentals with examples",
      "JavaScript ES6+ concepts & cheat sheets",
      "React hooks, components, and state management notes",
      "Node.js & Express.js backend notes",
      "MongoDB queries and schema design guide",
    ],
    howToUse: [
      "Download the PDF version of the notes",
      "Revise key concepts daily (15-20 min)",
      "Bookmark important sections for quick reference",
      "Practice coding examples alongside reading",
      "Use them before interviews for quick brushing up",
    ],
    icon: <Notebook className="h-6 w-6 text-blue-800" />,
    link: "/resources/templates/5",
  },
];


export default function ResourcesPage() {
  return (
    <div className="min-h-screen bg-[rgb(17,33,33)] p-6">
      <Sidebar/>
      <div className="max-w-6xl  mx-auto">
        <h1 className="text-3xl font-bold text-yellow-400 text-center mb-6">📚 Resources</h1>
        <p className="text-center text-white text-gray-600 mb-10">
          Explore templates, prompts, and tools to enhance your career growth.
        </p>

        <div className="grid grid-cols-1  md:grid-cols-2 lg:grid-cols-3 gap-6">
          {resources.map((resource, index) => (
            <Card key={index} className="shadow-lg bg-green-900/30 hover:shadow-xl transition-shadow duration-300">
              <CardHeader className="flex flex-row items-center bg-red-900 p-4 gap-3">
                {resource.icon}
                <CardTitle className="text-lg text-yellow-400 ">{resource.title}</CardTitle>
              </CardHeader>
              <CardContent className="">
                <p className="text-sm text-white mt-10 mb-4">{resource.description}</p>
                <Button className="w-full" variant="outline" asChild>
                  <a href={resource.link}>View Resource -</a>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
