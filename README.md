# Porompora - A Family Tree Application

Porompora (meaning "generation" in Bengali) is a web application designed to preserve family heritage by creating and maintaining interactive family trees. The application allows users to connect with family members, establish relationships, and visualize connections across generations.

## Features

- User registration and profile management
- Relationship request and confirmation system
- Automatic relationship propagation (e.g., establishing grandparent relationships)
- Interactive family tree visualization
- Search for family members by name, location, or shared surnames
- Real-time notifications for relationship requests and updates
- Privacy controls for profile information

## Tech Stack

### Frontend

- React 18 with Vite for fast development
- Material-UI for component design
- React Router for navigation
- Redux Toolkit for state management
- D3.js for tree visualization
- Socket.io client for real-time features

### Backend

- Node.js with Express framework
- MongoDB with Mongoose ODM
- JWT authentication for secure access
- Socket.io for real-time updates
- RESTful API design

## Project Structure

```
porompora/
├── frontend/                      # React frontend application
│   ├── public/                    # Static files
│   │   ├── index.html
│   │   ├── favicon.ico
│   │   └── assets/                # Images and other assets
│   │       └── default-avatar.png
│   ├── src/                       # React application source
│   │   ├── components/            # Reusable UI components
│   │   │   ├── common/            # Generic components
│   │   │   │   ├── Navbar.jsx
│   │   │   │   ├── Footer.jsx
│   │   │   │   ├── Loader.jsx
│   │   │   │   └── Alert.jsx
│   │   │   ├── auth/              # Authentication components
│   │   │   │   ├── Login.jsx
│   │   │   │   ├── Register.jsx
│   │   │   │   └── ResetPassword.jsx
│   │   │   ├── profile/           # User profile components
│   │   │   │   ├── ProfileView.jsx
│   │   │   │   ├── ProfileEdit.jsx
│   │   │   │   └── ProfilePhoto.jsx
│   │   │   ├── relationships/      # Relationship management
│   │   │   │   ├── RequestForm.jsx
│   │   │   │   ├── RequestList.jsx
│   │   │   │   └── RequestItem.jsx
│   │   │   └── tree/              # Family tree visualization
│   │   │       ├── TreeView.jsx
│   │   │       ├── TreeNode.jsx
│   │   │       └── TreeControls.jsx
│   │   ├── pages/                 # Application pages
│   │   │   ├── HomePage.jsx
│   │   │   ├── LoginPage.jsx
│   │   │   ├── RegisterPage.jsx
│   │   │   ├── ProfilePage.jsx
│   │   │   ├── FamilyTreePage.jsx
│   │   │   ├── RelationshipsPage.jsx
│   │   │   ├── MemoriesPage.jsx
│   │   │   └── NotFoundPage.jsx
│   │   ├── context/               # React context providers
│   │   │   ├── AuthContext.jsx
│   │   │   └── NotificationContext.jsx
│   │   ├── services/              # API service calls
│   │   │   ├── api.js             # Base API config
│   │   │   ├── authService.js
│   │   │   ├── userService.js
│   │   │   ├── relationshipService.js
│   │   │   └── treeService.js
│   │   ├── utils/                 # Utility functions
│   │   │   ├── validation.js
│   │   │   ├── formatters.js
│   │   │   └── treeHelpers.js
│   │   ├── hooks/                 # Custom React hooks
│   │   │   ├── useAuth.js
│   │   │   └── useRelationships.js
│   │   ├── App.jsx                # Main application component
│   │   ├── index.jsx              # React entry point
│   │   └── routes.jsx             # Application routing
│   ├── package.json               # Frontend dependencies
│   └── README.md                  # Frontend documentation
│
├── backend/                       # Express API server
│   ├── src/                       # Source files
│   │   ├── config/                # Configuration files
│   │   │   ├── database.js        # Database connection
│   │   │   ├── passport.js        # Authentication config
│   │   │   └── socket.js          # Socket.io setup
│   │   ├── controllers/           # Route controllers
│   │   │   ├── userController.js
│   │   │   ├── authController.js
│   │   │   ├── relationshipController.js
│   │   │   ├── profileController.js
│   │   │   └── treeController.js
│   │   ├── middlewares/           # Express middlewares
│   │   │   ├── auth.js            # JWT authentication
│   │   │   ├── error.js           # Error handling
│   │   │   └── validation.js      # Request validation
│   │   ├── models/                # Mongoose models
│   │   │   ├── User.js
│   │   │   ├── Relationship.js
│   │   │   ├── Profile.js
│   │   │   └── Memory.js
│   │   ├── routes/                # API routes
│   │   │   ├── authRoutes.js
│   │   │   ├── userRoutes.js
│   │   │   ├── relationshipRoutes.js
│   │   │   ├── profileRoutes.js
│   │   │   └── treeRoutes.js
│   │   ├── services/              # Business logic
│   │   │   ├── authService.js
│   │   │   ├── relationshipService.js
│   │   │   └── treeService.js
│   │   ├── utils/                 # Utility functions
│   │   │   ├── errors.js
│   │   │   ├── validation.js
│   │   │   └── treeCalculations.js
│   │   └── index.js               # Server entry point
│   ├── .env.example               # Environment variables template
│   ├── package.json               # Backend dependencies
│   └── README.md                  # Backend documentation
│
├── docs/                          # Project documentation
│   ├── api-docs.md                # API documentation
│   ├── data-model.md              # Database schema
│   └── relationship-rules.md      # Relationship logic
│
└── README.md                      # Project overview
```

