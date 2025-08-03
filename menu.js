// Menu page JavaScript

// Menu items data
const menuItems = [
    {
        id: '1',
        name: 'Margherita Pizza',
        price: 12.99,
        category: 'pizza',
        description: 'Classic pizza with tomato sauce, mozzarella, and basil',
        image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1014&q=80'
    },
    {
        id: '2',
        name: 'Pepperoni Pizza',
        price: 14.99,
        category: 'pizza',
        description: 'Pizza topped with pepperoni slices and cheese',
        image: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1480&q=80'
    },
    {
        id: '3',
        name: 'Vegetarian Pizza',
        price: 13.99,
        category: 'pizza',
        description: 'Pizza loaded with bell peppers, mushrooms, onions, and olives',
        image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80'
    },
    {
        id: '4',
        name: 'Classic Burger',
        price: 9.99,
        category: 'burger',
        description: 'Beef patty with lettuce, tomato, onion, and special sauce',
        image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1299&q=80'
    },
    {
        id: '5',
        name: 'Cheese Burger',
        price: 10.99,
        category: 'burger',
        description: 'Classic burger with extra cheese',
        image: 'https://images.unsplash.com/photo-1572802419224-296b0aeee0d9?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1115&q=80'
    },
    {
        id: '6',
        name: 'Bacon Burger',
        price: 12.99,
        category: 'burger',
        description: 'Burger with crispy bacon and cheese',
        image: 'https://images.unsplash.com/photo-1553979459-d2229ba7433b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1368&q=80'
    },
    {
        id: '7',
        name: 'Spaghetti Carbonara',
        price: 14.99,
        category: 'pasta',
        description: 'Spaghetti with creamy sauce, bacon, and parmesan',
        image: 'https://images.unsplash.com/photo-1563379926898-05f4575a45d8?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80'
    },
    {
        id: '8',
        name: 'Fettuccine Alfredo',
        price: 13.99,
        category: 'pasta',
        description: 'Fettuccine pasta with creamy alfredo sauce',
        image: 'https://images.unsplash.com/photo-1645112411341-6c4fd023882c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80'
    },
    {
        id: '9',
        name: 'Lasagna',
        price: 15.99,
        category: 'pasta',
        description: 'Layers of pasta, meat sauce, and cheese',
        image: 'https://images.unsplash.com/photo-1619895092538-128341789043?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80'
    },
    {
        id: '10',
        name: 'California Roll',
        price: 8.99,
        category: 'sushi',
        description: 'Crab, avocado, and cucumber roll',
        image: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80'
    },
    {
        id: '11',
        name: 'Salmon Nigiri',
        price: 9.99,
        category: 'sushi',
        description: 'Fresh salmon over pressed rice',
        image: 'https://images.unsplash.com/photo-1617196034183-421b4917c92d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80'
    },
    {
        id: '12',
        name: 'Sushi Platter',
        price: 18.99,
        category: 's