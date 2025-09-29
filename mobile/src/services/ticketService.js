// Mock ticket service for mobile app demo
const API_BASE_URL = process.env.EXPO_PUBLIC_API_URL || 'http://localhost:5000/api';

class TicketService {
  // Mock data for demo
  mockStats = {
    total: 12,
    open: 3,
    inProgress: 2,
    resolved: 7,
    closed: 0
  };

  mockTickets = [
    {
      _id: '1',
      ticketId: 'PG20241201001',
      title: 'Password Reset Required',
      title_hi: 'पासवर्ड रीसेट आवश्यक',
      description: 'I forgot my password and need to reset it.',
      category: 'password_reset',
      priority: 'medium',
      status: 'open',
      createdAt: '2024-12-01T10:30:00Z',
      updatedAt: '2024-12-01T10:30:00Z'
    },
    {
      _id: '2',
      ticketId: 'PG20241130002',
      title: 'VPN Connection Issue',
      title_hi: 'VPN कनेक्शन समस्या',
      description: 'Unable to connect to VPN from home.',
      category: 'vpn',
      priority: 'high',
      status: 'in_progress',
      createdAt: '2024-11-30T15:45:00Z',
      updatedAt: '2024-12-01T09:15:00Z'
    },
    {
      _id: '3',
      ticketId: 'PG20241129003',
      title: 'Email Configuration Help',
      title_hi: 'ईमेल कॉन्फ़िगरेशन सहायता',
      description: 'Need help setting up email on new computer.',
      category: 'email',
      priority: 'low',
      status: 'resolved',
      createdAt: '2024-11-29T09:15:00Z',
      updatedAt: '2024-11-29T14:30:00Z'
    }
  ];

  async getStats() {
    try {
      // In a real app, this would be an API call
      // const response = await fetch(`${API_BASE_URL}/tickets/stats/summary`);
      // return await response.json();
      
      // For demo, return mock data
      return new Promise((resolve) => {
        setTimeout(() => {
          resolve({ success: true, stats: this.mockStats });
        }, 500);
      });
    } catch (error) {
      console.error('Error fetching stats:', error);
      throw new Error('Failed to fetch ticket statistics');
    }
  }

  async getTickets(options = {}) {
    try {
      // In a real app, this would be an API call with filters
      // const params = new URLSearchParams(options);
      // const response = await fetch(`${API_BASE_URL}/tickets?${params}`);
      // return await response.json();
      
      // For demo, return mock data
      return new Promise((resolve) => {
        setTimeout(() => {
          let filteredTickets = [...this.mockTickets];
          
          // Apply filters if provided
          if (options.status) {
            filteredTickets = filteredTickets.filter(t => t.status === options.status);
          }
          
          if (options.limit) {
            filteredTickets = filteredTickets.slice(0, options.limit);
          }
          
          resolve({ 
            success: true, 
            tickets: filteredTickets,
            pagination: {
              currentPage: 1,
              totalPages: 1,
              totalTickets: filteredTickets.length
            }
          });
        }, 300);
      });
    } catch (error) {
      console.error('Error fetching tickets:', error);
      throw new Error('Failed to fetch tickets');
    }
  }

  async createTicket(ticketData) {
    try {
      // In a real app, this would be an API call
      // const response = await fetch(`${API_BASE_URL}/tickets`, {
      //   method: 'POST',
      //   headers: { 'Content-Type': 'application/json' },
      //   body: JSON.stringify(ticketData)
      // });
      // return await response.json();
      
      // For demo, simulate ticket creation
      return new Promise((resolve) => {
        setTimeout(() => {
          const newTicket = {
            _id: String(Date.now()),
            ticketId: `PG${new Date().getFullYear()}${String(new Date().getMonth() + 1).padStart(2, '0')}${String(new Date().getDate()).padStart(2, '0')}${String(Math.floor(Math.random() * 9999)).padStart(4, '0')}`,
            ...ticketData,
            status: 'open',
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
          };
          
          this.mockTickets.unshift(newTicket);
          this.mockStats.total++;
          this.mockStats.open++;
          
          resolve({ 
            success: true, 
            ticket: newTicket,
            message: 'Ticket created successfully'
          });
        }, 800);
      });
    } catch (error) {
      console.error('Error creating ticket:', error);
      throw new Error('Failed to create ticket');
    }
  }

  async getTicketById(ticketId) {
    try {
      // In a real app, this would be an API call
      // const response = await fetch(`${API_BASE_URL}/tickets/${ticketId}`);
      // return await response.json();
      
      // For demo, find in mock data
      return new Promise((resolve, reject) => {
        setTimeout(() => {
          const ticket = this.mockTickets.find(t => t._id === ticketId || t.ticketId === ticketId);
          if (ticket) {
            resolve({ success: true, ticket });
          } else {
            reject(new Error('Ticket not found'));
          }
        }, 200);
      });
    } catch (error) {
      console.error('Error fetching ticket:', error);
      throw new Error('Failed to fetch ticket details');
    }
  }

  async addComment(ticketId, comment) {
    try {
      // In a real app, this would be an API call
      // const response = await fetch(`${API_BASE_URL}/tickets/${ticketId}/comments`, {
      //   method: 'POST',
      //   headers: { 'Content-Type': 'application/json' },
      //   body: JSON.stringify({ content: comment })
      // });
      // return await response.json();
      
      // For demo, simulate adding comment
      return new Promise((resolve) => {
        setTimeout(() => {
          resolve({ 
            success: true,
            message: 'Comment added successfully'
          });
        }, 300);
      });
    } catch (error) {
      console.error('Error adding comment:', error);
      throw new Error('Failed to add comment');
    }
  }
}

export const ticketService = new TicketService();