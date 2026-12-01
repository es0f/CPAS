import { useEffect, useState } from 'react';

function App() {
  const [restaurants, setRestaurants] = useState([]);
  const [selectedRestaurant, setSelectedRestaurant] = useState(null);
  const [menu, setMenu] = useState(null);
  const [search, setSearch] = useState('');
  const [error, setError] = useState('');
  useEffect(() => {
    fetch('https://media2.edu.metropolia.fi/restaurant/api/v1/restaurants')
      .then((response) => response.json())
      .then((data) => {
        console.log(data);
        setRestaurants(data.sort((a, b) => a.name.localeCompare(b.name)));
    });
  }, []);
  const getDailymenu = () => {
    setMenu(null);
    setError('');
    if (selectedRestaurant) {
      fetch(`https://media2.edu.metropolia.fi/restaurant/api/v1/restaurants/daily/${selectedRestaurant}/en`)
        .then((response) => {
          if (!response.ok) {
            throw new Error('Connection failed');
        } 
          return response.json();
        })
        .then((data) => {
          console.log(data);
          setMenu(data);  
        })
        .catch(() => setError('Connection failed'));
    } 
  }
  const getWeeklymenu = () => {
    setMenu(null);
    setError('');
    if (selectedRestaurant) {
      fetch(`https://media2.edu.metropolia.fi/restaurant/api/v1/restaurants/weekly/${selectedRestaurant}/en`)
        .then((response) => {
          if (!response.ok) {
            throw new Error('Connection failed');
          }
          return response.json();
        })
        .then((data) => {
          console.log(data);
          setMenu(data);
        })
        .catch(() => setError('Connection failed'));
    } 
  }
  const filteredRestaurants = restaurants.filter((restaurant) =>
  restaurant.name.toLowerCase().includes(search.toLowerCase())
  );
  return (
    <div>
      <h1>Student Restaurants</h1>

      <input
        type="text"
        placeholder="Search restaurants"
        value={search}
        onChange={(event) => setSearch(event.target.value)}
      />
       <div className="restaurant-list">
        {filteredRestaurants.map((restaurant) => (
        <button key={restaurant._id} onClick={() => {
          setSelectedRestaurant(restaurant._id)
          setMenu(null);
        }}>
          {restaurant.name}
        </button>
        ))}
        </div>
        <div className = 'menu-buttons'>
       {selectedRestaurant && (
        <>
        <button onClick ={getDailymenu}>Daily Menu</button>
        <button onClick={getWeeklymenu}>Weekly Menu</button>
        </>
        )}
        </div>
        {error && <p>{error}</p>}
      {menu && (menu.days || menu.courses) && (
       <div>
          {menu.days ? (
            menu.days.map((day, index) => (
              <div key={index}>
                <h2>{day.date}</h2>

               {day.courses.map((course, index) => (
                 <div key={index}>
                   <h3>{course.name}</h3>
                   <p>Price: {course.price}</p>
                   <p>Diet: {course.diets}</p>
                 </div>
               ))}
             </div>
           ))
         ) : (
           menu.courses.map((course, index) => (
             <div key={index}>
               <h3>{course.name}</h3>
               <p>Price: {course.price}</p>
               <p>Diet: {course.diets}</p>
             </div>
           ))
         )}
       </div>
      )}
    </div>
  );
}

export default App;
