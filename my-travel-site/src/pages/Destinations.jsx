import React from "react";

const destinations = [
  {
    name: "Paris",
    description: "Romantic city famous for the Eiffel Tower and art museums."
  },
  {
    name: "Tokyo",
    description: "Modern city with technology, food, and traditional temples."
  },
  {
    name: "New York",
    description: "A city that never sleeps, full of energy and culture."
  },
  {
    name: "Helsinki",
    description: "Beautiful Nordic city with nature and design."
  }
];

function Destinations() {
  return (
    <section>
      <h2>Popular Destinations</h2>
      <p>
        Discover some of our favorite destinations. You can use this as a base
        and add your own real places later.
      </p>

      <div className="grid">
        {destinations.map((d) => (
          <div className="card" key={d.name}>
            <h3>{d.name}</h3>
            <p>{d.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Destinations;
