import React from 'react';
import { MapPin, Heart } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { venues as allVenues, money, photo, go } from '../constants/data';
import Button from './Button';

export default function Cards({ list = allVenues }) {
  const { fav, toggleFav } = useApp();

  return (
    <div className="cards">
      {list.map((v) => {
        const idx = allVenues.findIndex((x) => x.id === v.id);
        return (
          <article className="venue-card" key={v.id}>
            {/* Image */}
            <div className="venue-card-image">
              <img src={photo(v.img)} alt={v.name} />
              <span className="available-badge">Available</span>
              <button
                className={`venue-heart${fav.includes(idx) ? ' liked' : ''}`}
                onClick={() => toggleFav(idx)}
                aria-label="Favourite"
              >
                <Heart size={15} />
              </button>
            </div>

            {/* Body */}
            <div className="venue-card-body">
              <h3 className="venue-card-title">{v.name}</h3>
              <p className="venue-card-loc">
                <MapPin size={13} /> {v.loc}
              </p>

              {/* Sport tags */}
              <div className="venue-tags">
                {(v.sports || [v.sport]).map((s) => (
                  <span className="venue-tag" key={s}>{s}</span>
                ))}
              </div>

              {/* Amenities */}
              <div className="venue-amenities">
                {(v.amenities || []).map((a) => (
                  <span className="venue-amenity" key={a}>✓ {a}</span>
                ))}
              </div>

              {/* Footer */}
              <div className="venue-card-footer">
                <div className="venue-price">
                  From {money(v.price)}<small> / hour</small>
                </div>
                <Button onClick={() => go('/venues/' + idx)}>
                  View Venue →
                </Button>
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}
