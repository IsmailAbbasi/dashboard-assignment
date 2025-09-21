import React, { useState, useReducer } from 'react';

// JSON Structure for Dashboard Data
const initialDashboardJSON = {
  "categories": {
    "CSPM Executive Dashboard": {
      "id": "cspm",
      "name": "CSPM Executive Dashboard",
      "widgets": [
        {
          "id": "widget-1",
          "name": "Cloud Accounts",
          "text": "Total: 2\nConnected: 2\nNot Connected: 0",
          "isVisible": true
        },
        {
          "id": "widget-2", 
          "name": "Cloud Account Risk Assessment",
          "text": "Failed: 1689\nWarning: 681\nNot available: 36\nPassed: 7253",
          "isVisible": true
        }
      ]
    },
    "CWPP Dashboard": {
      "id": "cwpp",
      "name": "CWPP Dashboard", 
      "widgets": [
        {
          "id": "widget-3",
          "name": "Top 5 Namespace Specific Alerts",
          "text": "No Graph data available!",
          "isVisible": true
        },
        {
          "id": "widget-4",
          "name": "Workload Alerts", 
          "text": "No Graph data available!",
          "isVisible": true
        }
      ]
    },
    "Registry Scan": {
      "id": "registry",
      "name": "Registry Scan",
      "widgets": [
        {
          "id": "widget-5",
          "name": "Image Risk Assessment",
          "text": "Total Vulnerabilities: 1470\nCritical: 9\nHigh: 150\nMedium: 1457\nLow: 175", 
          "isVisible": true
        },
        {
          "id": "widget-6",
          "name": "Image Security Issues",
          "text": "Critical: 2\nHigh: 2\nMedium: 3\nLow: 12",
          "isVisible": true
        }
      ]
    }
  }
};

// Reducer for State Management
const dashboardReducer = (state, action) => {
  switch (action.type) {
    case 'ADD_WIDGET':
      return {
        ...state,
        categories: {
          ...state.categories,
          [action.categoryName]: {
            ...state.categories[action.categoryName],
            widgets: [
              ...state.categories[action.categoryName].widgets,
              {
                id: `widget-${Date.now()}`,
                name: action.widget.name,
                text: action.widget.text,
                isVisible: true
              }
            ]
          }
        }
      };
    
    case 'REMOVE_WIDGET':
      return {
        ...state,
        categories: {
          ...state.categories,
          [action.categoryName]: {
            ...state.categories[action.categoryName],
            widgets: state.categories[action.categoryName].widgets.filter(
              widget => widget.id !== action.widgetId
            )
          }
        }
      };
    
    case 'TOGGLE_WIDGET_VISIBILITY':
      return {
        ...state,
        categories: {
          ...state.categories,
          [action.categoryName]: {
            ...state.categories[action.categoryName],
            widgets: state.categories[action.categoryName].widgets.map(widget =>
              widget.id === action.widgetId 
                ? { ...widget, isVisible: !widget.isVisible }
                : widget
            )
          }
        }
      };
    
    default:
      return state;
  }
};

