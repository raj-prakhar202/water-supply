// server/controllers/connectionRequestController.js
import ConnectionRequest from '../models/ConnectionRequest.js';

// POST - Add new connection request
const addConnectionRequest = async (req, res) => {
  try {
    const { name, address, contact, purpose, message } = req.body;

    if (!name || !address || !contact || !purpose) {
      return res.status(400).json({ message: 'Missing required fields' });
    }

    const newRequest = new ConnectionRequest({
      name,
      address,
      contact,
      purpose,
      message,
    });

    await newRequest.save();
    res.status(201).json({ message: 'Connection request submitted successfully' });
  } catch (error) {
    console.error("Error saving request:", error);
    res.status(500).json({ message: 'Server error' });
  }
};

// GET - Fetch all connection requests
const getAllConnectionRequests = async (req, res) => {
  try {
    const requests = await ConnectionRequest.find().sort({ createdAt: -1 });
    res.status(200).json(requests);
  } catch (error) {
    console.error("Error fetching requests:", error);
    res.status(500).json({ message: 'Server error' });
  }
};

// PUT - Update request status
const updateConnectionStatus = async (req, res) => {
  const { status } = req.body;
  try {
    const updatedRequest = await ConnectionRequest.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );
    res.status(200).json(updatedRequest);
  } catch (err) {
    res.status(500).json({ error: "Failed to update status" });
  }
};

// DELETE - Delete connection request
const deleteConnectionRequest = async (req, res) => {
  try {
    await ConnectionRequest.findByIdAndDelete(req.params.id);
    res.status(200).json({ message: "Request deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: "Failed to delete request" });
  }
};

// ✅ Named exports
export {
  addConnectionRequest,
  getAllConnectionRequests,
  updateConnectionStatus,
  deleteConnectionRequest
};
