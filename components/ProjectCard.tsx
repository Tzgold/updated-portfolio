import React, { useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { ProjectItem } from '../types';
import Nails from './Nails';

interface Props {
  item: ProjectItem;
  index: number;
}

const ProjectCard: React.FC<Props> = ({ item, index }) => {
  const live = item.linkLive && item.linkLive !== '#' ? item.linkLive : undefined;
  const source = item.linkSource;
  const sourceLabel = item.sourceLabel || 'GitHub';
  const shots = item.shots?.length ? item.shots : item.image ? [item.image] : [];
  const [current, setCurrent] = useState(0);
  const move = (step: number) => {
    setCurrent(previous => (previous + step + shots.length) % shots.length);
  };

  return (
    <article
      className="project-scrap paper-sheet"
      style={{ ['--tilt' as string]: index % 2 === 0 ? '-1.1deg' : '1.2deg' }}
    >
      <Nails />
      <div className="project-spread">
        {shots.length > 0 && (
          <figure className="project-print" aria-label={`${item.title} previews`}
            onKeyDown={event => {
              if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
              event.preventDefault();
              move(event.key === 'ArrowLeft' ? -1 : 1);
            }}
          >
            <img key={shots[current]} src={shots[current]} alt={`${item.title} preview ${current + 1}`} />
            {shots.length > 1 && (
              <figcaption>
                <button type="button" aria-label={`Previous ${item.title} preview`} onClick={() => move(-1)}>
                  <ArrowLeft size={18} aria-hidden="true" />
                </button>
                <span aria-live="polite" aria-atomic="true">{current + 1} / {shots.length}</span>
                <button type="button" aria-label={`Next ${item.title} preview`} onClick={() => move(1)}>
                  <ArrowRight size={18} aria-hidden="true" />
                </button>
              </figcaption>
            )}
          </figure>
        )}
        <div className="project-copy">
          <div className="project-copy-head">
            <p className="stamp paper-ink">{String(index + 1).padStart(2, '0')}</p>
            {item.logo && <img className="project-logo" src={item.logo} alt="" />}
          </div>
          <h3 className="paper-ink">{item.title}</h3>
          <p className="project-desc">{item.description}</p>
          {item.technologies && (
            <div className="tech-row">
              {item.technologies.map((tech) => (
                <span key={tech}>{tech}</span>
              ))}
            </div>
          )}
          <div className="project-links">
            {live && (
              <a href={live} target="_blank" rel="noopener noreferrer">
                Open live
              </a>
            )}
            {source && (
              <a href={source} target="_blank" rel="noopener noreferrer">
                {sourceLabel}
              </a>
            )}
          </div>
        </div>
      </div>
    </article>
  );
};

export default ProjectCard;