// Main Dashboard Component
const Dashboard = () => {
  const [dashboardData, dispatch] = useReducer(dashboardReducer, initialDashboardJSON);
  const [showAddWidget, setShowAddWidget] = useState(false);
  const [showManageCategories, setShowManageCategories] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [newWidget, setNewWidget] = useState({ name: '', text: '' });

  // Get all visible widgets for search
  const getAllVisibleWidgets = () => {
    const allWidgets = [];
    Object.entries(dashboardData.categories).forEach(([categoryName, categoryData]) => {
      categoryData.widgets.forEach(widget => {
        if (widget.isVisible) {
          allWidgets.push({ ...widget, categoryName });
        }
      });
    });
    return allWidgets;
  };

  // Filter widgets based on search term
  const filteredWidgets = getAllVisibleWidgets().filter(widget =>
    widget.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    widget.text.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Handle adding a new widget
  const handleAddWidget = () => {
    if (newWidget.name.trim() && newWidget.text.trim() && selectedCategory) {
      dispatch({
        type: 'ADD_WIDGET',
        categoryName: selectedCategory,
        widget: newWidget
      });
      setNewWidget({ name: '', text: '' });
      setShowAddWidget(false);
      setSelectedCategory('');
    }
  };

  // Handle removing a widget
  const handleRemoveWidget = (categoryName, widgetId) => {
    dispatch({
      type: 'REMOVE_WIDGET',
      categoryName,
      widgetId
    });
  };

  // Handle toggling widget visibility
  const handleToggleWidget = (categoryName, widgetId) => {
    dispatch({
      type: 'TOGGLE_WIDGET_VISIBILITY',
      categoryName,
      widgetId
    });
  };

  // Styles
  const styles = {
    container: {
      fontFamily: 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
      backgroundColor: '#f8fafc',
      minHeight: '100vh',
      padding: '24px'
    },
    header: {
      marginBottom: '32px'
    },
    title: {
      fontSize: '32px',
      fontWeight: '700',
      color: '#1a202c',
      marginBottom: '24px',
      margin: 0
    },
    topBar: {
      display: 'flex',
      alignItems: 'center',
      gap: '16px',
      marginBottom: '24px',
      flexWrap: 'wrap'
    },
    searchContainer: {
      position: 'relative',
      flex: '1',
      maxWidth: '400px'
    },
    searchInput: {
      width: '100%',
      padding: '12px 16px 12px 44px',
      border: '2px solid #e2e8f0',
      borderRadius: '8px',
      fontSize: '14px',
      backgroundColor: 'white',
      outline: 'none',
      transition: 'border-color 0.2s',
      boxSizing: 'border-box'
    },
    searchIcon: {
      position: 'absolute',
      left: '14px',
      top: '50%',
      transform: 'translateY(-50%)',
      color: '#a0aec0',
      fontSize: '18px'
    },
    button: {
      padding: '12px 20px',
      border: 'none',
      borderRadius: '8px',
      cursor: 'pointer',
      fontSize: '14px',
      fontWeight: '600',
      transition: 'all 0.2s',
      display: 'flex',
      alignItems: 'center',
      gap: '8px'
    },
    primaryButton: {
      backgroundColor: '#3182ce',
      color: 'white'
    },
    secondaryButton: {
      backgroundColor: 'white',
      color: '#4a5568',
      border: '2px solid #e2e8f0'
    },
    searchResults: {
      backgroundColor: 'white',
      borderRadius: '12px',
      padding: '24px',
      marginBottom: '32px',
      boxShadow: '0 4px 6px rgba(0, 0, 0, 0.07)',
      border: '1px solid #e2e8f0'
    },
    searchResultsTitle: {
      fontSize: '20px',
      fontWeight: '600',
      marginBottom: '16px',
      color: '#2d3748'
    },
    categorySection: {
      backgroundColor: 'white',
      borderRadius: '12px',
      marginBottom: '24px',
      boxShadow: '0 4px 6px rgba(0, 0, 0, 0.07)',
      border: '1px solid #e2e8f0',
      overflow: 'hidden'
    },
    categoryHeader: {
      padding: '20px 24px',
      backgroundColor: '#f7fafc',
      borderBottom: '1px solid #e2e8f0'
    },
    categoryTitle: {
      fontSize: '20px',
      fontWeight: '600',
      color: '#2d3748',
      margin: 0
    },
    categoryContent: {
      padding: '24px'
    },
    widgetsGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fill, minmax(380px, 1fr))',
      gap: '20px'
    },
    widgetCard: {
      backgroundColor: '#ffffff',
      border: '1px solid #e2e8f0',
      borderRadius: '12px',
      padding: '20px',
      position: 'relative',
      transition: 'all 0.2s',
      boxShadow: '0 2px 4px rgba(0, 0, 0, 0.06)',
      cursor: 'default'
    },
    widgetHeader: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'flex-start',
      marginBottom: '12px'
    },
    widgetName: {
      fontSize: '16px',
      fontWeight: '600',
      color: '#2d3748',
      margin: 0,
      flex: 1,
      lineHeight: '1.4'
    },
    widgetText: {
      color: '#4a5568',
      fontSize: '14px',
      lineHeight: '1.6',
      margin: 0,
      whiteSpace: 'pre-line'
    },
    removeButton: {
      background: 'none',
      border: 'none',
      color: '#a0aec0',
      cursor: 'pointer',
      fontSize: '18px',
      padding: '4px',
      borderRadius: '4px',
      transition: 'color 0.2s'
    },
    addWidgetCard: {
      border: '2px dashed #cbd5e0',
      borderRadius: '12px',
      padding: '40px 20px',
      textAlign: 'center',
      cursor: 'pointer',
      transition: 'all 0.2s',
      backgroundColor: '#f7fafc'
    },
    addWidgetIcon: {
      fontSize: '36px',
      color: '#a0aec0',
      marginBottom: '8px'
    },
    addWidgetText: {
      color: '#718096',
      fontSize: '14px',
      fontWeight: '500'
    },
    modal: {
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      backgroundColor: 'rgba(0, 0, 0, 0.6)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 1000,
      padding: '20px'
    },
    modalContent: {
      backgroundColor: 'white',
      borderRadius: '12px',
      padding: '28px',
      width: '100%',
      maxWidth: '500px',
      maxHeight: '90vh',
      overflow: 'auto'
    },
    modalHeader: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: '24px'
    },
    modalTitle: {
      fontSize: '22px',
      fontWeight: '600',
      color: '#2d3748',
      margin: 0
    },
    closeButton: {
      background: 'none',
      border: 'none',
      fontSize: '24px',
      cursor: 'pointer',
      color: '#a0aec0',
      padding: '4px'
    },
    formGroup: {
      marginBottom: '20px'
    },
    label: {
      display: 'block',
      fontSize: '14px',
      fontWeight: '600',
      color: '#4a5568',
      marginBottom: '8px'
    },
    input: {
      width: '100%',
      padding: '12px',
      border: '2px solid #e2e8f0',
      borderRadius: '8px',
      fontSize: '14px',
      outline: 'none',
      transition: 'border-color 0.2s',
      boxSizing: 'border-box'
    },
    textarea: {
      width: '100%',
      padding: '12px',
      border: '2px solid #e2e8f0',
      borderRadius: '8px',
      fontSize: '14px',
      outline: 'none',
      transition: 'border-color 0.2s',
      resize: 'vertical',
      minHeight: '100px',
      fontFamily: 'inherit',
      boxSizing: 'border-box'
    },
    modalActions: {
      display: 'flex',
      gap: '12px',
      marginTop: '28px'
    },
    categoryTag: {
      fontSize: '12px',
      color: '#3182ce',
      backgroundColor: '#ebf4ff',
      padding: '4px 8px',
      borderRadius: '6px',
      fontWeight: '500'
    },
    checkboxContainer: {
      display: 'flex',
      alignItems: 'center',
      padding: '12px',
      border: '1px solid #e2e8f0',
      borderRadius: '8px',
      marginBottom: '8px',
      backgroundColor: '#f7fafc'
    },
    checkbox: {
      marginRight: '12px'
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h1 style={styles.title}>CNAPP Dashboard</h1>
        
        <div style={styles.topBar}>
          <div style={styles.searchContainer}>
            <div style={styles.searchIcon}>🔍</div>
            <input
              type="text"
              placeholder="Search anything..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              style={{
                ...styles.searchInput,
                borderColor: searchTerm ? '#3182ce' : '#e2e8f0'
              }}
            />
          </div>
          
          <button
            onClick={() => setShowAddWidget(true)}
            style={{
              ...styles.button,
              ...styles.primaryButton,
              ':hover': { backgroundColor: '#2c5282' }
            }}
          >
            ➕ Add Widget
          </button>
          
          <button
            onClick={() => setShowManageCategories(true)}
            style={{...styles.button, ...styles.secondaryButton}}
          >
            ⚙️ Manage Categories
          </button>
          
          <button style={{...styles.button, ...styles.secondaryButton}}>
            ⋮
          </button>
          
          <button style={{...styles.button, ...styles.secondaryButton}}>
            🔄 Last 2 days
          </button>
        </div>
      </div>

      {/* Search Results */}
      {searchTerm && (
        <div style={styles.searchResults}>
          <h3 style={styles.searchResultsTitle}>
            Search Results ({filteredWidgets.length} found)
          </h3>
          <div style={styles.widgetsGrid}>
            {filteredWidgets.map(widget => (
              <div key={`search-${widget.id}`} style={styles.widgetCard}>
                <div style={styles.widgetHeader}>
                  <h4 style={styles.widgetName}>{widget.name}</h4>
                  <span style={styles.categoryTag}>{widget.categoryName}</span>
                </div>
                <p style={styles.widgetText}>{widget.text}</p>
              </div>
            ))}
            {filteredWidgets.length === 0 && (
              <div style={{ gridColumn: '1 / -1', textAlign: 'center', color: '#718096', padding: '40px' }}>
                No widgets found matching "{searchTerm}"
              </div>
            )}
          </div>
        </div>
      )}

      {/* Dashboard Categories */}
      {Object.entries(dashboardData.categories).map(([categoryName, categoryData]) => {
        const visibleWidgets = categoryData.widgets.filter(widget => widget.isVisible);
        
        return (
          <div key={categoryName} style={styles.categorySection}>
            <div style={styles.categoryHeader}>
              <h2 style={styles.categoryTitle}>{categoryData.name}</h2>
            </div>
            
            <div style={styles.categoryContent}>
              <div style={styles.widgetsGrid}>
                {visibleWidgets.map(widget => (
                  <div 
                    key={widget.id} 
                    style={{
                      ...styles.widgetCard,
                      ':hover': { 
                        borderColor: '#3182ce', 
                        boxShadow: '0 8px 25px rgba(0,0,0,0.15)' 
                      }
                    }}
                  >
                    <div style={styles.widgetHeader}>
                      <h3 style={styles.widgetName}>{widget.name}</h3>
                      <button
                        onClick={() => handleRemoveWidget(categoryName, widget.id)}
                        style={{
                          ...styles.removeButton,
                          ':hover': { color: '#e53e3e' }
                        }}
                        title="Remove widget"
                      >
                        ✕
                      </button>
                    </div>
                    <p style={styles.widgetText}>{widget.text}</p>
                  </div>
                ))}
                
                {/* Add Widget Card */}
                <div 
                  onClick={() => {
                    setSelectedCategory(categoryName);
                    setShowAddWidget(true);
                  }}
                  style={{
                    ...styles.addWidgetCard,
                    ':hover': { 
                      borderColor: '#3182ce', 
                      backgroundColor: '#ebf4ff' 
                    }
                  }}
                >
                  <div style={styles.addWidgetIcon}>➕</div>
                  <div style={styles.addWidgetText}>Add Widget</div>
                </div>
              </div>
            </div>
          </div>
        );
      })}

      {/* Add Widget Modal */}
      {showAddWidget && (
        <div style={styles.modal} onClick={(e) => e.target === e.currentTarget && setShowAddWidget(false)}>
          <div style={styles.modalContent}>
            <div style={styles.modalHeader}>
              <h3 style={styles.modalTitle}>Add New Widget</h3>
              <button
                onClick={() => {
                  setShowAddWidget(false);
                  setSelectedCategory('');
                  setNewWidget({ name: '', text: '' });
                }}
                style={styles.closeButton}
              >
                ✕
              </button>
            </div>
            
            <div style={styles.formGroup}>
              <label style={styles.label}>Category *</label>
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                style={styles.input}
                required
              >
                <option value="">Select Category</option>
                {Object.keys(dashboardData.categories).map(categoryName => (
                  <option key={categoryName} value={categoryName}>
                    {dashboardData.categories[categoryName].name}
                  </option>
                ))}
              </select>
            </div>
            
            <div style={styles.formGroup}>
              <label style={styles.label}>Widget Name *</label>
              <input
                type="text"
                value={newWidget.name}
                onChange={(e) => setNewWidget({ ...newWidget, name: e.target.value })}
                style={styles.input}
                placeholder="Enter widget name"
                required
              />
            </div>
            
            <div style={styles.formGroup}>
              <label style={styles.label}>Widget Content *</label>
              <textarea
                value={newWidget.text}
                onChange={(e) => setNewWidget({ ...newWidget, text: e.target.value })}
                style={styles.textarea}
                placeholder="Enter widget content (use line breaks for multiple lines)"
                required
              />
            </div>
            
            <div style={styles.modalActions}>
              <button
                onClick={handleAddWidget}
                disabled={!newWidget.name.trim() || !newWidget.text.trim() || !selectedCategory}
                style={{
                  ...styles.button, 
                  ...styles.primaryButton, 
                  flex: 1,
                  opacity: (!newWidget.name.trim() || !newWidget.text.trim() || !selectedCategory) ? 0.5 : 1
                }}
              >
                Add Widget
              </button>
              <button
                onClick={() => {
                  setShowAddWidget(false);
                  setSelectedCategory('');
                  setNewWidget({ name: '', text: '' });
                }}
                style={{...styles.button, ...styles.secondaryButton, flex: 1}}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Manage Categories Modal */}
      {showManageCategories && (
        <div style={styles.modal} onClick={(e) => e.target === e.currentTarget && setShowManageCategories(false)}>
          <div style={styles.modalContent}>
            <div style={styles.modalHeader}>
              <h3 style={styles.modalTitle}>Manage Widgets by Category</h3>
              <button
                onClick={() => setShowManageCategories(false)}
                style={styles.closeButton}
              >
                ✕
              </button>
            </div>
            
            <div style={{ maxHeight: '400px', overflowY: 'auto' }}>
              {Object.entries(dashboardData.categories).map(([categoryName, categoryData]) => (
                <div key={categoryName} style={{ marginBottom: '24px' }}>
                  <h4 style={{ 
                    ...styles.categoryTitle, 
                    fontSize: '16px', 
                    marginBottom: '12px',
                    color: '#2d3748'
                  }}>
                    {categoryData.name}
                  </h4>
                  {categoryData.widgets.map(widget => (
                    <div key={widget.id} style={styles.checkboxContainer}>
                      <input
                        type="checkbox"
                        checked={widget.isVisible}
                        onChange={() => handleToggleWidget(categoryName, widget.id)}
                        style={styles.checkbox}
                      />
                      <span style={{ fontSize: '14px', flex: 1 }}>{widget.name}</span>
                      <button
                        onClick={() => handleRemoveWidget(categoryName, widget.id)}
                        style={{
                          ...styles.button,
                          padding: '4px 8px',
                          backgroundColor: '#fed7d7',
                          color: '#c53030',
                          fontSize: '12px'
                        }}
                      >
                        Remove
                      </button>
                    </div>
                  ))}
                </div>
              ))}
            </div>
            
            <div style={styles.modalActions}>
              <button
                onClick={() => setShowManageCategories(false)}
                style={{...styles.button, ...styles.primaryButton, flex: 1}}
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;