## Getting Started

### Prerequisites

- Node.js (v16+)
- MongoDB (local installation or MongoDB Atlas account)
- npm or yarn package manager

### Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/yourusername/porompora.git
   cd porompora
   ```

2. Set up the backend:

   ```bash
   cd backend
   npm install
   ```

3. Create a `.env` file in the backend directory with the following variables:

   ```
   NODE_ENV=development
   PORT=5000
   MONGO_URI=mongodb://localhost:27017/porompora
   JWT_SECRET=your_jwt_secret_key
   JWT_EXPIRE=30d
   FRONTEND_URL=http://localhost:5173
   ```

4. Set up the frontend:

   ```bash
   cd ../frontend
   npm install
   ```

5. Create a `.env` file in the frontend directory:
   ```
   VITE_API_URL=http://localhost:5000/api
   ```

### Running the Application

#### Development Mode

1. Start the backend server:

   ```bash
   cd backend
   npm run dev
   ```

2. In a new terminal, start the frontend development server:

   ```bash
   cd frontend
   npm run dev
   ```

3. Open your browser and navigate to `http://localhost:5173`

#### Production Mode

1. Build the frontend:

   ```bash
   cd frontend
   npm run build
   ```

2. Start the backend server which will serve the frontend build:
   ```bash
   cd backend
   npm start
   ```

### Quick Start Scripts

You can also use the provided scripts in the root directory:

- Start the frontend development server:
  ```bash
  ./start-frontend.sh
  ```

## API Documentation

The API provides the following main endpoints:

- **Authentication**

  - `POST /api/auth/register` - Register a new user
  - `POST /api/auth/login` - Login with existing credentials
  - `GET /api/auth/me` - Get current user

- **User Profiles**

  - `GET /api/profiles/me` - Get current user's profile
  - `PUT /api/profiles/me` - Update current user's profile

- **Relationships**

  - `POST /api/relationships` - Create a relationship request
  - `GET /api/relationships` - Get all relationships for current user
  - `GET /api/relationships/pending` - Get pending requests
  - `PATCH /api/relationships/:id/status` - Update relationship status

- **Family Tree**

  - `GET /api/tree/me` - Get family tree for current user
  - `GET /api/tree/user/:id` - Get family tree for a specific user

- **Search**
  - `GET /api/search/users` - Search users by name or email
  - `GET /api/search/potential-family` - Find potential family members
- npm or yarn
- MongoDB

### Installation

1. Clone the repository
2. Install backend dependencies:

   ```
   cd backend
   npm install
   ```

3. Install frontend dependencies:

   ```
   cd frontend
   npm install
   ```

4. Configure environment variables (copy .env.example to .env in both directories)

5. Start the development servers:

   ```
   # In backend directory
   npm run dev

   # In frontend directory
   npm start
   ```

## License

[MIT](LICENSE)

## User Model

```javascript
{
  _id: ObjectId,
  email: String,
  password: String (hashed),
  firstName: String,
  lastName: String,
  dateOfBirth: Date,
  gender: String,
  isActive: Boolean,
  lastLogin: Date,
  createdAt: Date,
  updatedAt: Date
}
```

## Profile Model

```javascript
{
  _id: ObjectId,
  userId: ObjectId (ref: User),
  bio: String,
  birthPlace: String,
  currentResidence: String,
  profilePhoto: String (URL),
  coverPhoto: String (URL),
  contactInfo: {
    phone: String,
    email: String,
    socialMedia: [{
      platform: String,
      url: String
    }]
  },
  lifeEvents: [{
    eventType: String,
    date: Date,
    description: String,
    location: String,
    photos: [String]
  }],
  createdAt: Date,
  updatedAt: Date
}
```

## Relationship Model

