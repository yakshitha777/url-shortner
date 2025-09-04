import React, { useEffect } from "react";
import { useParams } from "react-router-dom";

export default function RedirectPage() {
  const { shortcode } = useParams();

  useEffect(() => {
    const storedLinks = JSON.parse(localStorage.getItem("shortLinks")) || [];
    const matchedLink = storedLinks.find(item => item.shortcode === shortcode);

    if (matchedLink) {
      const currentTime = new Date();
      if (currentTime < new Date(matchedLink.expiry)) {
        // Record the click
        const newClick = {
          time: currentTime,
          source: document.referrer || "direct",
          location: "Unknown"
        };
        matchedLink.clicks.push(newClick);

        localStorage.setItem("shortLinks", JSON.stringify(storedLinks));

        // Redirect to original URL
        window.location.replace(matchedLink.longUrl);
      } else {
        alert("Sorry, this short link has expired.");
      }
    } else {
      alert("Invalid shortcode. Please check the URL.");
    }
  }, [shortcode]);

  return <p>Redirecting you to the destination...</p>;
}
