# Dynamic Dashboard - Frontend Trainee Assignment

A comprehensive React.js dashboard application with dynamic widget management, built as part of the Frontend Trainee Assignment.

## Live Demo

[Add your deployed app URL here]

## Assignment Requirements Fulfilled

###  Core Features Implemented:

1. **Dynamic JSON-based Dashboard Structure**
   - Categories with multiple widgets
   - Configurable widget visibility
   - Structured data format

2. **Dynamic Widget Management**
   - Add widgets to any category
   - Remove widgets with cross icon
   - Manage widgets through category checklist

3. **Widget Content Management**
   - Custom widget names and text content
   - Multi-line text support
   - Real-time content updates

4. **Add Widget Functionality**
   - Modal form with category selection
   - Widget name and content input
   - Form validation

5. **Multiple Remove Options**
   - Cross icon on each widget
   - Bulk management through "Manage Categories"
   - Checkbox-based visibility toggle

6. **Search Functionality**
   - Search across all widget names and content
   - Real-time filtered results
   - Category tags in search results

7. **State Management**
   - React useReducer for complex state operations
   - Local storage of widget data
   - Persistent UI state

## 🛠️ Technologies Used

- **Frontend Framework**: React.js (v18+)
- **State Management**: React useReducer Hook
- **Styling**: Inline Styles (No external dependencies)
- **Icons**: Unicode Emoji Icons
- **Build Tool**: Create React App
- **Package Manager**: npm

## 📁 Project Structure

```
dynamic-dashboard/
├── public/
│   ├── index.html
│   └── favicon.ico
├── src/
│   ├── App.js              # Main Dashboard Component
│   ├── index.js            # React DOM Render
│   ├── index.css           # Global Styles
│   └── App.css             # Component Styles (optional)
├── package.json            # Dependencies and Scripts
├── README.md              # This File
└── .gitignore             # Git Ignore Rules
```

## 💾 JSON Data Structure

```json
{
  "categories": {
    "CSPM Executive Dashboard": {
      "id": "cspm",
      "name": "CSPM Executive Dashboard",
      "widgets": [
        {
          "id": "widget-1",
          "name": "Cloud Accounts",
          "text": "Total: 2\\nConnected: 2\\nNot Connected: 0",
          "isVisible": true
        }
      ]
    }
  }
}
```

##  Setup and Installation

### Prerequisites

Ensure you have the following installed:
- **Node.js** (v14.0 or higher) - [Download here](https://nodejs.org/)
- **npm** (comes with Node.js) or **yarn**
- **Git** (for cloning)

### Installation Steps

#### Method 1: Clone from GitHub

1. **Clone the repository:**
   ```bash
   git clone https://github.com/yourusername/dynamic-dashboard.git
   cd dynamic-dashboard
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm start
   ```

4. **Open your browser:**
   Navigate to `http://localhost:3000`

#### Method 2: Create from Scratch

1. **Create a new React application:**
   ```bash
   npx create-react-app dynamic-dashboard
   cd dynamic-dashboard
   ```

2. **Replace src/App.js:**
   Copy the dashboard component code into `src/App.js`

3. **Update src/index.css:**
   ```css
   * {
     margin: 0;
     padding: 0;
     box-sizing: border-box;
   }

   body {
     font-family: system-ui, -apple-system, sans-serif;
     -webkit-font-smoothing: antialiased;
     -moz-osx-font-smoothing: grayscale;
   }
   ```

4. **Start the development server:**
   ```bash
   npm start
   ```

##  How to Use

### Adding Widgets
1. Click the **"➕ Add Widget"** button in the top navigation
2. Select a category from the dropdown
3. Enter widget name and content
4. Click **"Add Widget"** to save

### Removing Widgets
**Option 1: Individual Remove**
- Click the **✕** button on any widget card

**Option 2: Bulk Management**
- Click **"⚙️ Manage Categories"** button
- Uncheck widgets to hide them or click **"Remove"** to delete permanently

### Searching Widgets
1. Use the search bar in the top navigation
2. Search by widget name or content
3. Results show real-time as you type
4. Category tags help identify widget locations

### Managing Categories
- Access through **" Manage Categories"** button
- Toggle widget visibility with checkboxes
- Remove widgets permanently with **"Remove"** buttons

##  Available Scripts

In the project directory, you can run:

### `npm start`
Runs the app in development mode at [http://localhost:3000](http://localhost:3000)

### `npm test`
Launches the test runner in interactive watch mode

### `npm run build`
Builds the app for production to the `build` folder

### `npm run eject`
 **One-way operation** - Removes Create React App abstraction

##  Features Showcase

###  Responsive Design
- Works seamlessly on desktop, tablet, and mobile
- Adaptive grid layout
- Mobile-friendly touch interactions

###  Advanced Search
- Real-time search across all widgets
- Search by name or content
- Highlighted category tags in results

###  Professional UI
- Clean, modern design
- Smooth animations and transitions
- Intuitive user experience
- Professional color scheme

###  Category Management
- Organized widget sections
- Easy category-based widget addition
- Visual separation of different dashboard sections

##  Troubleshooting

### Common Issues:

**Port 3000 already in use:**
```bash
# Kill existing process
npx kill-port 3000
# Or run on different port
PORT=3001 npm start
```

**Dependencies not installing:**
```bash
# Clear npm cache
npm cache clean --force
# Delete node_modules and reinstall
rm -