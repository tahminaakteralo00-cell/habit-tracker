import { getAnalytics } from "./analytics.service.js";

export const getDashboardAnalytics = async (
  req,
  res,
  next
) => {
  try {
    const analytics = await getAnalytics(req.user);

    res.status(200).json({
      success: true,
      data: analytics,
    });
  } catch (error) {
    next(error);
  }
};