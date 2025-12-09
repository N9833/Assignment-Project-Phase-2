import React, { useState } from "react";

function Gallery() {
  const [likes, setLikes] = useState([0, 0, 0]);

  function handleLike(index) {
    const copy = [...likes];
    copy[index] += 1;
    setLikes(copy);
  }

  return (
    <section>
      <h2>Gallery</h2>
      <p>Some example travel images from our adventures.</p>

      <div className="grid">
        <div className="card">
          <h3>Tropical Beach</h3>
          <p>Relax on a sunny beach with clear blue water.</p>
          <button
            className="btn"
            type="button"
            onClick={() => handleLike(0)}
          >
            Like ({likes[0]})
          </button>
        </div>

        <div className="card">
          <h3>Mountain Escape</h3>
          <p>Enjoy fresh air and stunning mountain views.</p>
          <button
            className="btn"
            type="button"
            onClick={() => handleLike(1)}
          >
            Like ({likes[1]})
          </button>
        </div>

        <div className="card">
          <h3>City Lights</h3>
          <p>Experience the excitement of a busy city at night.</p>
          <button
            className="btn"
            type="button"
            onClick={() => handleLike(2)}
          >
            Like ({likes[2]})
          </button>
        </div>
      </div>
    </section>
  );
}

export default Gallery;
