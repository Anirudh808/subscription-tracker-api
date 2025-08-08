import aj from "../config/arcjet.js";

const arcjetMiddleware = async (req, res, next) => {
  try {
    const decision = await aj.protect(req);

    if (decision.isDenied()) {
      if (decision.reason.isRateLimit()) {
        return res.status(429).json({
          success: false,
          message: "Rate limit exceeded. Please try again later.",
        });
      }

      if (decision.reason.isBot()) {
        console.log("Bot detected:", {
          botType: decision.reason.botType,
          botCategory: decision.reason.botCategory,
          userAgent: req.get("User-Agent"),
          ip: req.ip,
        });
        return res.status(403).json({
          success: false,
          message: "Access denied for bots.",
        });
      }

      return res.status(403).json({
        success: false,
        message: "Access denied.",
      });
    }
    next();
  } catch (error) {
    console.error("Arcjet middleware error:", error);
    next(error);
  }
};

export default arcjetMiddleware;
