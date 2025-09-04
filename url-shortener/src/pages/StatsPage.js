import React, { useEffect, useState } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  Paper,
  Typography,
} from "@mui/material";

export default function AnalyticsPage() {
  const [savedLinks, setSavedLinks] = useState([]);

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("shortLinks")) || [];
    setSavedLinks(data);
  }, []);

  const formatDate = (dateStr) => new Date(dateStr).toLocaleString();

  return (
    <Paper sx={{ p: 3 }}>
      <Typography variant="h5" gutterBottom>
        📊 Link Analytics
      </Typography>

      {savedLinks.length === 0 ? (
        <Typography color="text.secondary">No links created yet.</Typography>
      ) : (
        <Table sx={{ mt: 2 }}>
          <TableHead>
            <TableRow>
              <TableCell>Short URL</TableCell>
              <TableCell>Original URL</TableCell>
              <TableCell>Created At</TableCell>
              <TableCell>Expires On</TableCell>
              <TableCell>Total Clicks</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {savedLinks.map((entry, idx) => (
              <TableRow key={idx}>
                <TableCell>{`http://localhost:3000/${entry.shortcode}`}</TableCell>
                <TableCell>{entry.longUrl}</TableCell>
                <TableCell>{formatDate(entry.createdAt)}</TableCell>
                <TableCell>{formatDate(entry.expiry)}</TableCell>
                <TableCell>{entry.clicks.length}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      )}
    </Paper>
  );
}
