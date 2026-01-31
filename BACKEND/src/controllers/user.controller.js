import User from "../models/User.js";


/**
 * ADMIN: Create Editor User ONLY
 * Admin creation is NOT allowed via API
 */
export const createUser = async (req, res) => {
  try {
    const { username, password } = req.body;

    // 1️⃣ Validate input
    if (!username || !password) {
      return res.status(400).json({
        message: "Username and password are required"
      });
    }

    // 2️⃣ Normalize username
    const normalizedUsername = username.toLowerCase().trim();

    // 3️⃣ Check if user already exists
    const existingUser = await User.findOne({
      username: normalizedUsername
    });

    if (existingUser) {
      return res.status(400).json({
        message: "Username already exists"
      });
    }

    // 4️⃣ FORCE role = editor (admin not allowed)
    const user = await User.create({
      username: normalizedUsername,
      password,           // 🔐 auto-hashed by model
      role: "editor",
      active: true
    });

    // 5️⃣ Send safe response
    res.status(201).json({
      message: "Editor user created successfully",
      user: {
        id: user._id,
        username: user.username,
        role: user.role,
        active: user.active,
        createdAt: user.createdAt
      }
    });

  } catch (error) {
    console.error("Create user error:", error);
    res.status(500).json({
      message: "Failed to create user"
    });
  }
};

/**
 * ADMIN: Get All Users
 */
export const getUsers = async (req, res) => {
  try {
    const users = await User.find()
      .select("-password")
      .sort({ createdAt: -1 });

    res.json(users);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch users" });
  }
};

export const updateUser = async (req, res) => {
  try {
    const { username } = req.body;

    const user = await User.findById(req.params.id);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    if (username) {
      const exists = await User.findOne({
        username: username.toLowerCase(),
        _id: { $ne: user._id }
      });

      if (exists) {
        return res.status(400).json({ message: "Username already exists" });
      }

      user.username = username.toLowerCase();
    }

    await user.save();
    res.json({ message: "User updated successfully" });
  } catch (error) {
    res.status(500).json({ message: "Failed to update user" });
  }
};


/**
 * ADMIN: Enable / Disable User
 */
export const toggleUserStatus = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    // ❗ Prevent admin disabling himself
    if (user._id.toString() === req.user.id) {
      return res.status(400).json({ message: "You cannot disable yourself" });
    }

    user.active = !user.active;
    await user.save();

    res.json({
      message: `User ${user.active ? "activated" : "deactivated"} successfully`
    });
  } catch (error) {
    res.status(500).json({ message: "Failed to update status" });
  }
};

/**
 * ADMIN: Reset Any User Password
 */
export const resetUserPassword = async (req, res) => {
  try {
    const { newPassword } = req.body;

    if (!newPassword) {
      return res.status(400).json({ message: "New password required" });
    }

    const user = await User.findById(req.params.id);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    user.password = newPassword; // 🔐 auto-hashed by model
    await user.save();

    res.json({ message: "Password reset successfully" });
  } catch (error) {
    res.status(500).json({ message: "Failed to reset password" });
  }
};

/**
 * ADMIN: Delete User
 */
export const deleteUser = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    // ❗ Prevent deleting yourself
    if (user._id.toString() === req.user.id) {
      return res.status(400).json({ message: "You cannot delete yourself" });
    }

    await user.deleteOne();

    res.json({ message: "User deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Failed to delete user" });
  }
};
