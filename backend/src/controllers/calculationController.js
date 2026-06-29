import Calculation from "../models/Calculation.js";

// ==============================
// Create New Calculation
// ==============================
export const createCalculation = async (req, res) => {
  try {
    const { num1, num2, operation } = req.body;

    // Validation
    if (
      num1 === undefined ||
      num2 === undefined ||
      !operation
    ) {
      return res.status(400).json({
        success: false,
        message: "All fields are required",
      });
    }

    const first = Number(num1);
    const second = Number(num2);

    if (isNaN(first) || isNaN(second)) {
      return res.status(400).json({
        success: false,
        message: "Invalid Numbers",
      });
    }

    let result;

    switch (operation) {
      case "+":
        result = first + second;
        break;

      case "-":
        result = first - second;
        break;

      case "*":
        result = first * second;
        break;

      case "/":
        if (second === 0) {
          return res.status(400).json({
            success: false,
            message: "Division by zero is not allowed",
          });
        }
        result = first / second;
        break;

      default:
        return res.status(400).json({
          success: false,
          message: "Invalid Operation",
        });
    }

    const expression = `${first} ${operation} ${second}`;

    const calculation = await Calculation.create({
      userId: req.user.id,
      expression,
      result,
    });

    res.status(201).json({
      success: true,
      calculation,
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ==============================
// Get User History
// ==============================
export const getCalculations = async (req, res) => {
  try {

    const calculations = await Calculation.find({
      userId: req.user.id,
    }).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      calculations,
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};

// ==============================
// Delete One Calculation
// ==============================
export const deleteCalculation = async (req, res) => {
  try {

    const calculation = await Calculation.findOneAndDelete({
      _id: req.params.id,
      userId: req.user.id,
    });

    if (!calculation) {
      return res.status(404).json({
        success: false,
        message: "Calculation not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Calculation deleted successfully",
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};

// ==============================
// Clear All History
// ==============================
export const clearHistory = async (req, res) => {
  try {

    await Calculation.deleteMany({
      userId: req.user.id,
    });

    res.status(200).json({
      success: true,
      message: "History cleared successfully",
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};