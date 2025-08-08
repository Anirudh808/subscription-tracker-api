import mongoose from "mongoose";
import Subscription from "../models/subscription.model.js";
import { workflowClient } from "../config/upstash.js";
import { SERVER_URL } from "../config/env.js";

export const createSubscription = async (req, res, next) => {
  try {
    const subscription = await Subscription.create({
      ...req.body,
      user: req.user._id,
    });

    try {
      const result = await workflowClient.trigger({
        url: `${SERVER_URL}/api/v1/workflows/subscription/reminders`,
        body: {
          subscriptionId: subscription.id,
        },
        headers: {
          "Content-Type": "application/json",
        },
        retries: 0,
      });

      return res.status(201).json({
        message: "Subscription created successfully",
        data: { subscription, workflowRunId: result.workflowRunId },
      });
    } catch (workflowError) {
      console.error("Workflow trigger error:", workflowError);
      // Still return success for subscription creation, but log the workflow error
      return res.status(201).json({
        message: "Subscription created successfully (workflow trigger failed)",
        data: { subscription, workflowError: workflowError.message },
      });
    }
  } catch (error) {
    console.error("Error in createSubscription:", error);
    next(error);
  }
};

export const getUserSubscriptions = async (req, res, next) => {
  try {
    // Check if the user is authorized to view the subscriptions
    if (req.user._id.toString() !== req.params.id) {
      return res.status(403).json({
        message: "You are not authorized to view this user's subscriptions",
      });
    }

    // Validate that the user ID is provided
    if (!req.params.id) {
      return res.status(400).json({
        message: "User ID is required to fetch subscriptions",
      });
    }

    // Validate that the user ID is a valid MongoDB ObjectId
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({
        message: "Invalid user ID format",
      });
    }

    // Fetch subscriptions for the user with the given ID
    const subscriptions = await Subscription.find({ user: req.params.id });
    return res.status(200).json({
      message: "User subscriptions retrieved successfully",
      data: { subscriptions },
    });
  } catch (error) {
    next(error);
  }
};
