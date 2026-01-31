# 🚀 StartupDeals - Startup Benefits Platform

A comprehensive full-stack platform for startup founders to discover and claim exclusive deals and benefits from top SaaS companies. Built with Next.js 16, TypeScript, Node.js, Express, and MongoDB.

![StartupDeals Platform](https://img.shields.io/badge/Next.js-16.1.6-black?style=for-the-badge&logo=next.js)
![Node.js](https://img.shields.io/badge/Node.js-Express-green?style=for-the-badge&logo=node.js)
![MongoDB](https://img.shields.io/badge/MongoDB-Database-green?style=for-the-badge&logo=mongodb)
![TypeScript](https://img.shields.io/badge/TypeScript-Language-blue?style=for-the-badge&logo=typescript)

## 🌟 Live Demo

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5000

## ✨ What's Included

### 🎯 **13+ Premium Startup Deals**
1. **HubSpot Startup Program** - 90% Off Marketing Platform
2. **Notion Pro** - 6 Months Free (Productivity)
3. **Figma Professional** - 50% Off First Year (Design)
4. **AWS Activate Credits** - $5,000 Free (Hosting)
5. **GitHub Enterprise** - 90% Off First Year (Software)
6. **Slack Pro** - 6 Months Free (Productivity)
7. **Airtable Pro** - 12 Months Free (Productivity)
8. **Webflow Professional** - 6 Months Free (Design)
9. **Intercom** - $1000 Credit (Software)
10. **DigitalOcean** - $1000 Hosting Credits (Hosting)
11. **Stripe Atlas** - Free Company Formation (Legal)
12. **Mailchimp Standard** - 12 Months Free (Marketing)
13. **Canva Pro** - 45% Off Annual Plan (Design)

## 🚀 Features

### Core Functionality
- **User Authentication & Authorization**: JWT-based secure authentication system
- **Deal Management**: Browse, search, filter, and claim exclusive startup deals
- **User Dashboard**: Track claimed deals, savings, and account information
- **Responsive Design**: Mobile-first design with smooth animations
- **Real-time Updates**: Dynamic deal availability and claim tracking

### Key Pages
- **Landing Page**: Premium SaaS-style layout with animated hero section and call-to-action
- **Deals Listing**: Filterable and searchable deals with category-based organization
- **Deal Details**: Comprehensive deal information with claiming functionality
- **User Dashboard**: Personal profile and claimed deals management
- **Authentication**: Login and registration with form validation

### Technical Features
- **Modern UI/UX**: High-quality animations using Framer Motion
- **Type Safety**: Full TypeScript implementation
- **API Design**: RESTful API with proper error handling and validation
- **Database**: MongoDB with Mongoose ODM
- **Security**: Protected routes, input validation, and secure authentication

## 🛠 Tech Stack

### Frontend
- **Next.js 14** (App Router)
- **TypeScript**
- **Tailwind CSS** for styling
- **Framer Motion** for animations
- **React Hook Form** for form handling
- **Axios** for API calls
- **React Hot Toast** for notifications

### Backend
- **Node.js**
- **Express.js**
- **MongoDB** with Mongoose
- **JWT** for authentication
- **bcryptjs** for password hashing
- **Express Validator** for input validation

## 📋 Prerequisites

- Node.js (v18 or higher)
- MongoDB (local installation or MongoDB Atlas)
- npm or yarn package manager

## 🚀 Installation & Setup

### 1. Clone the Repository
```bash
git clone <repository-url>
cd startup-benefits-platform
```

### 2. Install All Dependencies
```bash
# Install root dependencies (for running both servers)
npm install

# Install backend dependencies
npm run backend:install

# Install frontend dependencies
npm run frontend:install
```

### 3. Environment Configuration

#### Backend Environment (.env in backend folder)
```env
NODE_ENV=development
PORT=5000
MONGODB_URI=mongodb://localhost:27017/startup-benefits
JWT_SECRET=your_jwt_secret_key_here_change_in_production
```

#### Frontend Environment (.env.local in frontend folder)
```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

### 4. Database Setup
Start MongoDB service and seed the database with sample deals:
```bash
npm run seed
```

### 5. Run the Application

#### Development Mode (Both servers)
```bash
npm run dev
```

#### Run Backend Only
```bash
npm run backend:dev
```

#### Run Frontend Only
```bash
npm run frontend:dev
```

#### Production Mode
```bash
# Build frontend
npm run build

# Start backend
npm run backend:start

# Start frontend
npm run frontend:start
```

The application will be available at:
- Frontend: http://localhost:3000
- Backend API: http://localhost:5000

## 🏗 Project Structure

```
startup-benefits-platform/
├── frontend/                   # Next.js frontend application
│   ├── src/
│   │   ├── app/               # App router pages
│   │   ├── components/        # Reusable components
│   │   ├── contexts/          # React contexts
│   │   └── lib/              # Utilities and API services
│   ├── public/               # Static assets
│   ├── .env.local           # Frontend environment variables
│   └── package.json         # Frontend dependencies
├── backend/                   # Node.js/Express backend
│   ├── models/               # MongoDB models
│   ├── routes/               # Express API routes
│   ├── middleware/           # Custom middleware
│   ├── scripts/              # Database seeding scripts
│   ├── .env                 # Backend environment variables
│   ├── server.js            # Express server entry point
│   └── package.json         # Backend dependencies
├── package.json             # Root package.json for scripts
└── README.md               # Project documentation
```

## 🔐 Authentication Flow

1. **User Registration**: Users sign up with email, password, and user type
2. **User Login**: JWT token generated and stored in cookies
3. **Protected Routes**: Middleware validates JWT tokens
4. **Deal Claiming**: Authenticated users can claim eligible deals
5. **Dashboard Access**: Users view profile and claimed deals

## 📊 API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `GET /api/auth/me` - Get current user

### Deals
- `GET /api/deals` - Get all deals (with filters)
- `GET /api/deals/:id` - Get single deal
- `POST /api/deals/:id/claim` - Claim a deal
- `POST /api/deals` - Create deal (admin)

### Users
- `GET /api/users/profile` - Get user profile
- `PUT /api/users/profile` - Update user profile
- `GET /api/users/claimed-deals` - Get user's claimed deals

## 🎨 UI/UX Features

### Required Animations
- ✅ Page transitions with Framer Motion
- ✅ Micro-interactions (hover states, button feedback)
- ✅ Loading states and skeleton screens
- ✅ Smooth layout transitions

### Design Elements
- ✅ Premium SaaS-style landing page
- ✅ Responsive grid layouts
- ✅ Interactive cards with hover effects
- ✅ Modern color scheme and typography
- ✅ Accessibility-compliant design

## 🔧 Core Application Flow

1. **User Registration/Login**: New users create accounts or existing users sign in
2. **Browse Deals**: Users explore available deals with filtering and search
3. **Deal Verification**: Some deals require user verification based on eligibility
4. **Claim Process**: Users claim eligible deals and receive instructions
5. **Dashboard Tracking**: Users monitor claimed deals and savings in their dashboard

## 🚀 Deployment

### Backend Deployment
The backend is ready for deployment on platforms like Heroku, Railway, or DigitalOcean:

1. Set production environment variables
2. Configure MongoDB Atlas for production database
3. Deploy using your preferred platform

### Frontend Deployment
The Next.js frontend can be deployed on Vercel, Netlify, or similar platforms:

1. Build the application: `npm run build`
2. Deploy the `client` directory
3. Configure environment variables for production API URL

## 🧪 Testing

Run the application locally and test:
- User registration and login
- Deal browsing and filtering
- Deal claiming functionality
- Dashboard features
- Responsive design on different devices

## 📈 Performance Considerations

- **Database Indexing**: Indexes on frequently queried fields
- **API Pagination**: Deals are paginated for better performance
- **Image Optimization**: Next.js automatic image optimization
- **Code Splitting**: Automatic code splitting with Next.js
- **Caching**: Browser caching for static assets

## 🔒 Security Features

- **JWT Authentication**: Secure token-based authentication
- **Password Hashing**: bcryptjs for secure password storage
- **Input Validation**: Server-side validation for all inputs
- **CORS Configuration**: Proper cross-origin resource sharing setup
- **Environment Variables**: Sensitive data stored in environment variables

## 🐛 Known Limitations

1. **Email Verification**: Not implemented (would require email service integration)
2. **Payment Processing**: No actual payment processing (deals are claim-based)
3. **Admin Panel**: No admin interface for deal management
4. **Real-time Notifications**: No WebSocket implementation for real-time updates
5. **File Uploads**: No file upload functionality for user avatars or deal images

## 🚀 Future Improvements

1. **Email Integration**: SendGrid or similar for email verification and notifications
2. **Admin Dashboard**: Complete admin interface for deal and user management
3. **Advanced Analytics**: Deal performance and user engagement metrics
4. **Social Features**: User reviews and ratings for deals
5. **Mobile App**: React Native mobile application
6. **Advanced Search**: Elasticsearch integration for better search capabilities
7. **Notification System**: Real-time notifications for new deals and updates

## 📝 License

This project is licensed under the MIT License.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📞 Support

For questions or support, please contact the development team or create an issue in the repository.

---

**Note**: This is a demonstration project built for educational purposes. In a production environment, additional security measures, testing, and monitoring would be required.