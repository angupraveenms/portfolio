import React, { useEffect, useRef } from 'react';
import styled from 'styled-components';
import { srConfig } from '@config';
import sr from '@utils/sr';
import { usePrefersReducedMotion } from '@hooks';

const StyledEducationSection = styled.section`
  max-width: 1000px;
  margin: 0 auto;
  padding: 0 0 100px;

  @media (max-width: 768px) {
    padding: 0 0 80px;
  }

  h3 {
    margin-bottom: 25px;
    font-size: var(--fz-heading);
  }

  ul {
    padding: 0;
    margin: 0;
    list-style: none;
  }

  li {
    display: flex;
    justify-content: space-between;
    gap: 5px 30px;
    padding: 18px 0;
    border-top: 1px solid var(--lightest-navy);

    @media (max-width: 600px) {
      flex-direction: column;
    }
  }

  .degree {
    color: var(--lightest-slate);
    font-size: var(--fz-xl);
  }

  .school {
    font-size: var(--fz-lg);
  }

  .range {
    flex-shrink: 0;
    color: var(--light-slate);
    font-family: var(--font-mono);
    font-size: var(--fz-sm);
  }

  .languages {
    margin: 0;
    padding-top: 18px;
    border-top: 1px solid var(--lightest-navy);
    font-size: var(--fz-lg);

    span {
      margin-right: 8px;
      color: var(--green);
      font-family: var(--font-mono);
      font-size: var(--fz-sm);
    }
  }
`;

const education = [
  {
    degree: 'PhD, Computational Mechanics (in progress)',
    school: 'TU Darmstadt, Germany',
    range: 'August 2026 - Present',
  },
  {
    degree: 'M.Sc., Computational Sciences in Engineering',
    school: 'TU Braunschweig, Germany',
    range: 'October 2017 - June 2021',
  },
  {
    degree: 'B.E., Mechanical Engineering',
    school: 'Dayananda Sagar College of Engineering, Bangalore, India',
    range: 'August 2012 - August 2016',
  },
];

const Education = () => {
  const revealContainer = useRef(null);
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion) {
      return;
    }
    sr.reveal(revealContainer.current, srConfig());
  }, []);

  return (
    <StyledEducationSection id="education" ref={revealContainer}>
      <h3>Education and Languages</h3>

      <ul>
        {education.map(({ degree, school, range }) => (
          <li key={degree}>
            <div>
              <div className="degree">{degree}</div>
              <div className="school">{school}</div>
            </div>
            <div className="range">{range}</div>
          </li>
        ))}
      </ul>

      <p className="languages">
        <span>Languages:</span> English (fluent) · German (C1) · Tamil (native) · Hindi (fluent) ·
        Kannada (fluent)
      </p>
    </StyledEducationSection>
  );
};

export default Education;
