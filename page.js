'use client';
import { useEffect, useState } from 'react';
import { Container, Typography, Card, CardContent, Select, MenuItem, Button } from '@mui/material';

export default function Home() {
  const [notifications, setNotifications] = useState([]);
  const [type, setType] = useState('');

  // Jaldise data fetch karne ka function
  const fetchNotifications = async () => {
    try {
      const res = await fetch(`http://4.224.186.213/evaluation-service/notifications?notification_type=${type}`);
      const data = await res.json();
      setNotifications(data.notifications || []);
    } catch (err) {
      console.error("Error fetching data", err);
    }
  };

  useEffect(() => {
    fetchNotifications();
  }, [type]);

  return (
    <Container maxWidth="sm" style={{ marginTop: '20px' }}>
      <Typography variant="h4" gutterBottom>Notifications</Typography>
      
      {/* Filter Dropdown */}
      <Select value={type} onChange={(e) => setType(e.target.value)} displayEmpty fullWidth style={{ marginBottom: '20px' }}>
        <MenuItem value="">All Types</MenuItem>
        <MenuItem value="Event">Event</MenuItem>
        <MenuItem value="Result">Result</MenuItem>
        <MenuItem value="Placement">Placement</MenuItem>
      </Select>

      {/* Notifications List */}
      {notifications.map((notif) => (
        <Card key={notif.ID} style={{ marginBottom: '10px', borderLeft: '5px solid #1976d2' }}>
          <CardContent>
            <Typography variant="h6">{notif.Message}</Typography>
            <Typography color="textSecondary">{notif.Type} - {notif.Timestamp}</Typography>
          </CardContent>
        </Card>
      ))}
    </Container>
  );
}