import React, { useEffect, useRef } from "react";
import Section from "../main/Section";
import { useTrail, a } from "@react-spring/web";

interface heroProps {
  heroRef?: React.MutableRefObject<null>;
}


const Hero: React.FC<heroProps> = ({ heroRef }) => {
  const videoRef = useRef<HTMLVideoElement>(null);

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !videoRef.current.muted;
    }
  };

  const handleMouseLeave = () => {
    if (videoRef.current) {
      videoRef.current.muted = true;
    }
  };

  const [springs, api] = useTrail(5, () => ({
    from: {
      y: 50,
      opacity: 0,
    },
    config: {
      tension: 235,
      friction: 28,
    },
  }));

  // Start hero animation after a second
  useEffect(() => {
    const t = setTimeout(() => {
      api.start({
        y: 0,
        opacity: 1,
      });
    }, 1000);

    return () => clearTimeout(t);
  }, []);

  return (
    <Section label="hero" id="content" sectionRef={heroRef}>
      <div className="hero__container">
        <div className="hero__content">
          <a.h1 style={springs[0]}>Hi, my name is</a.h1>
          <a.h2 style={springs[0]}>M Prashant Rao.</a.h2>
          <a.h3 style={springs[1]}>I build AI-driven software systems.</a.h3>
          <a.p style={springs[2]}>
            I develop AI-powered applications using LLMs, RAG, NLP,
            Computer Vision, and modern AI infrastructure.

            Passionate about transforming cutting-edge AI research into
            scalable products that solve real-world problems.
          </a.p>
          <a.a href="#featured" style={springs[3]}>
            <button tabIndex={-1}>Check out my work!</button>
          </a.a>
        </div>

        <a.div
          className="hero__video-card"
          style={springs[4]}
          onClick={toggleMute}
          onMouseLeave={handleMouseLeave}
          title="Click to Mute/Unmute"
        >
          <div className="hero__video-wrapper">
            <video
              ref={videoRef}
              src="/Prashant_intro_video.mp4"
              autoPlay
              muted
              playsInline
              loop
              preload="metadata"
            />
          </div>
        </a.div>
      </div>
    </Section>
  );
};

export default Hero;

