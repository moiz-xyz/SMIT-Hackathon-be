import Vital from "../models/vital.js";

// ➕ Add New Vital
export const addVital = async (req, res) => {
  try {
    const { 
      bloodPressure,  // { systolic: number, diastolic: number }
      bloodSugar,     // number
      heartRate,      // number (optional)
      weight,         // number
      temperature,    // number (optional)
      note 
    } = req.body;

    // Validation
    if (!bloodPressure && !bloodSugar && !weight) {
      return res.status(400).json({ 
        message: "Please provide at least blood pressure, blood sugar, or weight." 
      });
    }

    if (bloodPressure && (!bloodPressure.systolic || !bloodPressure.diastolic)) {
      return res.status(400).json({ 
        message: "Blood pressure must include both systolic and diastolic values." 
      });
    }

    // Create vital with required type field for timeline
    const vital = await Vital.create({
      user: req.user._id,
      bloodPressure: bloodPressure ? {
        systolic: parseInt(bloodPressure.systolic),
        diastolic: parseInt(bloodPressure.diastolic)
      } : undefined,
      bloodSugar: bloodSugar ? parseFloat(bloodSugar) : undefined,
      heartRate: heartRate ? parseInt(heartRate) : undefined,
      weight: weight ? parseFloat(weight) : undefined,
      temperature: temperature ? parseFloat(temperature) : undefined,
      note,
      date: new Date(),
      type: 'Vitals'
    });

    res.status(201).json({
      message: "Vital record added successfully",
      vital,
    });
  } catch (error) {
    console.error("Error saving vital:", error.message);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// 📋 Get Vitals for Logged-in User with Filtering
export const getVitals = async (req, res) => {
  try {
    const { type, from, to, sort = 'desc', limit = 50 } = req.query;

    // Base query
    const query = { user: req.user._id };

    // Add type filter if specified
    if (type) {
      switch (type) {
        case 'bloodPressure':
          query.bloodPressure = { $exists: true };
          break;
        case 'bloodSugar':
          query.bloodSugar = { $exists: true };
          break;
        case 'weight':
          query.weight = { $exists: true };
          break;
      }
    }

    // Add date range filter if specified
    if (from || to) {
      query.date = {};
      if (from) query.date.$gte = new Date(from);
      if (to) query.date.$lte = new Date(to);
    }

    // Execute query with sort and limit
    const vitals = await Vital.find(query)
      .sort({ date: sort === 'asc' ? 1 : -1 })
      .limit(parseInt(limit))
      .lean()
      .exec();

    res.status(200).json(vitals);
  } catch (error) {
    console.error("Error fetching vitals:", error.message);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};






























// import Vital from "../models/vital.js";

// // ➕ Add New Vital
// export const addVital = async (req, res) => {
//   try {
//     const { bp, sugar, weight, note } = req.body;

//     if (!bp && !sugar && !weight) {
//       return res.status(400).json({ message: "Please provide at least one vital value." });
//     }

//     const vital = await Vital.create({
//       user: req.user._id,
//       bp,
//       sugar,
//       weight,
//       note,
//       createdAt: new Date(),
//     });

//     res.status(201).json({
//       message: "Vital record added successfully",
//       vital,
//     });
//   } catch (error) {
//     console.error("Error saving vital:", error.message);
//     res.status(500).json({ message: "Server error", error: error.message });
//   }
// };

// // 📋 Get All Vitals for Logged-in User
// export const getVitals = async (req, res) => {
//   try {
//     const vitals = await Vital.find({ user: req.user._id }).sort({ createdAt: -1 });
//     res.status(200).json(vitals);
//   } catch (error) {
//     console.error("Error fetching vitals:", error.message);
//     res.status(500).json({ message: "Server error", error: error.message });
//   }
// };
