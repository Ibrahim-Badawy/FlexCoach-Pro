# FlexCoach Pro - Fitness Client Management System

**Phase 2: Enhanced with Full CRUD & API Integration**

A professional, responsive web application for fitness instructors, personal trainers, and small gym owners to manage their client information, track fitness goals, and get personalized workout recommendations.

## 🌟 Project Overview

**FlexCoach Pro** is a modern, feature-rich Client Relationship Management (CRM) system designed specifically for fitness professionals. The application now includes full CRUD operations, localStorage persistence, comprehensive form validation, and integration with the Wger Exercise API.

## 🚀 Features

### ✅ Phase 2 Features (NEW)

#### 1. **Complete CRUD Operations**
- ✅ **Create**: Add new clients with comprehensive validation
- ✅ **Read**: View client list and detailed client information
- ✅ **Update**: Edit client details with prepopulated forms
- ✅ **Delete**: Remove clients with confirmation dialog

#### 2. **LocalStorage Integration**
- ✅ Persistent data storage across browser sessions
- ✅ Automatic save on all CRUD operations
- ✅ Data restoration on page reload

#### 3. **Enhanced Form Validation**
- ✅ **Name**: Min 2 characters, letters only
- ✅ **Email**: Proper email format validation (regex)
- ✅ **Phone**: Min 10 digits, accepts various formats
- ✅ **Age**: Must be greater than 0, max 120
- ✅ **Date**: Cannot be in the future
- ✅ **Duplicate Check**: Prevents duplicate emails
- ✅ Real-time validation with error messages
- ✅ Visual error indicators (red borders)

#### 4. **Client Detail View (Page 3)**
- ✅ Comprehensive client profile display
- ✅ Avatar with initials
- ✅ All client information organized in cards
- ✅ Membership duration calculator
- ✅ Training history section

#### 5. **Wger API Integration**
- ✅ Fetches 5 random exercises for each client
- ✅ Displays exercise name and description
- ✅ Professional loading states
- ✅ Error handling for API failures
- ✅ API Endpoint: `https://wger.de/api/v2/exercise/`

#### 6. **User Experience Enhancements**
- ✅ Toast notifications for all actions
- ✅ Confirmation modals for destructive actions
- ✅ Edit modal with prepopulated data
- ✅ Search functionality (name, email, phone)
- ✅ Empty state when no clients exist
- ✅ Responsive design for all screen sizes

### 📋 Core Pages

1. **Home Page** (`index.html`)
   - Professional landing page
   - Quick navigation to all features
   - Feature highlights

2. **Add Client Page** (`pages/new-client.html`)
   - Comprehensive registration form
   - Real-time validation
   - Training history textarea (NEW)
   - Success notifications
   - Auto-redirect after adding

3. **Client List Page** (`pages/client-list.html`)
   - Sortable table with all clients
   - Search by name, email, or phone
   - View, Edit, Delete action buttons
   - Empty state for no clients
   - Modal-based edit functionality

4. **Client Detail Page** (`pages/client-detail.html`) - NEW
   - Full client information display
   - Suggested exercises from Wger API
   - Training history section
   - Back to list navigation

## 🛠️ Tech Stack

- **Frontend**: HTML5, CSS3, Vanilla JavaScript (ES6+)
- **Data Storage**: Browser localStorage API
- **External API**: Wger Exercise Database API
- **Styling**: CSS Grid, Flexbox, Custom Animations
- **Design**: Responsive Mobile-First Approach
- **Browser Support**: Modern browsers (Chrome, Firefox, Safari, Edge)

## 📁 File Structure

```
FlexCoach/
├── index.html              # Home page with navigation
├── css/
│   └── styles.css         # Complete responsive styling with modals, toasts
├── img/
│   └── FlexCoachLogo.png  # Professional business logo
├── js/
│   └── app.js             # Complete JavaScript with CRUD & validation
├── pages/
│   ├── new-client.html    # Add client form with validation
│   ├── client-list.html   # Client table with search & actions
│   └── client-detail.html # Client detail view with API integration
└── README.md              # Comprehensive documentation
```

## 🎯 Phase 2 Requirements Checklist

### Page 1: New Client Form ✅
- [x] Add Client button saves to localStorage
- [x] All fields properly validated
- [x] Training History field added
- [x] Success notification on save
- [x] Form reset functionality

### Page 2: Client List View ✅
- [x] Edit: Prepopulated modal form
- [x] Edit: Updates localStorage
- [x] Delete: Confirmation dialog
- [x] Delete: Removes from localStorage
- [x] Search: Filter by name
- [x] View: Navigate to detail page