```javascript
{
  _id: ObjectId,
  requester: ObjectId (ref: User),
  recipient: ObjectId (ref: User),
  relationshipType: String, // e.g., "parent", "child", "spouse", "sibling"
  status: String, // "pending", "accepted", "rejected"
  startDate: Date, // For marriages, etc.
  endDate: Date,  // For divorces, etc.
  isActive: Boolean,
  createdAt: Date,
  updatedAt: Date
}
```

## Memory Model

```javascript
{
  _id: ObjectId,
  creatorId: ObjectId (ref: User),
  title: String,
  description: String,
  date: Date,
  location: String,
  mediaType: String, // "photo", "document", "audio", "video"
  mediaUrl: String,
  tags: [String],
  peopleInvolved: [ObjectId] (ref: User),
  visibility: String, // "public", "family", "private"
  createdAt: Date,
  updatedAt: Date
}
```

I apologize for the confusion. You're right - I was creating files on your file system rather than in the current VS Code workspace. Let me take a step back and approach this differently.

Let's create a new workspace directly within VS Code, which will be more visible to you:

Let me check what's currently in the workspace:

Read Porompora-A_Faamily_Tree

Let me check what's currently available in the workspace:

I see the issue. Let's start by setting up the project structure properly inside a new workspace that you can see. I'll create a new workspace with the key project files:

It seems there might be an issue with creating a new workspace at the current location. Let's try a more direct approach by creating essential files in the current workspace:

Created Porompora-A_Family_Tree

Now let's try to create the workspace structure:

mkdir -p ~/Desktop/Projects/Porompora-A_Family_Tree/{frontend,backend,docs} && echo "Project structure created at ~/Desktop/Projects/Porompora-A_Family_Tree"
Checked background terminal output

Let me try a simpler approach - I'll generate a project structure outline for you that you can implement. This will be a comprehensive plan for your Porompora family tree application:

Project Structure Plan for Porompora - A Family Tree Application

porompora/├── frontend/                      # React frontend application│   ├── public/                    # Static files│   │   ├── index.html│   │   ├── favicon.ico│   │   └── assets/                # Images and other assets│   │       └── default-avatar.png│   ├── src/                       # React application source│   │   ├── components/            # Reusable UI components│   │   │   ├── common/            # Generic components│   │   │   │   ├── Navbar.jsx│   │   │   │   ├── Footer.jsx│   │   │   │   ├── Loader.jsx│   │   │   │   └── Alert.jsx│   │   │   ├── auth/              # Authentication components│   │   │   │   ├── Login.jsx│   │   │   │   ├── Register.jsx│   │   │   │   └── ResetPassword.jsx│   │   │   ├── profile/           # User profile components│   │   │   │   ├── ProfileView.jsx│   │   │   │   ├── ProfileEdit.jsx│   │   │   │   └── ProfilePhoto.jsx│   │   │   ├── relationships/      # Relationship management│   │   │   │   ├── RequestForm.jsx│   │   │   │   ├── RequestList.jsx│   │   │   │   └── RequestItem.jsx│   │   │   └── tree/              # Family tree visualization│   │   │       ├── TreeView.jsx│   │   │       ├── TreeNode.jsx│   │   │       └── TreeControls.jsx│   │   ├── pages/                 # Application pages│   │   │   ├── HomePage.jsx│   │   │   ├── LoginPage.jsx│   │   │   ├── RegisterPage.jsx│   │   │   ├── ProfilePage.jsx│   │   │   ├── FamilyTreePage.jsx│   │   │   ├── RelationshipsPage.jsx│   │   │   ├── MemoriesPage.jsx│   │   │   └── NotFoundPage.jsx│   │   ├── context/               # React context providers│   │   │   ├── AuthContext.jsx│   │   │   └── NotificationContext.jsx│   │   ├── services/              # API service calls│   │   │   ├── api.js             # Base API config│   │   │   ├── authService.js│   │   │   ├── userService.js│   │   │   ├── relationshipService.js│   │   │   └── treeService.js│   │   ├── utils/                 # Utility functions│   │   │   ├── validation.js│   │   │   ├── formatters.js│   │   │   └── treeHelpers.js│   │   ├── hooks/                 # Custom React hooks│   │   │   ├── useAuth.js│   │   │   └── useRelationships.js│   │   ├── App.jsx                # Main application component│   │   ├── index.jsx              # React entry point│   │   └── routes.jsx             # Application routing│   ├── package.json               # Frontend dependencies│   └── README.md                  # Frontend documentation│├── backend/                       # Express API server│   ├── src/                       # Source files│   │   ├── config/                # Configuration files│   │   │   ├── database.js        # Database connection│   │   │   ├── passport.js        # Authentication config│   │   │   └── socket.js          # Socket.io setup│   │   ├── controllers/           # Route controllers│   │   │   ├── userController.js│   │   │   ├── authController.js│   │   │   ├── relationshipController.js│   │   │   ├── profileController.js│   │   │   └── treeController.js│   │   ├── middlewares/           # Express middlewares│   │   │   ├── auth.js            # JWT authentication│   │   │   ├── error.js           # Error handling│   │   │   └── validation.js      # Request validation│   │   ├── models/                # Mongoose models│   │   │   ├── User.js│   │   │   ├── Relationship.js│   │   │   ├── Profile.js│   │   │   └── Memory.js│   │   ├── routes/                # API routes│   │   │   ├── authRoutes.js│   │   │   ├── userRoutes.js│   │   │   ├── relationshipRoutes.js│   │   │   ├── profileRoutes.js│   │   │   └── treeRoutes.js│   │   ├── services/              # Business logic│   │   │   ├── authService.js│   │   │   ├── relationshipService.js│   │   │   └── treeService.js│   │   ├── utils/                 # Utility functions│   │   │   ├── errors.js│   │   │   ├── validation.js│   │   │   └── treeCalculations.js│   │   └── index.js               # Server entry point│   ├── .env.example               # Environment variables template│   ├── package.json               # Backend dependencies│   └── README.md                  # Backend documentation│├── docs/                          # Project documentation│   ├── api-docs.md                # API documentation│   ├── data-model.md              # Database schema│   └── relationship-rules.md      # Relationship logic│└── README.md                      # Project overview
Key Data Models
User Model

