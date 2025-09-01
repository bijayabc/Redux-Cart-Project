# 🛒 Redux Shopping Cart App

A modern e-commerce shopping cart application built with React, Redux Toolkit, and Firebase. Features real-time cart management, user authentication, and persistent data storage.

## ✨ Features

- **🛍️ Product Management**: Browse and add products to cart
- **🛒 Smart Cart System**: Add/remove items with quantity tracking
- **👤 User Authentication**: Login/logout functionality
- **💾 Persistent Storage**: Cart data saved to Firebase Realtime Database
- **🔔 Real-time Notifications**: User feedback for all cart operations
- **📱 Responsive Design**: Works on desktop and mobile devices
- **⚡ Redux State Management**: Centralized state with Redux Toolkit

## 🚀 Live Demo

[Add your deployed link here]

## 🛠️ Technologies Used

- **Frontend**: React.js
- **State Management**: Redux Toolkit
- **Styling**: CSS3
- **Backend**: Firebase Realtime Database
- **Build Tool**: Create React App

## 📦 Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/redux-cart-app.git
   cd redux-cart-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up Firebase**
   - Create a new Firebase project
   - Enable Realtime Database
   - Update the Firebase URL in `src/store/cart-slice.js`

4. **Start the development server**
   ```bash
   npm start
   ```

5. **Open your browser**
   Navigate to `http://localhost:3000`

## 🏗️ Project Structure

```
src/
├── components/          # React components
│   ├── Auth.js         # Authentication component
│   ├── Cart.js         # Cart icon and counter
│   ├── CartItem.js     # Individual cart item
│   ├── CartItems.js    # Cart items list
│   ├── Header.js       # Navigation header
│   ├── Layout.js       # Main layout wrapper
│   ├── Notification.js # Toast notifications
│   ├── Product.js      # Individual product
│   └── Products.js     # Products list
├── store/              # Redux store
│   ├── auth-slice.js   # Authentication state
│   ├── cart-slice.js   # Cart state and thunks
│   ├── ui-slice.js     # UI state (notifications)
│   └── index.js        # Store configuration
└── App.js              # Main application component
```

## 🔧 Key Features Explained

### Cart Management
- **Add Items**: Click the "+" button to add products to cart
- **Remove Items**: Click the "-" button to remove items
- **Quantity Tracking**: Each item tracks its own quantity
- **Total Count**: Shows total number of unique items in cart

### State Management
- **Redux Toolkit**: Modern Redux with simplified syntax
- **Slices**: Organized state management (auth, cart, ui)
- **Thunks**: Async operations for Firebase integration
- **Selectors**: Efficient state access with useSelector

### Data Persistence
- **Firebase Integration**: Real-time database for cart storage
- **Auto-save**: Cart automatically saves when items change
- **Data Retrieval**: Cart data loads on app startup
- **Error Handling**: Graceful handling of network issues

## 🎨 UI Components

### Authentication
- Clean login interface
- Session management
- Protected routes

### Shopping Interface
- Product grid layout
- Add to cart buttons
- Real-time cart counter

### Cart Modal
- Expandable cart view
- Item quantity controls
- Total price calculation

### Notifications
- Success/warning/error messages
- Auto-dismissing toasts
- User-friendly feedback

## 🔄 State Flow

1. **User Action** → Component dispatches action
2. **Redux Reducer** → Updates state
3. **useEffect Hook** → Detects state change
4. **Thunk Action** → Saves to Firebase
5. **Notification** → Shows user feedback

## 🚀 Deployment

### Build for Production
```bash
npm run build
```

### Deploy to Netlify/Vercel
1. Connect your GitHub repository
2. Set build command: `npm run build`
3. Set publish directory: `build`
4. Deploy!

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Redux Toolkit for simplified state management
- Firebase for backend services
- React community for excellent documentation

## 📞 Contact

- **GitHub**: [@yourusername](https://github.com/yourusername)
- **Email**: your.email@example.com

---

⭐ **Star this repository if you found it helpful!**
