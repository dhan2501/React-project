import { useEffect, useState } from "react";
import "./SocialMediaLinks.css";

function SocialMediaLinks() {
  const [links, setLinks] = useState([]);

  useEffect(() => {
    fetch("https://backend.mpgstone.co.uk/api/social-media/")
      .then(res => res.json())
      .then(data => setLinks(data.social_media_links))
      .catch(err => console.error("Error fetching social media links:", err));
  }, []);

  return (
    <div className="social-links">
      <h2>Follow Us</h2>
      <div className="icons">
        {links.map(item => (
          <a key={item.id} href={item.url} target="_blank" rel="noopener noreferrer">
            <i className={`fab fa-${item.platform}`}></i>
          </a>
        ))}
      </div>
    </div>
  );
}

export default SocialMediaLinks;
