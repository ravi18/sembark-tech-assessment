# E-Commerce Web Application

A responsive e-commerce web application built with React, TypeScript, and Vite that allows users to browse products, view detailed information, and manage a shopping cart.

## Features

### 🛒 Core Features
- **Product Listing**: Grid view of products with name, price, and thumbnail
- **Product Details**: Dynamic routing to individual product pages
- **Shopping Cart**: Add/remove items with persistent state
- **Filtering & Sorting**: Multi-category filtering with URL persistence
- **Responsive Design**: Mobile-friendly interface

### 🎯 Technical Features
- TypeScript for type safety
- React Context API for state management
- React Router for navigation
- API integration with Fake Store API
- Session persistence using localStorage
- Accessible HTML structure
- Smooth animations for UX

## Tech Stack

- **Frontend**: React 18, TypeScript, Vite
- **Routing**: React Router DOM
- **Testing**: Cypress (E2E testing)
- **Styling**: Inline CSS with responsive design
- **State Management**: React Context API
- **API**: Fake Store API (https://fakestoreapi.com/)

## Prerequisites

- Node.js (version 18 or higher)
- npm or yarn package manager
- Git

## Installation & Setup

### 1. Clone the Repository
```bash
git clone <your-repository-url>
cd ecommerce-app
```

### 2. Install Dependencies
```bash
npm install
# or
yarn install
```

### 3. Run the Development Server
```bash
npm run dev
# or
yarn dev
```

The application will be available at `http://localhost:5173`

### 4. Build for Production
```bash
npm run build
# or
yarn build
```

### 5. Preview Production Build
```bash
npm run preview
# or
yarn preview
```

## Running Tests

### E2E Tests with Cypress
```bash
# Open Cypress Test Runner
npm run cypress:open

# Run Cypress tests in headless mode
npm run cypress:run

# Run component tests
npm run test:component
```

## Project Structure

```
src/
├── components/           # Reusable UI components
│   ├── ProductCard/
│   ├── CartItem/
│   ├── Footer/
│   └── Navigation/
├── context/             # React Context providers
│   └── CartContext.tsx
├── pages/              # Page components
│   ├── HomePage.tsx
│   ├── ProductDetailPage.tsx
│   └── CartPage.tsx
├── hooks/              # Custom React hooks
│   └── useProducts.ts
├── types/              # TypeScript type definitions
│   └── index.ts
├── utils/              # Utility functions
│   └── helpers.ts
├── App.tsx            # Main app component
└── main.tsx          # App entry point
```

## API Integration

The application uses the [Fake Store API](https://fakestoreapi.com/) with the following endpoints:

- **All Products**: `GET /products`
- **Product by ID**: `GET /products/{id}`
- **Categories**: `GET /products/categories`
- **Products by Category**: `GET /products/category/{category}`
- **Products with Sorting**: `GET /products?sort={asc|desc}`

## Key Features Implementation

### 1. Persistent Filters & Sorting
- Filter and sort states are stored in URL query parameters
- Users can share links with filters applied
- Back/forward navigation preserves filter state

### 2. Cart Persistence
- Cart state is automatically saved to `localStorage`
- Cart persists between browser sessions
- Total value and item count displayed in footer

### 3. Accessibility
- Semantic HTML elements
- ARIA labels where appropriate
- Keyboard navigation support
- Screen reader friendly

### 4. Responsive Design
- Mobile-first approach
- Flexible grid layouts
- Adaptive navigation
- Touch-friendly interfaces

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run cypress:open` - Open Cypress test runner
- `npm run cypress:run` - Run Cypress tests in headless mode
- `npm run lint` - Run ESLint
- `npm run type-check` - Run TypeScript type checking

## Testing

The project includes comprehensive testing:

### E2E Tests (Cypress)
- Home page navigation
- Product filtering
- Cart functionality
- Product detail viewing
- Responsive behavior

### Component Tests
- Individual component testing
- Context provider testing
- Custom hook testing

## Deployment

### Deploy to Vercel
```bash
npm install -g vercel
vercel
```

### Deploy to Netlify
```bash
npm run build
# Drag and drop the dist folder to Netlify
```

## Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## Performance Features

- Code splitting with React.lazy()
- Image lazy loading
- Debounced search/filter inputs
- Memoized components with React.memo()
- Efficient re-renders with useMemo/useCallback

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## Troubleshooting

### Common Issues

1. **API not responding**
   - Check network connection
   - Verify Fake Store API status
   - Check CORS configuration

2. **Build errors**
   ```bash
   rm -rf node_modules package-lock.json
   npm install
   ```

3. **TypeScript errors**
   ```bash
   npm run type-check
   ```

### Getting Help

- Check the browser console for errors
- Review the network tab for API requests
- Verify localStorage is enabled in browser settings

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Acknowledgments

- [Fake Store API](https://fakestoreapi.com/) for providing product data
- React and Vite teams for amazing tools
- Cypress for testing framework

## Contact

For questions or support, please open an issue in the GitHub repository.

---

**Note**: This is a demo application for educational purposes. The product data is sourced from Fake Store API and is not real.
