const About = () => {
  return (
    <div className="container mt-5 text-light mb-5">
     
      <div className="w-100 mb-4">
  <img
    src="https://www.shutterstock.com/image-photo/travel-agency-banner-flex-tourism-260nw-2405640761.jpg"
    className="img-fluid w-100"
    style={{ maxHeight: "400px", objectFit: "cover" }}
    alt="Travel Banner"
  />
</div>

      <h2 className="mb-4">🌍 About Dream Destinations</h2>

      
      <div className="card bg-light text-dark p-4 mb-4">
        <p>
          Dream Destinations Tracker helps you plan and visualize the places you want to explore.
          Whether it's a tropical island, a historic city, or a mountain retreat, this app lets you
          log your travel dreams and mark them as visited once fulfilled.
        </p>

        <h4 className="mt-4">🗺️ Why You'll Love It</h4>
        <ul>
          <li>Track your travel goals with purpose</li>
          <li>Attach personal meaning to each destination</li>
          <li>Celebrate your journey by marking places as visited</li>
        </ul>
      </div>

      <h4 className="mb-3">📸 Inspiration Gallery</h4>
<div className="row g-3 mb-4">
  <div className="col-md-4">
    <img
      src="https://media.istockphoto.com/id/635758088/photo/sunrise-at-the-eiffel-tower-in-paris-along-the-seine.jpg?s=612x612&w=0&k=20&c=rdy3aU1CDyh66mPyR5AAc1yJ0yEameR_v2vOXp2uuMM="
      className="img-fluid rounded shadow object-fit-cover w-100"
      style={{ height: "250px" }}
      alt="Paris"
    />
  </div>
  <div className="col-md-4">
    <img
      src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSla_b2LQWIk9hxztEEgGFG6koyJNkKsDkwRQ&s"
      className="img-fluid rounded shadow object-fit-cover w-100"
      style={{ height: "250px" }}
      alt="Bali"
    />
  </div>
  <div className="col-md-4">
    <img
      src="https://wallpapers.com/images/featured/america-pictures-r6jsqyj9mgl0bwxw.jpg"
      className="img-fluid rounded shadow object-fit-cover w-100"
      style={{ height: "250px" }}
      alt="New York"
    />
  </div>
</div>

      
      <div className="card bg-light text-dark p-4">
        <h4 className="mt-2">✨ Coming Soon</h4>
        <ul>
          <li>Animated map of visited destinations</li>
          <li>Photo uploads for each location</li>
          <li>Travel journal integration</li>
        </ul>
      </div>
    </div>
  );
};

export default About;