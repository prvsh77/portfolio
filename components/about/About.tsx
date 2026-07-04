import React from "react";
import Section from "../main/Section";
import Image from "next/image";
import { a, useTrail } from "@react-spring/web";
import useIntersectionObserver from "../../hooks/useIntersectionObserver";

interface AboutProps {
  aboutRef?: React.MutableRefObject<null>;
}

const About: React.FC<AboutProps> = ({ aboutRef }) => {
  const [springs, api] = useTrail(2, () => ({
    from: {
      y: 50,
      opacity: 0,
    },
    config: {
      tension: 200,
      friction: 28,
    },
  }));

  useIntersectionObserver(aboutRef, () => {
    api.start({
      y: 0,
      opacity: 1,
    });
  });

  return (
    <Section label="about" sectionRef={aboutRef}>
      <a.header style={springs[0]}>
        <h2>About Me</h2>
      </a.header>
      <a.div className="about__container" style={springs[1]}>
        <article className="about__content">
          <p>
            I&apos;m M Prashant Rao, a B.Tech Computer Science student based in Bengaluru with a passion for building intelligent systems that solve real-world problems. My interests span Machine Learning, Generative AI, Natural Language Processing, Computer Vision, and Large Language Models, where I enjoy transforming complex ideas into practical applications. I have experience developing AI-powered solutions using RAG pipelines, NLP workflows, vector embeddings, prompt engineering, and modern development tools, while continuously exploring the foundations behind intelligent systems. Beyond development, I am deeply interested in Agentic AI, multimodal systems, open-source innovation, and the future of human-AI collaboration. I believe the next generation of software will be AI-native, and I am constantly learning, experimenting, and building projects that move toward that future. Whether it&apos;s contributing to open source, creating AI-driven products, or exploring emerging technologies, I&apos;m always excited to take on new challenges and turn ambitious ideas into reality.
          </p>

          <p>
            If my portfolio interests you, or you need an enthusiastic developer on your team, I am{" "}
            <a href="mailto:mprashantrao9@gmail.com">available for hire.</a>
          </p>
          <span className="extra-info">
            DO YOU HAVE A COOL WEBSITE OR APPLICATION IN MIND? <br />I WOULD LOVE TO{" "}
            <a href="#contact">HEAR ABOUT IT</a>
          </span>
        </article>
        <div className="about__image">
          <Image
            src="/prashant_pic_img.jpg"
            width={500}
            height={500}
            alt="Headshot"
          />
        </div>
      </a.div>
    </Section>
  );
};

export default About;
