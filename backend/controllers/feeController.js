const FeeStructure = require('../models/FeeStructure');

exports.updateFeeStructure = async (req, res) => {
  try {
    const { courseName, year, semester, tuition, admission, exam, affiliation, misc, total } = req.body;
    
    const filter = { courseName, year };
    if (semester) filter.semester = semester;
    
    const feeStructure = await FeeStructure.findOneAndUpdate(
      filter,
      { tuition, admission, exam, affiliation, misc, total },
      { upsert: true, new: true }
    );
    
    res.json({ message: 'Fee structure updated successfully', feeStructure });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getFeeStructure = async (req, res) => {
  try {
    const { courseName } = req.query;
    const filter = courseName ? { courseName } : {};
    const feeStructures = await FeeStructure.find(filter).sort({ courseName: 1, year: 1, semester: 1 });
    res.json(feeStructures);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
