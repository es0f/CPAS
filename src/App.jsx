import { useEffect, useState, useRef, useContext } from 'react';
import './App.css';
import Register from './components/register';
import Login from './components/login';
import {UserContext} from './contexts/usercontext.jsx';
import ProfilePicture from './components/pfp.jsx';

function App() {
  const [restaurants, setRestaurants] = useState([]);
  const [selectedRestaurant, setSelectedRestaurant] = useState(null);
  const [menu, setMenu] = useState(null);
  const [search, setSearch] = useState('');
  const [error, setError] = useState('');
  const menuRef = useRef(null);
  const [showLogin, setShowLogin] = useState(false);
  const [showRegister, setShowRegister] = useState(false);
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
  const { user, handleLogout } = useContext(UserContext);

  const [favorites, setFavorites] = useState(
  JSON.parse(localStorage.getItem('favorites')) || [],
  );
  const toggleFavorite = (id) => {
   const updatedFavorites = favorites.includes(id)
      ? favorites.filter((fav) => fav !== id)
      : [...favorites, id];
    setFavorites(updatedFavorites);
    localStorage.setItem('favorites', JSON.stringify(updatedFavorites));
  };
  const [notes, setNotes] = useState(
    JSON.parse(localStorage.getItem('notes')) || {},
  );

  const updateNote = (id, value) => {
    const updatedNotes = { ...notes, [id]: value };
      setNotes(updatedNotes);
      localStorage.setItem('notes', JSON.stringify(updatedNotes));
  };
  return (
    <div>
      <h1>Student Restaurants</h1>
      <header className='navbar'>
      {user ? (
        <>
          <ProfilePicture />
          <span>Welcome, {user.username}!</span>
        <button onClick={handleLogout}>Logout</button>
        </>
      ) : (
        <>
          <button onClick={() => {
           setShowLogin(!showLogin);
           setShowRegister(false);
         }}>Login</button>

         <button onClick={() => {
            setShowRegister(!showRegister);
           setShowLogin(false);
          }}>Register</button>
        </>
      )}
      </header>
      {showLogin && <Login onSuccess={() => setShowLogin(false)} />}
      {showRegister && <Register onSuccess={() => setShowRegister(false)} />}
      <input
        type="text"
        placeholder="Search restaurants"
        value={search}
        onChange={(event) => setSearch(event.target.value)}
      />
       <div className="restaurant-list">
        {filteredRestaurants.map((restaurant) => (
           <div key={restaurant._id}>
          <button onClick={() => toggleFavorite(restaurant._id)}>
          {favorites.includes(restaurant._id) ? '❤️' : '🤍'}
          </button>
        <button key={restaurant._id} onClick={() => {
          setSelectedRestaurant(restaurant._id)
          setMenu(null);
          setError('');
          menuRef.current.scrollIntoView({ behavior: 'smooth' });
        }}>
          <span>{restaurant.name}</span>
          <span className = 'view-menu'>View Menu</span>
        </button>
        <textarea
          placeholder="Write a small note..."
          value={notes[restaurant._id] || ''}
         onChange={(event) =>
           updateNote(restaurant._id, event.target.value)
         }
        />
        </div>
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
      <div ref={menuRef}>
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
    </div>
  );
}

export default App;
