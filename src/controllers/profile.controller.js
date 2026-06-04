import {
  getProfile,
  updateProfile
} from "../services/profile.service.js";

export const getSelfProfile = async (req, res, next) => {
  try {
    const profile = await getProfile(req.user.id);

    res.status(200).json({
      success: true,
      message: "Profile fetched successfully",
      data: profile
    });
  } catch (error) {
    next(error);
  }
};

export const updateSelfProfile = async (req, res, next) => {
  try {
    const profile = await updateProfile(req.user.id, req.body);

    res.status(200).json({
      success: true,
      message: "Profile updated successfully",
      data: profile
    });
  } catch (error) {
    next(error);
  }
};
