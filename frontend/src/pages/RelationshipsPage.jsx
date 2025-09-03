import { useState, useEffect } from "react";
import {
  Box,
  Container,
  Typography,
  Tabs,
  Tab,
  TextField,
  Button,
  List,
  ListItem,
  ListItemText,
  ListItemAvatar,
  ListItemSecondaryAction,
  Avatar,
  Divider,
  Paper,
  IconButton,
  InputAdornment,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  CircularProgress,
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import PersonAddIcon from "@mui/icons-material/PersonAdd";
import CheckIcon from "@mui/icons-material/Check";
import CloseIcon from "@mui/icons-material/Close";

const TabPanel = (props) => {
  const { children, value, index, ...other } = props;
  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`relationships-tabpanel-${index}`}
      aria-labelledby={`relationships-tab-${index}`}
      {...other}
    >
      {value === index && <Box sx={{ py: 3 }}>{children}</Box>}
    </div>
  );
};

const RelationshipsPage = () => {
  const [tab, setTab] = useState(0);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [isSearching, setIsSearching] = useState(false);
  const [openRequestDialog, setOpenRequestDialog] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);
  const [relationshipType, setRelationshipType] = useState("");
  const [pendingRequests, setPendingRequests] = useState([]);
  const [sentRequests, setSentRequests] = useState([]);

  // Mock data for incoming requests
  const mockIncomingRequests = [
    {
      id: "req1",
      from: {
        id: "user1",
        name: "John Smith",
        avatar: null,
      },
      relationshipType: "parent",
      status: "pending",
      createdAt: new Date("2025-08-30"),
    },
    {
      id: "req2",
      from: {
        id: "user2",
        name: "Emma Johnson",
        avatar: null,
      },
      relationshipType: "sibling",
      status: "pending",
      createdAt: new Date("2025-09-01"),
    },
  ];

  // Mock data for outgoing requests
  const mockOutgoingRequests = [
    {
      id: "req3",
      to: {
        id: "user3",
        name: "Michael Brown",
        avatar: null,
      },
      relationshipType: "child",
      status: "pending",
      createdAt: new Date("2025-09-02"),
    },
  ];

  // Mock data for search results
  const mockSearchResults = [
    {
      id: "user4",
      name: "Sarah Wilson",
      email: "sarah@example.com",
      avatar: null,
    },
    {
      id: "user5",
      name: "David Lee",
      email: "david@example.com",
      avatar: null,
    },
    {
      id: "user6",
      name: "Jennifer Garcia",
      email: "jennifer@example.com",
      avatar: null,
    },
  ];

  useEffect(() => {
    // This would be replaced with an API call to fetch pending requests
    setPendingRequests(mockIncomingRequests);
    setSentRequests(mockOutgoingRequests);
  }, []);

  const handleTabChange = (event, newValue) => {
    setTab(newValue);
  };

  const handleSearch = (e) => {
    e.preventDefault();
    setIsSearching(true);

    // Simulate API call to search for users
    setTimeout(() => {
      setSearchResults(mockSearchResults);
      setIsSearching(false);
    }, 800);
  };

  const handleOpenRequestDialog = (user) => {
    setSelectedUser(user);
    setOpenRequestDialog(true);
  };

  const handleCloseRequestDialog = () => {
    setOpenRequestDialog(false);
    setSelectedUser(null);
    setRelationshipType("");
  };

  const handleSendRequest = () => {
    // This would be replaced with an API call to send the request
    console.log("Sending request:", {
      to: selectedUser?.id,
      relationshipType,
    });

    // Update UI optimistically
    const newRequest = {
      id: `req-${Date.now()}`,
      to: selectedUser,
      relationshipType,
      status: "pending",
      createdAt: new Date(),
    };
    setSentRequests([...sentRequests, newRequest]);

    handleCloseRequestDialog();
  };

  const handleAcceptRequest = (requestId) => {
    // This would be replaced with an API call to accept the request
    console.log("Accepting request:", requestId);

    // Update UI optimistically
    setPendingRequests(pendingRequests.filter((req) => req.id !== requestId));
  };

  const handleRejectRequest = (requestId) => {
    // This would be replaced with an API call to reject the request
    console.log("Rejecting request:", requestId);

    // Update UI optimistically
    setPendingRequests(pendingRequests.filter((req) => req.id !== requestId));
  };

  const renderRelationshipTypeLabel = (type) => {
    switch (type) {
      case "parent":
        return "Parent";
      case "child":
        return "Child";
      case "sibling":
        return "Sibling";
      case "spouse":
        return "Spouse";
      case "grandparent":
        return "Grandparent";
      case "grandchild":
        return "Grandchild";
      default:
        return type;
    }
  };

  return (
    <Container maxWidth="md">
      <Box sx={{ my: 4 }}>
        <Typography variant="h4" component="h1" gutterBottom>
          Relationships
        </Typography>

        <Tabs value={tab} onChange={handleTabChange} sx={{ mb: 2 }}>
          <Tab label="Find People" />
          <Tab label="Pending Requests" />
          <Tab label="Sent Requests" />
        </Tabs>

        <TabPanel value={tab} index={0}>
          <Paper sx={{ p: 3, mb: 3 }}>
            <Box component="form" onSubmit={handleSearch} sx={{ mb: 3 }}>
              <TextField
                fullWidth
                label="Search for family members"
                variant="outlined"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                InputProps={{
                  endAdornment: (
                    <InputAdornment position="end">
                      <IconButton type="submit" edge="end">
                        {isSearching ? (
                          <CircularProgress size={24} />
                        ) : (
                          <SearchIcon />
                        )}
                      </IconButton>
                    </InputAdornment>
                  ),
                }}
              />
              <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
                Search by name or email to find and connect with family members
              </Typography>
            </Box>

            {searchResults.length > 0 && (
              <List sx={{ width: "100%", bgcolor: "background.paper" }}>
                {searchResults.map((user) => (
                  <Box key={user.id}>
                    <ListItem alignItems="flex-start">
                      <ListItemAvatar>
                        <Avatar alt={user.name} src={user.avatar} />
                      </ListItemAvatar>
                      <ListItemText
                        primary={user.name}
                        secondary={user.email}
                      />
                      <ListItemSecondaryAction>
                        <Button
                          variant="outlined"
                          startIcon={<PersonAddIcon />}
                          onClick={() => handleOpenRequestDialog(user)}
                        >
                          Connect
                        </Button>
                      </ListItemSecondaryAction>
                    </ListItem>
                    <Divider variant="inset" component="li" />
                  </Box>
                ))}
              </List>
            )}
          </Paper>
        </TabPanel>

        <TabPanel value={tab} index={1}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6" gutterBottom>
              Pending Relationship Requests
            </Typography>

            {pendingRequests.length === 0 ? (
              <Typography variant="body2" color="text.secondary">
                You have no pending relationship requests.
              </Typography>
            ) : (
              <List sx={{ width: "100%", bgcolor: "background.paper" }}>
                {pendingRequests.map((request) => (
                  <Box key={request.id}>
                    <ListItem alignItems="flex-start">
                      <ListItemAvatar>
                        <Avatar
                          alt={request.from.name}
                          src={request.from.avatar}
                        />
                      </ListItemAvatar>
                      <ListItemText
                        primary={request.from.name}
                        secondary={
                          <>
                            <Typography
                              component="span"
                              variant="body2"
                              color="text.primary"
                            >
                              Wants to connect as your{" "}
                              {renderRelationshipTypeLabel(
                                request.relationshipType
                              )}
                            </Typography>
                            {" — Received " +
                              new Date(request.createdAt).toLocaleDateString()}
                          </>
                        }
                      />
                      <ListItemSecondaryAction>
                        <IconButton
                          edge="end"
                          aria-label="accept"
                          color="success"
                          onClick={() => handleAcceptRequest(request.id)}
                          sx={{ mr: 1 }}
                        >
                          <CheckIcon />
                        </IconButton>
                        <IconButton
                          edge="end"
                          aria-label="reject"
                          color="error"
                          onClick={() => handleRejectRequest(request.id)}
                        >
                          <CloseIcon />
                        </IconButton>
                      </ListItemSecondaryAction>
                    </ListItem>
                    <Divider variant="inset" component="li" />
                  </Box>
                ))}
              </List>
            )}
          </Paper>
        </TabPanel>

        <TabPanel value={tab} index={2}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6" gutterBottom>
              Sent Relationship Requests
            </Typography>

            {sentRequests.length === 0 ? (
              <Typography variant="body2" color="text.secondary">
                You haven't sent any relationship requests yet.
              </Typography>
            ) : (
              <List sx={{ width: "100%", bgcolor: "background.paper" }}>
                {sentRequests.map((request) => (
                  <Box key={request.id}>
                    <ListItem alignItems="flex-start">
                      <ListItemAvatar>
                        <Avatar alt={request.to.name} src={request.to.avatar} />
                      </ListItemAvatar>
                      <ListItemText
                        primary={request.to.name}
                        secondary={
                          <>
                            <Typography
                              component="span"
                              variant="body2"
                              color="text.primary"
                            >
                              Requested as your{" "}
                              {renderRelationshipTypeLabel(
                                request.relationshipType
                              )}
                            </Typography>
                            {" — Sent " +
                              new Date(request.createdAt).toLocaleDateString()}
                          </>
                        }
                      />
                      <ListItemSecondaryAction>
                        <Button
                          size="small"
                          color="error"
                          onClick={() =>
                            console.log("Cancel request", request.id)
                          }
                        >
                          Cancel
                        </Button>
                      </ListItemSecondaryAction>
                    </ListItem>
                    <Divider variant="inset" component="li" />
                  </Box>
                ))}
              </List>
            )}
          </Paper>
        </TabPanel>

        {/* Relationship Request Dialog */}
        <Dialog open={openRequestDialog} onClose={handleCloseRequestDialog}>
          <DialogTitle>Connect with {selectedUser?.name}</DialogTitle>
          <DialogContent>
            <Typography
              variant="body2"
              color="text.secondary"
              paragraph
              sx={{ mb: 2 }}
            >
              Select how you are related to this person:
            </Typography>
            <FormControl fullWidth sx={{ mt: 1 }}>
              <InputLabel id="relationship-type-label">
                Relationship Type
              </InputLabel>
              <Select
                labelId="relationship-type-label"
                id="relationship-type"
                value={relationshipType}
                label="Relationship Type"
                onChange={(e) => setRelationshipType(e.target.value)}
              >
                <MenuItem value="parent">This person is my parent</MenuItem>
                <MenuItem value="child">This person is my child</MenuItem>
                <MenuItem value="sibling">This person is my sibling</MenuItem>
                <MenuItem value="spouse">This person is my spouse</MenuItem>
                <MenuItem value="grandparent">
                  This person is my grandparent
                </MenuItem>
                <MenuItem value="grandchild">
                  This person is my grandchild
                </MenuItem>
              </Select>
            </FormControl>
          </DialogContent>
          <DialogActions>
            <Button onClick={handleCloseRequestDialog}>Cancel</Button>
            <Button
              onClick={handleSendRequest}
              variant="contained"
              disabled={!relationshipType}
            >
              Send Request
            </Button>
          </DialogActions>
        </Dialog>
      </Box>
    </Container>
  );
};

export default RelationshipsPage;
