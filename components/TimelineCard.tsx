import React from 'react';
import { TimelineItem } from '../types';
import Nails from './Nails';

interface Props {
  item: TimelineItem;
  index: number;
}

const TimelineCard: React.FC<Props> = ({ item, index }) => {
  return (
    <article
      className="paper-slip paper-sheet"
      style={{ ['--tilt' as string]: index % 2 === 0 ? '-1.3deg' : '1.4deg' }}
    >
      <Nails />
      <div className="slip-head">
        <div>
          <p className="slip-date paper-ink">{item.date}</p>
          <h3 className="paper-ink">{item.title}</h3>
          {item.subtitle && <p className="slip-role">{item.subtitle}</p>}
        </div>
        {item.logo && (
          <img className="sheet-mark" src={item.logo} alt={`${item.title} mark`} />
        )}
      </div>
      <p className="slip-body">{item.description}</p>
      {item.bullets && (
        <ul>
          {item.bullets.map((bullet) => (
            <li key={bullet}>{bullet}</li>
          ))}
        </ul>
      )}
    </article>
  );
};

export default TimelineCard;
