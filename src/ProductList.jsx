import React, { useState, useEffect } from 'react';
import './ProductList.css';
import { useDispatch, useSelector } from 'react-redux';
import { addItem } from './CartSlice';
import CartItem from './CartItem';

function ProductList({ onHomeClick }) {
  // Controls whether the cart page is displayed
  const [showCart, setShowCart] = useState(false);

  // Task 1.4: state to track which products have already been added to the cart.
  // Shape: { [plantName]: true }
  const [addedToCart, setAddedToCart] = useState({});

  const dispatch = useDispatch();

  // Task 4: access the Redux store to retrieve the total quantity of items in the cart
  const cartItems = useSelector((state) => state.cart.items);
  const totalQuantity = cartItems.reduce((total, item) => total + item.quantity, 0);

  // Keep the "Added to Cart" button states in sync with the actual cart.
  // If an item is removed from the cart, its Add to Cart button is re-enabled.
  useEffect(() => {
    const inCart = {};
    cartItems.forEach((item) => {
      inCart[item.name] = true;
    });
    setAddedToCart(inCart);
  }, [cartItems]);

  const plantsArray = [
    {
      category: 'Air Purifying Plants',
      plants: [
        {
          name: 'Snake Plant',
          image:
            'https://cdn.pixabay.com/photo/2021/01/22/06/04/snake-plant-5939187_1280.jpg',
          description: 'Produces oxygen at night, improving air quality.',
          cost: '$15',
        },
        {
          name: 'Spider Plant',
          image:
            'https://cdn.pixabay.com/photo/2018/07/11/06/47/chlorophytum-3530413_1280.jpg',
          description: 'Filters formaldehyde and xylene from the air.',
          cost: '$12',
        },
        {
          name: 'Peace Lily',
          image:
            'https://cdn.pixabay.com/photo/2019/06/12/14/14/peace-lily-4271903_1280.jpg',
          description: 'Removes mold spores and purifies the air.',
          cost: '$18',
        },
        {
          name: 'Boston Fern',
          image:
            'https://cdn.pixabay.com/photo/2020/04/30/19/52/boston-fern-5114414_1280.jpg',
          description: 'Adds humidity to the air and removes toxins.',
          cost: '$20',
        },
        {
          name: 'Rubber Plant',
          image:
            'https://cdn.pixabay.com/photo/2020/02/15/11/49/flower-4850237_1280.jpg',
          description: 'Easy to care for and effective at removing toxins.',
          cost: '$17',
        },
        {
          name: 'Aloe Vera',
          image:
            'https://cdn.pixabay.com/photo/2018/04/02/07/42/leaf-3283175_1280.jpg',
          description: 'Purifies the air and has healing properties for skin.',
          cost: '$14',
        },
      ],
    },
    {
      category: 'Aromatic Fragrant Plants',
      plants: [
        {
          name: 'Lavender',
          image:
            'https://images.unsplash.com/photo-1611909023032-2d6b3134ecba?q=80&w=1074&auto=format&fit=crop',
          description: 'Calming scent, used in aromatherapy.',
          cost: '$20',
        },
        {
          name: 'Jasmine',
          image:
            'https://images.unsplash.com/photo-1592729645009-b96d1e63d14b?q=80&w=687&auto=format&fit=crop',
          description: 'Sweet fragrance, promotes relaxation.',
          cost: '$18',
        },
        {
          name: 'Rosemary',
          image:
            'https://cdn.pixabay.com/photo/2019/10/11/07/12/rosemary-4541241_1280.jpg',
          description: 'Invigorating scent, often used in cooking.',
          cost: '$15',
        },
        {
          name: 'Mint',
          image:
            'https://cdn.pixabay.com/photo/2016/01/07/18/16/mint-1126282_1280.jpg',
          description: 'Refreshing aroma, used in teas and cooking.',
          cost: '$12',
        },
        {
          name: 'Lemon Balm',
          image:
            'https://cdn.pixabay.com/photo/2019/09/16/07/41/balm-4480134_1280.jpg',
          description: 'Citrusy scent, relieves stress and promotes sleep.',
          cost: '$14',
        },
        {
          name: 'Hyacinth',
          image:
            'https://cdn.pixabay.com/photo/2019/04/07/20/20/hyacinth-4110726_1280.jpg',
          description: 'Hyacinth is a beautiful flowering plant known for its sweet fragrance.',
          cost: '$22',
        },
      ],
    },
    {
      category: 'Insect Repellent Plants',
      plants: [
        {
          name: 'Oregano',
          image:
            'https://cdn.pixabay.com/photo/2015/05/30/21/47/oregano-790702_1280.jpg',
          description: 'The oregano plants contains compounds that can repel certain insects.',
          cost: '$10',
        },
        {
          name: 'Marigold',
          image:
            'https://cdn.pixabay.com/photo/2022/02/22/05/45/marigold-7028063_1280.jpg',
          description: 'Triggers and bright, repels mosquitoes and other insects.',
          cost: '$8',
        },
        {
          name: 'Geraniums',
          image:
            'https://cdn.pixabay.com/photo/2012/04/26/21/51/flowerpot-43270_1280.jpg',
          description: 'Known for their insect-repelling properties while adding a pleasant scent.',
          cost: '$20',
        },
        {
          name: 'Basil',
          image:
            'https://cdn.pixabay.com/photo/2016/07/24/20/48/tulsi-1539181_1280.jpg',
          description: 'Repels flies and mosquitoes with its aromatic leaves.',
          cost: '$9',
        },
        {
          name: 'Lemon Grass',
          image:
            'https://cdn.pixabay.com/photo/2019/07/07/14/26/lemongrass-4322443_1280.jpg',
          description: 'Repels mosquitoes with its strong citrus scent.',
          cost: '$16',
        },
        {
          name: 'Catnip',
          image:
            'https://cdn.pixabay.com/photo/2015/07/02/21/55/cat-829681_1280.jpg',
          description: 'Repels mosquitoes and is loved by cats.',
          cost: '$13',
        },
      ],
    },
    {
      category: 'Medicinal Plants',
      plants: [
        {
          name: 'Echinacea',
          image:
            'https://cdn.pixabay.com/photo/2014/12/05/03/53/echinacea-557477_1280.jpg',
          description: 'Boosts the immune system and helps fight off colds.',
          cost: '$16',
        },
        {
          name: 'Chamomile',
          image:
            'https://cdn.pixabay.com/photo/2016/08/19/19/45/flowers-1606041_1280.jpg',
          description: 'Soothes anxiety and promotes restful sleep.',
          cost: '$15',
        },
        {
          name: 'Calendula',
          image:
            'https://cdn.pixabay.com/photo/2019/07/15/18/28/flower-4340127_1280.jpg',
          description: 'Heals wounds and soothes skin irritations.',
          cost: '$12',
        },
        {
          name: 'Yarrow',
          image:
            'https://cdn.pixabay.com/photo/2016/07/13/16/41/yarrow-1514498_1280.jpg',
          description: 'Used to staunch wounds and reduce inflammation.',
          cost: '$18',
        },
        {
          name: 'Ginger',
          image:
            'https://cdn.pixabay.com/photo/2018/05/13/16/24/ginger-3397070_1280.jpg',
          description: 'Aids digestion and reduces nausea.',
          cost: '$10',
        },
        {
          name: 'Thyme',
          image:
            'https://cdn.pixabay.com/photo/2014/06/16/23/03/thyme-370352_1280.jpg',
          description: 'Has antiseptic and antibacterial properties.',
          cost: '$11',
        },
      ],
    },
    {
      category: 'Low Maintenance Plants',
      plants: [
        {
          name: 'ZZ Plant',
          image:
            'https://images.unsplash.com/photo-1632207691143-643e2a9a9361?q=80&w=464&auto=format&fit=crop',
          description: 'Thrives in low light and requires minimal watering.',
          cost: '$25',
        },
        {
          name: 'Pothos',
          image:
            'https://cdn.pixabay.com/photo/2018/11/15/10/32/plants-3816945_1280.jpg',
          description: 'Hardy and easy to grow, great for beginners.',
          cost: '$10',
        },
        {
          name: 'Succulents',
          image:
            'https://cdn.pixabay.com/photo/2016/11/21/16/05/cacti-1846147_1280.jpg',
          description: 'Drought-tolerant plants with unique, sculptural shapes.',
          cost: '$18',
        },
        {
          name: 'Aspidistra',
          image:
            'https://cdn.pixabay.com/photo/2017/11/26/13/45/yucca-2978069_1280.jpg',
          description: 'Tolerates neglect and low light conditions.',
          cost: '$22',
        },
        {
          name: 'Cast Iron Plant',
          image:
            'https://cdn.pixabay.com/photo/2017/02/16/18/04/cast-iron-plant-2072008_1280.jpg',
          description: 'Virtually indestructible and tolerates a wide range of conditions.',
          cost: '$20',
        },
        {
          name: 'Philodendron',
          image:
            'https://cdn.pixabay.com/photo/2020/06/30/10/23/plant-5357164_1280.jpg',
          description: 'Adaptable and forgiving, perfect for busy lifestyles.',
          cost: '$15',
        },
      ],
    },
  ];

  const handleHomeClick = (e) => {
    e.preventDefault();
    if (onHomeClick) onHomeClick();
  };

  const handleCartClick = (e) => {
    e.preventDefault();
    setShowCart(true); // Show the cart page
  };

  const handlePlantsClick = (e) => {
    e.preventDefault();
    setShowCart(false); // Show the plant catalog
  };

  const handleContinueShopping = (e) => {
    if (e) e.preventDefault();
    setShowCart(false);
  };

  // Task 1.5: handleAddToCart dispatches the selected plant to the addItem reducer
  // and marks the product as added in local state.
  const handleAddToCart = (plant) => {
    dispatch(addItem(plant));
    setAddedToCart((prevState) => ({
      ...prevState,
      [plant.name]: true,
    }));
  };

  const styleObj = {
    backgroundColor: '#4CAF50',
    color: '#fff',
    padding: '15px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    fontSize: '20px',
  };
  const styleObjUl = {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    width: '1100px',
  };
  const styleA = {
    color: 'white',
    fontSize: '30px',
    textDecoration: 'none',
  };

  return (
    <div>
      {/* Navbar visible on both the product listing and cart pages */}
      <div className="navbar" style={styleObj}>
        <div className="tag">
          <div className="luxury">
            <img
              src="https://cdn.pixabay.com/photo/2020/08/05/13/12/eco-5465432_1280.png"
              alt="Paradise Nursery logo"
            />
            <a href="#" onClick={handleHomeClick}>
              <div>
                <h3 style={{ color: 'white' }}>Paradise Nursery</h3>
                <i style={{ color: 'white' }}>Where Green Meets Serenity</i>
              </div>
            </a>
          </div>
        </div>
        <div style={styleObjUl}>
          <div>
            <a href="#" onClick={handlePlantsClick} style={styleA}>
              Plants
            </a>
          </div>
          <div>
            <a href="#" onClick={handleCartClick} style={styleA}>
              {/* Cart icon with dynamic total-item count */}
              <span className="cart-icon-wrapper">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="68"
                  height="68"
                  viewBox="0 0 256 256"
                  fill="none"
                >
                  <rect width="156" height="156" fill="none" />
                  <circle cx="80" cy="216" r="12" fill="white" />
                  <circle cx="184" cy="216" r="12" fill="white" />
                  <path
                    d="M42.3,72H221.7l-26.4,92.4A15.9,15.9,0,0,1,179.9,176H84.1a15.9,15.9,0,0,1-15.4-11.6L32.5,37.8A8,8,0,0,0,24.8,32H8"
                    fill="none"
                    stroke="white"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                  />
                </svg>
                <span className="cart_quantity_count">{totalQuantity}</span>
              </span>
            </a>
          </div>
        </div>
      </div>

      {!showCart ? (
        <div className="product-grid">
          {plantsArray.map((category, index) => (
            <div key={index}>
              <h1>
                <div>{category.category}</div>
              </h1>
              <div className="product-list">
                {category.plants.map((plant, plantIndex) => (
                  <div className="product-card" key={plantIndex}>
                    <div className="product-title">{plant.name}</div>
                    <img
                      className="product-image"
                      src={plant.image}
                      alt={plant.name}
                    />
                    <div className="product-price">{plant.cost}</div>
                    <div className="product-description">{plant.description}</div>
                    <button
                      className={`product-button ${
                        addedToCart[plant.name] ? 'added-to-cart' : ''
                      }`}
                      onClick={() => handleAddToCart(plant)}
                      disabled={addedToCart[plant.name]}
                    >
                      {addedToCart[plant.name] ? 'Added to Cart' : 'Add to Cart'}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <CartItem onContinueShopping={handleContinueShopping} />
      )}
    </div>
  );
}

export default ProductList;
