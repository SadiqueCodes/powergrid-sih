import React, { useState, useEffect } from 'react';
import {
  Container,
  Typography,
  Card,
  CardContent,
  Grid,
  Box,
  Button,
  Avatar,
  Chip,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Switch,
  FormControlLabel,
  Alert,
  Divider,
  IconButton,
  Tooltip,
  InputAdornment
} from '@mui/material';
import {
  Add,
  Search,
  Edit,
  Delete,
  PersonAdd,
  PersonOff,
  FilterList,
  Download,
  Refresh,
  Security,
  Email,
  Phone,
  Business,
  Badge
} from '@mui/icons-material';
import { DataGrid } from '@mui/x-data-grid';
import { useLanguage } from '../../contexts/LanguageContext';
import { useAuth } from '../../contexts/AuthContext';

const UsersComplete = () => {
  const { language } = useLanguage();
  const { user: currentUser } = useAuth();
  
  const [users, setUsers] = useState([]);
  const [selectedUser, setSelectedUser] = useState(null);
  const [editDialogOpen, setEditDialogOpen] = useState(false);
  const [createDialogOpen, setCreateDialogOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [departmentFilter, setDepartmentFilter] = useState('all');
  const [roleFilter, setRoleFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [loading, setLoading] = useState(false);

  // Mock user data
  const mockUsers = [
    {
      id: '1',
      employeeId: 'ADMIN001',
      firstName: 'Admin',
      lastName: 'User',
      email: 'admin@powergrid.in',
      department: 'IT Department',
      designation: 'System Administrator',
      role: 'admin',
      phone: '+91-9999999999',
      location: 'Delhi',
      isActive: true,
      lastLogin: '2024-12-01T14:30:00Z',
      createdAt: '2024-01-15T10:00:00Z',
      ticketsCreated: 12,
      ticketsResolved: 156,
      preferredLanguage: 'hindi'
    },
    {
      id: '2',
      employeeId: 'EMP001',
      firstName: 'राजेश',
      lastName: 'कुमार',
      email: 'rajesh.kumar@powergrid.in',
      department: 'Operations',
      designation: 'Senior Engineer',
      role: 'employee',
      phone: '+91-9876543210',
      location: 'Mumbai',
      isActive: true,
      lastLogin: '2024-12-01T13:45:00Z',
      createdAt: '2024-02-20T09:30:00Z',
      ticketsCreated: 23,
      ticketsResolved: 0,
      preferredLanguage: 'hindi'
    },
    {
      id: '3',
      employeeId: 'TECH001',
      firstName: 'अमित',
      lastName: 'सिंह',
      email: 'amit.singh@powergrid.in',
      department: 'IT Support',
      designation: 'IT Support Specialist',
      role: 'technician',
      phone: '+91-9876543212',
      location: 'Delhi',
      isActive: true,
      lastLogin: '2024-12-01T15:20:00Z',
      createdAt: '2024-01-10T11:15:00Z',
      ticketsCreated: 8,
      ticketsResolved: 89,
      preferredLanguage: 'english'
    },
    {
      id: '4',
      employeeId: 'MGR001',
      firstName: 'सुनीता',
      lastName: 'पटेल',
      email: 'sunita.patel@powergrid.in',
      department: 'IT Department',
      designation: 'IT Manager',
      role: 'manager',
      phone: '+91-9876543213',
      location: 'Chennai',
      isActive: true,
      lastLogin: '2024-12-01T12:00:00Z',
      createdAt: '2024-01-05T08:45:00Z',
      ticketsCreated: 5,
      ticketsResolved: 34,
      preferredLanguage: 'hindi'
    }
  ];

  const departments = ['IT Department', 'Operations', 'Finance', 'HR', 'Engineering', 'Maintenance'];
  const roles = ['employee', 'technician', 'manager', 'admin'];

  useEffect(() => {
    setUsers(mockUsers);
  }, []);

  const getRoleColor = (role) => {
    switch (role) {
      case 'admin': return 'error';
      case 'manager': return 'warning';
      case 'technician': return 'info';
      case 'employee': return 'success';
      default: return 'default';
    }
  };

  const getRoleIcon = (role) => {
    switch (role) {
      case 'admin': return '👑';
      case 'manager': return '👨‍💼';
      case 'technician': return '🔧';
      case 'employee': return '👤';
      default: return '👤';
    }
  };

  const columns = [
    {
      field: 'avatar',
      headerName: '',
      width: 60,
      renderCell: (params) => (
        <Avatar
          src={params.row.profileImage}
          sx={{ bgcolor: 'primary.main', width: 40, height: 40 }}
        >
          {params.row.firstName.charAt(0)}{params.row.lastName.charAt(0)}
        </Avatar>
      ),
      sortable: false
    },
    {
      field: 'employeeId',
      headerName: language === 'hi' ? 'कर्मचारी ID' : 'Employee ID',
      width: 120,
      renderCell: (params) => (
        <Typography variant="body2" fontWeight="bold" color="primary">
          {params.value}
        </Typography>
      )
    },
    {
      field: 'fullName',
      headerName: language === 'hi' ? 'नाम' : 'Name',
      width: 200,
      valueGetter: (params) => `${params.row.firstName} ${params.row.lastName}`,
      renderCell: (params) => (
        <Box>
          <Typography variant="body2" fontWeight="medium">
            {params.row.firstName} {params.row.lastName}
          </Typography>
          <Typography variant="caption" color="text.secondary">
            {params.row.email}
          </Typography>
        </Box>
      )
    },
    {
      field: 'department',
      headerName: language === 'hi' ? 'विभाग' : 'Department',
      width: 150,
      renderCell: (params) => (
        <Box>
          <Typography variant="body2">{params.value}</Typography>
          <Typography variant="caption" color="text.secondary">
            {params.row.designation}
          </Typography>
        </Box>
      )
    },
    {
      field: 'role',
      headerName: language === 'hi' ? 'भूमिका' : 'Role',
      width: 120,
      renderCell: (params) => (
        <Chip
          label={`${getRoleIcon(params.value)} ${params.value}`}
          color={getRoleColor(params.value)}
          size="small"
          sx={{ textTransform: 'capitalize' }}
        />
      )
    },
    {
      field: 'isActive',
      headerName: language === 'hi' ? 'स्थिति' : 'Status',
      width: 100,
      renderCell: (params) => (
        <Chip
          label={params.value ? (language === 'hi' ? 'सक्रिय' : 'Active') : (language === 'hi' ? 'निष्क्रिय' : 'Inactive')}
          color={params.value ? 'success' : 'error'}
          size="small"
        />
      )
    },
    {
      field: 'lastLogin',
      headerName: language === 'hi' ? 'अंतिम लॉगिन' : 'Last Login',
      width: 150,
      renderCell: (params) => (
        <Typography variant="caption" color="text.secondary">
          {new Date(params.value).toLocaleDateString(language === 'hi' ? 'hi-IN' : 'en-IN')}
        </Typography>
      )
    },
    {
      field: 'actions',
      headerName: language === 'hi' ? 'कार्य' : 'Actions',
      width: 150,
      renderCell: (params) => (
        <Box>
          <IconButton size="small" onClick={() => handleEditUser(params.row)}>
            <Edit />
          </IconButton>
          <IconButton 
            size="small" 
            color={params.row.isActive ? 'error' : 'success'}
            onClick={() => handleToggleUserStatus(params.row)}
          >
            {params.row.isActive ? <PersonOff /> : <PersonAdd />}
          </IconButton>
        </Box>
      ),
      sortable: false
    }
  ];

  const handleEditUser = (userData) => {
    setSelectedUser(userData);
    setEditDialogOpen(true);
  };

  const handleToggleUserStatus = (userData) => {
    setUsers(prev => prev.map(u => 
      u.id === userData.id 
        ? { ...u, isActive: !u.isActive }
        : u
    ));
  };

  const stats = {
    total: users.length,
    active: users.filter(u => u.isActive).length,
    inactive: users.filter(u => !u.isActive).length,
    admins: users.filter(u => u.role === 'admin').length,
    technicians: users.filter(u => u.role === 'technician').length,
    employees: users.filter(u => u.role === 'employee').length
  };

  return (
    <Container maxWidth="xl" sx={{ py: 3 }}>
      {/* Header */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Box>
          <Typography variant="h4" gutterBottom fontWeight="bold" color="primary">
            {language === 'hi' ? 'उपयोगकर्ता प्रबंधन' : 'User Management'}
          </Typography>
          <Typography variant="body1" color="text.secondary">
            {language === 'hi' 
              ? 'कर्मचारियों, तकनीशियनों और प्रशासकों को प्रबंधित करें'
              : 'Manage employees, technicians, and administrators'}
          </Typography>
        </Box>
        
        <Box sx={{ display: 'flex', gap: 2 }}>
          <Button
            variant="outlined"
            startIcon={<Download />}
            color="secondary"
          >
            {language === 'hi' ? 'निर्यात करें' : 'Export Users'}
          </Button>
          <Button
            variant="contained"
            startIcon={<Add />}
            onClick={() => setCreateDialogOpen(true)}
          >
            {language === 'hi' ? 'नया उपयोगकर्ता' : 'Add User'}
          </Button>
        </Box>
      </Box>

      {/* Stats Cards */}
      <Grid container spacing={3} sx={{ mb: 3 }}>
        <Grid item xs={6} sm={4} md={2}>
          <Card sx={{ textAlign: 'center', p: 2, bgcolor: 'primary.50' }}>
            <Typography variant="h3" color="primary" fontWeight="bold">
              {stats.total}
            </Typography>
            <Typography variant="body2">
              {language === 'hi' ? 'कुल उपयोगकर्ता' : 'Total Users'}
            </Typography>
          </Card>
        </Grid>
        <Grid item xs={6} sm={4} md={2}>
          <Card sx={{ textAlign: 'center', p: 2, bgcolor: 'success.50' }}>
            <Typography variant="h3" color="success.main" fontWeight="bold">
              {stats.active}
            </Typography>
            <Typography variant="body2">
              {language === 'hi' ? 'सक्रिय' : 'Active'}
            </Typography>
          </Card>
        </Grid>
        <Grid item xs={6} sm={4} md={2}>
          <Card sx={{ textAlign: 'center', p: 2, bgcolor: 'error.50' }}>
            <Typography variant="h3" color="error.main" fontWeight="bold">
              {stats.admins}
            </Typography>
            <Typography variant="body2">
              {language === 'hi' ? 'प्रशासक' : 'Admins'}
            </Typography>
          </Card>
        </Grid>
        <Grid item xs={6} sm={4} md={2}>
          <Card sx={{ textAlign: 'center', p: 2, bgcolor: 'info.50' }}>
            <Typography variant="h3" color="info.main" fontWeight="bold">
              {stats.technicians}
            </Typography>
            <Typography variant="body2">
              {language === 'hi' ? 'तकनीशियन' : 'Technicians'}
            </Typography>
          </Card>
        </Grid>
        <Grid item xs={6} sm={4} md={2}>
          <Card sx={{ textAlign: 'center', p: 2, bgcolor: 'warning.50' }}>
            <Typography variant="h3" color="warning.main" fontWeight="bold">
              {stats.employees}
            </Typography>
            <Typography variant="body2">
              {language === 'hi' ? 'कर्मचारी' : 'Employees'}
            </Typography>
          </Card>
        </Grid>
        <Grid item xs={6} sm={4} md={2}>
          <Card sx={{ textAlign: 'center', p: 2, bgcolor: 'grey.100' }}>
            <Typography variant="h3" color="text.secondary" fontWeight="bold">
              {stats.inactive}
            </Typography>
            <Typography variant="body2">
              {language === 'hi' ? 'निष्क्रिय' : 'Inactive'}
            </Typography>
          </Card>
        </Grid>
      </Grid>

      {/* Filters */}
      <Card sx={{ mb: 3 }}>
        <CardContent>
          <Grid container spacing={2} alignItems="center">
            <Grid item xs={12} md={4}>
              <TextField
                fullWidth
                placeholder={language === 'hi' ? 'उपयोगकर्ता खोजें...' : 'Search users...'}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <Search color="action" />
                    </InputAdornment>
                  ),
                }}
                size="small"
              />
            </Grid>
            
            <Grid item xs={12} md={2}>
              <FormControl fullWidth size="small">
                <InputLabel>{language === 'hi' ? 'विभाग' : 'Department'}</InputLabel>
                <Select
                  value={departmentFilter}
                  onChange={(e) => setDepartmentFilter(e.target.value)}
                  label={language === 'hi' ? 'विभाग' : 'Department'}
                >
                  <MenuItem value="all">{language === 'hi' ? 'सभी विभाग' : 'All Departments'}</MenuItem>
                  {departments.map(dept => (
                    <MenuItem key={dept} value={dept}>{dept}</MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>
            
            <Grid item xs={12} md={2}>
              <FormControl fullWidth size="small">
                <InputLabel>{language === 'hi' ? 'भूमिका' : 'Role'}</InputLabel>
                <Select
                  value={roleFilter}
                  onChange={(e) => setRoleFilter(e.target.value)}
                  label={language === 'hi' ? 'भूमिका' : 'Role'}
                >
                  <MenuItem value="all">{language === 'hi' ? 'सभी भूमिकाएं' : 'All Roles'}</MenuItem>
                  {roles.map(role => (
                    <MenuItem key={role} value={role}>
                      {getRoleIcon(role)} {role}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>
            
            <Grid item xs={12} md={2}>
              <FormControl fullWidth size="small">
                <InputLabel>{language === 'hi' ? 'स्थिति' : 'Status'}</InputLabel>
                <Select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  label={language === 'hi' ? 'स्थिति' : 'Status'}
                >
                  <MenuItem value="all">{language === 'hi' ? 'सभी' : 'All'}</MenuItem>
                  <MenuItem value="active">{language === 'hi' ? 'सक्रिय' : 'Active'}</MenuItem>
                  <MenuItem value="inactive">{language === 'hi' ? 'निष्क्रिय' : 'Inactive'}</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            
            <Grid item xs={12} md={2}>
              <Button
                fullWidth
                variant="outlined"
                startIcon={<FilterList />}
                size="small"
              >
                {language === 'hi' ? 'उन्नत फ़िल्टर' : 'Advanced'}
              </Button>
            </Grid>
          </Grid>
        </CardContent>
      </Card>

      {/* Users Table */}
      <Card>
        <CardContent sx={{ p: 0 }}>
          <Box sx={{ height: 600, width: '100%' }}>
            <DataGrid
              rows={mockUsers}
              columns={columns}
              pageSize={10}
              rowsPerPageOptions={[5, 10, 25, 50]}
              pagination
              disableSelectionOnClick
              loading={loading}
              sx={{
                border: 0,
                '& .MuiDataGrid-columnHeaders': {
                  backgroundColor: 'grey.50',
                  fontWeight: 'bold'
                },
                '& .MuiDataGrid-row:hover': {
                  backgroundColor: 'action.hover'
                }
              }}
              localeText={{
                noRowsLabel: language === 'hi' ? 'कोई उपयोगकर्ता नहीं मिला' : 'No users found',
                footerRowSelected: (count) => 
                  `${count} ${language === 'hi' ? 'चयनित' : 'selected'}`
              }}
            />
          </Box>
        </CardContent>
      </Card>

      {/* Edit User Dialog */}
      <Dialog open={editDialogOpen} onClose={() => setEditDialogOpen(false)} maxWidth="md" fullWidth>
        <DialogTitle>
          {language === 'hi' ? 'उपयोगकर्ता संपादित करें' : 'Edit User'}
        </DialogTitle>
        <DialogContent>
          {selectedUser && (
            <Grid container spacing={3} sx={{ mt: 1 }}>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label={language === 'hi' ? 'पहला नाम' : 'First Name'}
                  defaultValue={selectedUser.firstName}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label={language === 'hi' ? 'अंतिम नाम' : 'Last Name'}
                  defaultValue={selectedUser.lastName}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label={language === 'hi' ? 'ईमेल' : 'Email'}
                  defaultValue={selectedUser.email}
                  type="email"
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label={language === 'hi' ? 'फोन' : 'Phone'}
                  defaultValue={selectedUser.phone}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <FormControl fullWidth>
                  <InputLabel>{language === 'hi' ? 'विभाग' : 'Department'}</InputLabel>
                  <Select defaultValue={selectedUser.department}>
                    {departments.map(dept => (
                      <MenuItem key={dept} value={dept}>{dept}</MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Grid>
              <Grid item xs={12} sm={6}>
                <FormControl fullWidth>
                  <InputLabel>{language === 'hi' ? 'भूमिका' : 'Role'}</InputLabel>
                  <Select defaultValue={selectedUser.role}>
                    {roles.map(role => (
                      <MenuItem key={role} value={role}>
                        {getRoleIcon(role)} {role}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Grid>
              <Grid item xs={12}>
                <FormControlLabel
                  control={<Switch defaultChecked={selectedUser.isActive} />}
                  label={language === 'hi' ? 'उपयोगकर्ता सक्रिय है' : 'User is active'}
                />
              </Grid>
            </Grid>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setEditDialogOpen(false)}>
            {language === 'hi' ? 'रद्द करें' : 'Cancel'}
          </Button>
          <Button variant="contained">
            {language === 'hi' ? 'सहेजें' : 'Save Changes'}
          </Button>
        </DialogActions>
      </Dialog>

      {/* Create User Dialog */}
      <Dialog open={createDialogOpen} onClose={() => setCreateDialogOpen(false)} maxWidth="md" fullWidth>
        <DialogTitle>
          {language === 'hi' ? 'नया उपयोगकर्ता बनाएं' : 'Create New User'}
        </DialogTitle>
        <DialogContent>
          <Alert severity="info" sx={{ mb: 3 }}>
            {language === 'hi' 
              ? 'नए उपयोगकर्ता को ईमेल के माध्यम से लॉगिन विवरण भेजा जाएगा।'
              : 'Login details will be sent to the new user via email.'}
          </Alert>
          
          <Grid container spacing={3}>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label={language === 'hi' ? 'कर्मचारी ID *' : 'Employee ID *'}
                required
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label={language === 'hi' ? 'ईमेल पता *' : 'Email Address *'}
                type="email"
                required
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label={language === 'hi' ? 'पहला नाम *' : 'First Name *'}
                required
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label={language === 'hi' ? 'अंतिम नाम *' : 'Last Name *'}
                required
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <FormControl fullWidth required>
                <InputLabel>{language === 'hi' ? 'विभाग *' : 'Department *'}</InputLabel>
                <Select>
                  {departments.map(dept => (
                    <MenuItem key={dept} value={dept}>{dept}</MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} sm={6}>
              <FormControl fullWidth required>
                <InputLabel>{language === 'hi' ? 'भूमिका *' : 'Role *'}</InputLabel>
                <Select>
                  {roles.map(role => (
                    <MenuItem key={role} value={role}>
                      {getRoleIcon(role)} {role}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label={language === 'hi' ? 'पदनाम' : 'Designation'}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label={language === 'hi' ? 'फोन नंबर' : 'Phone Number'}
              />
            </Grid>
          </Grid>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setCreateDialogOpen(false)}>
            {language === 'hi' ? 'रद्द करें' : 'Cancel'}
          </Button>
          <Button variant="contained">
            {language === 'hi' ? 'उपयोगकर्ता बनाएं' : 'Create User'}
          </Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
};

const getRoleIcon = (role) => {
  switch (role) {
    case 'admin': return '👑';
    case 'manager': return '👨‍💼';
    case 'technician': return '🔧';
    case 'employee': return '👤';
    default: return '👤';
  }
};

export default UsersComplete;