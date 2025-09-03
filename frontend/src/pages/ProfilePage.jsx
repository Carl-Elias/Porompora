import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import profileService from "../services/profileService";
import relationshipService from "../services/relationshipService";
import {
  Box,
  Container,
  Grid,
  Paper,
  Typography,
  Avatar,
  Button,
  Tabs,
  Tab,
  Divider,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  Card,
  CardContent,
  Chip,
  CircularProgress,
  Alert,
  TextField,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  IconButton,
} from "@mui/material";
import CakeIcon from "@mui/icons-material/Cake";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import EmailIcon from "@mui/icons-material/Email";
import PhoneIcon from "@mui/icons-material/Phone";
import EditIcon from "@mui/icons-material/Edit";
import PhotoCameraIcon from "@mui/icons-material/PhotoCamera";

const TabPanel = (props) => {
  const { children, value, index, ...other } = props;
  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`profile-tabpanel-${index}`}
      aria-labelledby={`profile-tab-${index}`}
      {...other}
    >
      {value === index && <Box sx={{ pt: 3 }}>{children}</Box>}
    </div>
  );
};

const ProfilePage = () => {
  const { userId } = useParams();
  const { currentUser } = useAuth();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [profile, setProfile] = useState(null);
  const [relationships, setRelationships] = useState([]);
  const [tab, setTab] = useState(0);
  const [editMode, setEditMode] = useState(false);
  const [editedProfile, setEditedProfile] = useState({});
  const [photoFile, setPhotoFile] = useState(null);
  const [photoDialogOpen, setPhotoDialogOpen] = useState(false);

  // Check if viewing own profile or someone else's
  // We can't use profile here because it causes a circular dependency
  const isCurrentUser =
    !userId || userId === "me" || (currentUser && userId === currentUser._id);

  // Fetch profile data
  useEffect(() => {
    const fetchProfileData = async () => {
      setLoading(true);
      setError(null);
      try {
        // CRITICAL CHECK: Check if token exists
        const token = localStorage.getItem("token");
        if (!token) {
          console.error("No auth token found - cannot load profile");
          setError("Authentication required. Please log in again.");
          setLoading(false);
          return;
        }

        // Debug info
        console.log("Profile loading debug info:");
        console.log("- Auth token exists:", !!token);
        console.log("- Auth token length:", token?.length);
        console.log("- Current user state:", currentUser);
        console.log("- Is current user check:", isCurrentUser);
        console.log("- URL param userId:", userId);

        // Override check - if we don't have proper auth data, try to load it directly
        if (!currentUser && token) {
          try {
            console.log("Attempting to refresh user data from token");
            // This will force a refresh of current user data if the token is valid
            const userResponse = await fetch(
              "http://localhost:5003/api/auth/me",
              {
                headers: {
                  Authorization: `Bearer ${token}`,
                },
              }
            );

            if (userResponse.ok) {
              const userData = await userResponse.json();
              console.log("Successfully refreshed user data:", userData);
            } else {
              console.error(
                "Failed to refresh user data:",
                await userResponse.text()
              );
            }
          } catch (userError) {
            console.error("Error refreshing user data:", userError);
          }
        }

        let profileData;
        let profileResponse;

        console.log("About to request profile data...");

        if (isCurrentUser) {
          // Get current user's profile - with additional error handling
          try {
            profileResponse = await profileService.getCurrentProfile();
            profileData = profileResponse.data;
            console.log("Current user profile data received:", profileData);
          } catch (profileError) {
            console.error("Error in getCurrentProfile:", profileError);
            throw profileError;
          }
        } else {
          // Get specific user's profile by ID
          try {
            profileResponse = await profileService.getProfileById(userId);
            profileData = profileResponse.data;
            console.log("Other user profile data received:", profileData);
          } catch (profileError) {
            console.error("Error in getProfileById:", profileError);
            throw profileError;
          }
        }

        // Validate the profile data
        if (!profileData) {
          throw new Error("Profile data is empty");
        }

        console.log("Profile data loaded successfully:", profileData);

        // Clear any previous errors since we've successfully loaded the profile
        setError(null);
        setProfile(profileData);
        setEditedProfile(profileData); // Fetch relationships
        if (isCurrentUser) {
          const relationshipsResponse =
            await relationshipService.getUserRelationships();
          setRelationships(relationshipsResponse.data || []);
        }
      } catch (err) {
        console.error("Error fetching profile:", err);
        console.log("Error details:", err.response?.data || err.message);
        setError("Failed to load profile information. Please try again later.");
      } finally {
        setLoading(false);
      }
    };

    fetchProfileData();
  }, [userId, currentUser?._id]);

  // Handle tab change
  const handleTabChange = (event, newValue) => {
    setTab(newValue);
  };

  // Handle profile edit
  const handleEditToggle = () => {
    setEditMode(!editMode);
    // Reset form data when canceling edit
    if (editMode) {
      setEditedProfile(profile);
    }
  };

  // Handle profile field changes
  const handleProfileChange = (e) => {
    const { name, value } = e.target;

    // Handle nested fields like "contactInfo.phone"
    if (name.includes(".")) {
      const [parent, child] = name.split(".");
      setEditedProfile((prev) => ({
        ...prev,
        [parent]: {
          ...(prev[parent] || {}),
          [child]: value,
        },
      }));
    } else {
      // Handle regular fields
      setEditedProfile((prev) => ({
        ...prev,
        [name]: value,
      }));
    }
  };

  // Handle profile save
  const handleProfileSave = async () => {
    setLoading(true);
    try {
      const response = await profileService.updateProfile(editedProfile);
      setProfile(response.data);
      setEditMode(false);
      setError(null);
    } catch (err) {
      console.error("Error updating profile:", err);
      setError("Failed to update profile. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  // Handle photo upload
  const handlePhotoChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setPhotoFile(e.target.files[0]);
      setPhotoDialogOpen(true);
    }
  };

  // Convert file to Base64 with image compression
  const fileToBase64 = (
    file,
    maxWidth = 600,
    maxHeight = 600,
    quality = 0.6
  ) => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = (event) => {
        const img = new Image();
        img.src = event.target.result;
        img.onload = () => {
          // Create canvas for resizing
          const canvas = document.createElement("canvas");

          // Calculate dimensions while maintaining aspect ratio
          let width = img.width;
          let height = img.height;

          if (width > height) {
            if (width > maxWidth) {
              height = Math.round((height * maxWidth) / width);
              width = maxWidth;
            }
          } else {
            if (height > maxHeight) {
              width = Math.round((width * maxHeight) / height);
              height = maxHeight;
            }
          }

          // Set canvas dimensions
          canvas.width = width;
          canvas.height = height;

          // Draw resized image on canvas
          const ctx = canvas.getContext("2d");
          ctx.fillStyle = "#FFFFFF"; // White background
          ctx.fillRect(0, 0, width, height);
          ctx.drawImage(img, 0, 0, width, height);

          // Get compressed base64 string - preferably JPEG for photos which compresses better
          const outputType =
            file.type === "image/png" ? "image/png" : "image/jpeg";
          const compressedBase64 = canvas.toDataURL(outputType, quality);

          console.log(
            `Original size: ${Math.round(
              file.size / 1024
            )}KB, Compressed size: ${Math.round(
              compressedBase64.length / 1024
            )}KB`
          );
          resolve(compressedBase64);
        };
        img.onerror = (error) => reject(error);
      };
      reader.onerror = (error) => reject(error);
    });
  };

  // Upload photo
  const handlePhotoUpload = async () => {
    if (!photoFile) return;

    setLoading(true);
    setError(null); // Clear any previous errors

    try {
      console.log("Starting photo upload process");
      console.log(
        "Original file size:",
        Math.round(photoFile.size / 1024),
        "KB"
      );
      console.log("File type:", photoFile.type);

      // Check file size before proceeding
      if (photoFile.size > 10 * 1024 * 1024) {
        // 10MB limit for original file
        throw new Error(
          "Photo file is too large (over 10MB). Please select a smaller image."
        );
      }

      // Verify we have auth before trying
      const token = localStorage.getItem("token");
      if (!token) {
        throw new Error("Authentication token missing. Please log in again.");
      }

      // First try with high compression
      let base64Photo = await fileToBase64(photoFile, 600, 600, 0.6);
      let fileSize = Math.round(base64Photo.length / 1024);
      console.log(`First compression result: ${fileSize}KB`);

      // If still too large, try more aggressive compression
      if (base64Photo.length > 5000000) {
        console.log(
          "First compression still too large, trying more aggressive compression"
        );
        base64Photo = await fileToBase64(photoFile, 400, 400, 0.4);
        fileSize = Math.round(base64Photo.length / 1024);
        console.log(`Second compression result: ${fileSize}KB`);
      }

      // Check if the Base64 string is still too large
      if (base64Photo.length > 8000000) {
        // 8MB limit for final upload
        throw new Error(
          "Photo file is still too large after compression. Please select a smaller image or one with less detail."
        );
      }

      // Send the Base64 string
      console.log(`Sending photo to API (${fileSize}KB)...`);
      const response = await profileService.uploadProfilePhoto({
        photo: base64Photo,
        fileName: photoFile.name,
      });

      console.log("Photo upload response:", response);

      if (response && response.data && response.data.profilePhoto) {
        // Success - update the profile with the new photo
        setProfile((prev) => ({
          ...prev,
          profilePhoto: response.data.profilePhoto,
        }));

        setPhotoDialogOpen(false);
        setPhotoFile(null);
        // Show success message
        alert("Photo uploaded successfully!");
      } else {
        throw new Error("Invalid response from server");
      }
    } catch (err) {
      console.error("Error uploading photo:", err);
      setError(`Failed to upload photo: ${err.message || "Unknown error"}`);
      alert(
        `Photo upload failed: ${
          err.message || "Please try again with a smaller image"
        }`
      );
    } finally {
      setLoading(false);
    }
  };

  // Display loading indicator
  if (loading && !profile) {
    return (
      <Box sx={{ display: "flex", justifyContent: "center", mt: 4 }}>
        <CircularProgress />
      </Box>
    );
  }

  // Display error message only when we have an error and no profile data
  // This prevents showing error when we have the profile but just had an error with an action
  if (error && !profile) {
    return (
      <Container maxWidth="md" sx={{ mt: 4 }}>
        <Alert
          severity="error"
          onClose={() => setError(null)}
          action={
            <Button
              color="inherit"
              size="small"
              onClick={() => {
                // Clear error and retry loading the profile
                setError(null);
                setLoading(true);
                // Force re-fetch by triggering the useEffect
                const fetchData = async () => {
                  try {
                    const response = await profileService.getCurrentProfile();
                    setProfile(response.data);
                    setEditedProfile(response.data);
                    console.log("Profile retry successful:", response.data);
                  } catch (err) {
                    console.error("Retry failed:", err);
                    setError(
                      "Failed to load profile. Please check your connection and try again."
                    );
                  } finally {
                    setLoading(false);
                  }
                };
                fetchData();
              }}
            >
              RETRY
            </Button>
          }
        >
          {error}
        </Alert>
        {loading && (
          <Box sx={{ display: "flex", justifyContent: "center", mt: 4 }}>
            <CircularProgress />
          </Box>
        )}
      </Container>
    );
  }

  // Function to manually retry loading the profile
  const handleRetryLoad = async () => {
    setLoading(true);
    setError(null);

    try {
      // Make sure we have a token
      const token = localStorage.getItem("token");
      if (!token) {
        throw new Error("No authentication token found. Please log in again.");
      }

      // Force a direct API call to check if the API is working
      const directResponse = await fetch(
        "http://localhost:5003/api/profiles/me",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (!directResponse.ok) {
        throw new Error(
          `API returned ${
            directResponse.status
          }: ${await directResponse.text()}`
        );
      }

      const profileData = await directResponse.json();
      console.log("Manual profile retry successful:", profileData);

      // Update the state with the new data
      setProfile(profileData.data);
      setEditedProfile(profileData.data);
    } catch (err) {
      console.error("Manual retry failed:", err);
      setError(`Failed to load profile: ${err.message}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      {error && (
        <Alert
          severity="error"
          sx={{ mb: 2 }}
          action={
            <Button color="inherit" size="small" onClick={handleRetryLoad}>
              RETRY
            </Button>
          }
          onClose={() => setError(null)} // Allow user to dismiss error
        >
          {error}
        </Alert>
      )}

      {/* Profile Header */}
      <Paper sx={{ p: 3, mb: 3 }}>
        <Grid container spacing={3} alignItems="center">
          <Grid item>
            <Box sx={{ position: "relative" }}>
              <Avatar
                src={
                  profile?.profilePhoto &&
                  profile?.profilePhoto !== "default-avatar.png"
                    ? profile?.profilePhoto
                    : undefined
                }
                alt={profile?.user?.firstName}
                sx={{ width: 120, height: 120 }}
              />
              {isCurrentUser && (
                <IconButton
                  sx={{
                    position: "absolute",
                    bottom: 0,
                    right: 0,
                    backgroundColor: "primary.main",
                    color: "white",
                    "&:hover": {
                      backgroundColor: "primary.dark",
                    },
                  }}
                  component="label"
                >
                  <input
                    type="file"
                    hidden
                    accept="image/*"
                    onChange={handlePhotoChange}
                  />
                  <PhotoCameraIcon fontSize="small" />
                </IconButton>
              )}
            </Box>
          </Grid>

          <Grid item xs>
            {editMode ? (
              <Box>
                <Grid container spacing={2}>
                  <Grid item xs={12}>
                    <TextField
                      fullWidth
                      multiline
                      rows={3}
                      label="Bio"
                      name="bio"
                      value={editedProfile.bio || ""}
                      onChange={handleProfileChange}
                      margin="normal"
                    />
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <TextField
                      fullWidth
                      label="Birth Place"
                      name="birthPlace"
                      value={editedProfile.birthPlace || ""}
                      onChange={handleProfileChange}
                      margin="normal"
                    />
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <TextField
                      fullWidth
                      label="Current Residence"
                      name="currentResidence"
                      value={editedProfile.currentResidence || ""}
                      onChange={handleProfileChange}
                      margin="normal"
                    />
                  </Grid>

                  {/* Phone number field */}
                  <Grid item xs={12} sm={6}>
                    <TextField
                      fullWidth
                      label="Phone Number"
                      name="contactInfo.phone"
                      value={editedProfile.contactInfo?.phone || ""}
                      onChange={(e) => {
                        setEditedProfile((prev) => ({
                          ...prev,
                          contactInfo: {
                            ...prev.contactInfo,
                            phone: e.target.value,
                          },
                        }));
                      }}
                      margin="normal"
                      placeholder="Enter your phone number"
                    />
                  </Grid>

                  {/* Email field */}
                  <Grid item xs={12} sm={6}>
                    <TextField
                      fullWidth
                      label="Email"
                      name="contactInfo.email"
                      type="email"
                      value={editedProfile.contactInfo?.email || ""}
                      onChange={(e) => {
                        setEditedProfile((prev) => ({
                          ...prev,
                          contactInfo: {
                            ...prev.contactInfo,
                            email: e.target.value,
                          },
                        }));
                      }}
                      margin="normal"
                      placeholder="Enter your email"
                    />
                  </Grid>
                </Grid>
              </Box>
            ) : (
              <>
                <Typography variant="h4" gutterBottom>
                  {profile?.user?.firstName} {profile?.user?.lastName}
                </Typography>
                <Typography variant="body1" color="textSecondary" paragraph>
                  {profile?.bio || "No bio added yet."}
                </Typography>
              </>
            )}
          </Grid>

          {isCurrentUser && (
            <Grid item>
              {editMode ? (
                <>
                  <Button
                    variant="outlined"
                    color="secondary"
                    onClick={handleEditToggle}
                    sx={{ mr: 1 }}
                  >
                    Cancel
                  </Button>
                  <Button
                    variant="contained"
                    color="primary"
                    onClick={handleProfileSave}
                    disabled={loading}
                  >
                    Save
                  </Button>
                </>
              ) : (
                <Button
                  variant="outlined"
                  startIcon={<EditIcon />}
                  onClick={handleEditToggle}
                >
                  Edit Profile
                </Button>
              )}
            </Grid>
          )}
        </Grid>
      </Paper>

      {/* Tabs Navigation */}
      <Box sx={{ borderBottom: 1, borderColor: "divider" }}>
        <Tabs value={tab} onChange={handleTabChange} aria-label="profile tabs">
          <Tab label="About" />
          <Tab label="Family" />
          <Tab label="Timeline" />
        </Tabs>
      </Box>

      {/* About Tab */}
      <TabPanel value={tab} index={0}>
        <Grid container spacing={3}>
          <Grid item xs={12} md={6}>
            <Card>
              <CardContent>
                <Typography variant="h6" gutterBottom>
                  Personal Information
                </Typography>
                <List>
                  <ListItem>
                    <ListItemIcon>
                      <CakeIcon />
                    </ListItemIcon>
                    <ListItemText
                      primary="Birthday"
                      secondary={
                        profile?.user?.dateOfBirth
                          ? new Date(
                              profile.user.dateOfBirth
                            ).toLocaleDateString()
                          : "Not specified"
                      }
                    />
                  </ListItem>
                  <ListItem>
                    <ListItemIcon>
                      <EmailIcon />
                    </ListItemIcon>
                    <ListItemText
                      primary="Email"
                      secondary={profile?.user?.email || "Not specified"}
                    />
                  </ListItem>
                  <ListItem>
                    <ListItemIcon>
                      <PhoneIcon />
                    </ListItemIcon>
                    <ListItemText
                      primary="Phone"
                      secondary={profile?.contactInfo?.phone || "Not specified"}
                    />
                  </ListItem>
                  <ListItem>
                    <ListItemIcon>
                      <LocationOnIcon />
                    </ListItemIcon>
                    <ListItemText
                      primary="Current Location"
                      secondary={profile?.currentResidence || "Not specified"}
                    />
                  </ListItem>
                  <ListItem>
                    <ListItemIcon>
                      <LocationOnIcon />
                    </ListItemIcon>
                    <ListItemText
                      primary="Birth Place"
                      secondary={profile?.birthPlace || "Not specified"}
                    />
                  </ListItem>
                </List>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12} md={6}>
            <Card>
              <CardContent>
                <Typography variant="h6" gutterBottom>
                  Additional Information
                </Typography>
                <Typography variant="body1" paragraph>
                  This section will show additional details about the user.
                </Typography>
                {/* Add more details here as needed */}
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </TabPanel>

      {/* Family Tab */}
      <TabPanel value={tab} index={1}>
        <Typography variant="h6" gutterBottom>
          Family Members
        </Typography>

        {relationships.length > 0 ? (
          <Grid container spacing={2}>
            {relationships.map((relationship) => (
              <Grid item xs={12} sm={6} md={4} key={relationship._id}>
                <Card>
                  <CardContent>
                    <Box sx={{ display: "flex", alignItems: "center", mb: 2 }}>
                      <Avatar
                        src={relationship.relatedUser?.photoUrl}
                        alt={relationship.relatedUser?.firstName}
                        sx={{ mr: 2 }}
                      />
                      <Box>
                        <Typography variant="subtitle1">
                          {relationship.relatedUser?.firstName}{" "}
                          {relationship.relatedUser?.lastName}
                        </Typography>
                        <Chip
                          label={relationship.relationshipType}
                          size="small"
                          color="primary"
                          variant="outlined"
                        />
                      </Box>
                    </Box>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        ) : (
          <Typography color="textSecondary">
            No family members added yet.
          </Typography>
        )}

        {isCurrentUser && (
          <Button variant="contained" color="primary" sx={{ mt: 3 }}>
            Add Family Member
          </Button>
        )}
      </TabPanel>

      {/* Timeline Tab */}
      <TabPanel value={tab} index={2}>
        <Typography variant="h6" gutterBottom>
          Timeline
        </Typography>
        <Typography color="textSecondary">
          This section will display the user's timeline and activities.
        </Typography>
      </TabPanel>

      {/* Photo Upload Dialog */}
      <Dialog
        open={photoDialogOpen}
        onClose={() => !loading && setPhotoDialogOpen(false)}
        maxWidth="sm"
        fullWidth
      >
        <DialogTitle>Upload Profile Photo</DialogTitle>
        <DialogContent>
          {photoFile && (
            <>
              <Box sx={{ textAlign: "center", my: 2 }}>
                <img
                  src={URL.createObjectURL(photoFile)}
                  alt="Profile Preview"
                  style={{
                    maxWidth: "100%",
                    maxHeight: 300,
                    borderRadius: "8px",
                  }}
                />
              </Box>
              <Typography
                variant="caption"
                color="textSecondary"
                sx={{ display: "block", textAlign: "center", mt: 1 }}
              >
                File: {photoFile.name} ({(photoFile.size / 1024).toFixed(2)} KB)
              </Typography>
              <Typography variant="body2" sx={{ mt: 2 }}>
                Your photo will be automatically resized and compressed for
                optimal storage. For best results, use an image that's clear and
                centered.
              </Typography>
              {error && (
                <Alert severity="error" sx={{ mt: 2 }}>
                  {error}
                </Alert>
              )}
            </>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setPhotoDialogOpen(false)} disabled={loading}>
            Cancel
          </Button>
          <Button
            onClick={handlePhotoUpload}
            variant="contained"
            color="primary"
            disabled={loading}
            startIcon={loading ? <CircularProgress size={20} /> : null}
          >
            {loading ? "Uploading..." : "Upload Photo"}
          </Button>
        </DialogActions>
      </Dialog>

      {/* Debug button (only visible in development) */}
      {process.env.NODE_ENV !== "production" && (
        <Box
          sx={{
            position: "fixed",
            bottom: 10,
            right: 10,
            opacity: 0.7,
            zIndex: 9999,
          }}
        >
          <Button
            size="small"
            variant="outlined"
            color="info"
            onClick={async () => {
              console.log("Current Profile Data:", profile);
              console.log("Current User:", currentUser);
              console.log("Params userId:", userId);
              console.log("Is Current User?", isCurrentUser);
              console.log(
                "Auth Token Present:",
                !!localStorage.getItem("token")
              );

              // Test API connectivity
              try {
                console.log("Testing API connectivity...");
                const response = await profileService.getCurrentProfile();
                console.log("API test succeeded:", response);

                alert(
                  "Debug info logged to console\n\n" +
                    `Profile Loaded: ${profile ? "Yes" : "No"}\n` +
                    `User Authenticated: ${currentUser ? "Yes" : "No"}\n` +
                    `Is Current User: ${isCurrentUser ? "Yes" : "No"}\n` +
                    `API Connection: Success`
                );
              } catch (err) {
                console.error("API connectivity test failed:", err);
                alert(
                  "Debug info logged to console\n\n" +
                    `Profile Loaded: ${profile ? "Yes" : "No"}\n` +
                    `User Authenticated: ${currentUser ? "Yes" : "No"}\n` +
                    `Is Current User: ${isCurrentUser ? "Yes" : "No"}\n` +
                    `API Connection: Failed (${err.message})`
                );
              }
            }}
          >
            Debug Info
          </Button>
        </Box>
      )}
    </Container>
  );
};

export default ProfilePage;