{  _id: ObjectId,  email: String,  password: String (hashed),  firstName: String,  lastName: String,  dateOfBirth: Date,  gender: String,  isActive: Boolean,  lastLogin: Date,  createdAt: Date,  updatedAt: Date}
Profile Model

{  _id: ObjectId,  userId: ObjectId (ref: User),  bio: String,  birthPlace: String,  currentResidence: String,  profilePhoto: String (URL),  coverPhoto: String (URL),  contactInfo: {    phone: String,    email: String,    socialMedia: [{      platform: String,      url: String    }]  },  lifeEvents: [{    eventType: String,    date: Date,    description: String,    location: String,    photos: [String]  }],  createdAt: Date,  updatedAt: Date}
Relationship Model

{  _id: ObjectId,  requester: ObjectId (ref: User),  recipient: ObjectId (ref: User),  relationshipType: String, // e.g., "parent", "child", "spouse", "sibling"  status: String, // "pending", "accepted", "rejected"  startDate: Date, // For marriages, etc.  endDate: Date,  // For divorces, etc.  isActive: Boolean,  createdAt: Date,  updatedAt: Date}
Memory Model

{  _id: ObjectId,  creatorId: ObjectId (ref: User),  title: String,  description: String,  date: Date,  location: String,  mediaType: String, // "photo", "document", "audio", "video"  mediaUrl: String,  tags: [String],  peopleInvolved: [ObjectId] (ref: User),  visibility: String, // "public", "family", "private"  createdAt: Date,  updatedAt: Date}
API Endpoints
Authentication
POST /api/auth/register - Register a new user
POST /api/auth/login - Log in a user
POST /api/auth/forgot-password - Password reset request
POST /api/auth/reset-password - Reset password with token
Users
GET /api/users - Search users
GET /api/users/:id - Get a specific user
PUT /api/users/:id - Update user information
DELETE /api/users/:id - Delete a user account
Profiles
GET /api/profiles/:userId - Get a user's profile
PUT /api/profiles/:userId - Update a profile
POST /api/profiles/:userId/photos - Upload profile photos
POST /api/profiles/:userId/life-events - Add life event
Relationships
POST /api/relationships/request - Send a relationship request
PUT /api/relationships/:id/accept - Accept a relationship request
PUT /api/relationships/:id/reject - Reject a relationship request
GET /api/relationships/incoming - Get incoming requests
GET /api/relationships/outgoing - Get outgoing requests
GET /api/relationships/confirmed - Get confirmed relationships
Family Tree
GET /api/tree/:userId - Get family tree for a user
GET /api/tree/:userId/ancestors - Get ancestors
GET /api/tree/:userId/descendants - Get descendants
GET /api/tree/:userId/siblings - Get siblings
Memories
POST /api/memories - Create a memory
GET /api/memories - List memories (with filters)
GET /api/memories/:id - Get a specific memory
PUT /api/memories/:id - Update a memory
DELETE /api/memories/:id - Delete a memory