### Page 3: Client Detail View ✅
- [x] Display name
- [x] Display email
- [x] Display phone
- [x] Display fitness goal
- [x] Display membership start date
- [x] Display training history
- [x] Display exercises from Wger API (5 exercises)

### Non-Functional Requirements ✅
- [x] localStorage for data persistence
- [x] Data persists across refreshes
- [x] Responsive design (desktop & mobile)
- [x] CSS Flexbox/Grid for layout
- [x] Media queries for responsiveness
- [x] Form validation (email format, required fields)
- [x] Clean and organized codebase
- [x] Proper code comments

## 📝 Form Validation Rules

| Field | Validation Rules |
|-------|------------------|
| **Name** | Required, Min 2 chars, Letters & spaces only |
| **Email** | Required, Valid email format (regex) |
| **Phone** | Required, Min 10 digits, Various formats accepted |
| **Age** | Required, > 0, ≤ 120 |
| **Membership Start** | Required, Cannot be future date |
| **Fitness Goal** | Required, Must select from dropdown |
| **Training History** | Optional |

## 🎨 Design Features

- **Professional UI/UX**: Modern gradient design with smooth animations
- **Color Scheme**: Purple-blue gradients (#667eea to #764ba2)
- **Typography**: Segoe UI font family for readability
- **Modals**: Blur backdrop with smooth animations
- **Toasts**: Animated notifications (success, error, warning)
- **Icons**: Emoji-based icons for better visual appeal
- **Empty States**: User-friendly messages when no data

## 📱 Responsive Design

The application is fully responsive with three breakpoints:
- **Desktop** (> 768px): Full-width layout with multi-column grids
- **Tablet** (481px - 768px): Adjusted spacing and columns
- **Mobile** (≤ 480px): Single-column layout, card-based tables

## 🔧 LocalStorage Structure

```javascript
{
  "flexcoach_clients": [
    {
      "id": "1234567890",
      "name": "John Doe",
      "email": "john@example.com",
      "phone": "+1 (555) 123-4567",
      "age": 30,
      "membershipStart": "2025-01-01",
      "fitnessGoal": "Weight Loss",
      "trainingHistory": "Beginner, no prior experience",
      "createdAt": "2025-12-02T10:00:00.000Z"
    }
  ]
}
```

### Sample Data (Optional)
The application includes 5 sample clients that are automatically loaded on first use to demonstrate features. This is **optional** and helps professors/TAs test the functionality immediately without adding data first.

**To start with an empty list instead:**
- Open `js/app.js`
- Find the `getSampleClients()` function
- Change `return [...]` to `return []`

**To clear all data and start fresh:**
```javascript
// Open browser console (F12) and run:
localStorage.clear();
location.reload();
```

## 🌐 API Integration

### Wger Exercise API
- **Endpoint**: `https://wger.de/api/v2/exercise/?language=2&limit=50`
- **Method**: GET (no authentication required)
- **Language**: English (language code: 2)
- **Implementation**: Fetches 5 random exercises per client
- **Error Handling**: Graceful fallback with user-friendly message

## 🚀 Deployment

This project is deployed on **[Netlify](https://flexcoachapp.netlify.app/)**.

**Live App Link**: https://flexcoachapp.netlify.app/

## 🧪 Testing

### Manual Testing Checklist
- [x] Add new client with all fields
- [x] Add client with empty required fields (validation test)
- [x] Add client with invalid email format
- [x] Add client with age = 0 or negative
- [x] Add client with duplicate email
- [x] Search clients by name
- [x] Edit client and save changes
- [x] Delete client with confirmation
- [x] View client details
- [x] Verify exercises load from API
- [x] Refresh page and verify data persistence
- [x] Test on mobile devices
- [x] Test on different browsers

## 🔮 Future Enhancements

- [ ] Backend integration with database
- [ ] User authentication
- [ ] Progress tracking with charts
- [ ] Workout plan builder
- [ ] Calendar for scheduling
- [ ] Export to PDF/CSV
- [ ] Photo upload for clients
- [ ] Multi-user support

## 👨‍💻 Development Notes

### Key Improvements from Assignment 1:
1. Complete JavaScript rewrite with modular functions
2. Full CRUD implementation
3. Enhanced validation with detailed error messages
4. LocalStorage integration
5. API integration for dynamic content
6. Modal-based UI for better UX
7. Toast notifications for user feedback
8. Training history field addition
9. Client detail page with API data
10. Professional code organization with comments

### Code Quality:
- Semantic HTML5 structure
- CSS custom properties (variables)
- ES6+ JavaScript features
- Error handling for all operations
- XSS protection with HTML escaping
- Comprehensive inline comments

---

**© 2025 FlexCoach Pro. Empowering Fitness Professionals.**

