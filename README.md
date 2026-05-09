# Hotel ERP Frontend

Premium SaaS dashboard for the Hotel Management System.

## Tech Stack
- **React**: UI Library
- **Vite**: Build tool
- **Tailwind CSS**: Styling
- **Lucide React**: Icons
- **Recharts**: Data visualization
- **Axios**: API requests
- **Framer Motion**: Animations

## Folder Structure
```
src/
├── assets/     # Images and global styles
├── components/ # Reusable UI components
├── contexts/   # React Context providers
├── hooks/      # Custom React hooks
├── layouts/    # Page layout wrappers
├── pages/      # View components
├── services/   # API service layer
└── utils/      # Helper functions
```

## Setup Instructions
1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file based on `.env.example`
4. Start the development server:
   ```bash
   npm run dev
   ```

## Deployment (Vercel)
1. Create a new project on Vercel.
2. Connect this GitHub repository.
3. Add environment variable `VITE_API_URL` pointing to your deployed backend (e.g., `https://hotel-erp-backend.onrender.com/api`).
4. Vercel will automatically detect Vite and deploy.

## Features
- Real-time Dashboard with Charts
- Interactive Table Management
- POS Ordering System
- Inventory Tracking
- Kitchen Management
- Billing & Reports
- Staff Management
- Responsive Design
