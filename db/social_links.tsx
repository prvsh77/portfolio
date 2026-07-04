import { FaGithub, FaLinkedinIn, FaTwitter } from "react-icons/fa";
import { SiGmail, SiWellfound } from "react-icons/si";

const socialLinks = [
  {
    title: "Gmail",
    href: "mailto:mprashantrao9@gmail.com",
    icon: <SiGmail />,
  },
  {
    title: "Github",
    href: "https://github.com/prvsh77",
    icon: <FaGithub />,
  },
  {
    title: "LinkedIn",
    href: "https://www.linkedin.com/in/prvshrvo/",
    icon: <FaLinkedinIn />,
  },
  
];
export default socialLinks;
export type socialLinksType = typeof socialLinks;

